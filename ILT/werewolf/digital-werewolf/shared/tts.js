/**
 * Digital Werewolf - shared read-aloud.
 * Supports Xiaomi MiMo TTS (api.xiaomimimo.com) with a Vincent Price style
 * "Voice of God" prompt (key stored locally in browser localStorage only),
 * and falls back cleanly to browser speechSynthesis when no key is set.
 * Captions always stay visible regardless.
 */
(function (root) {
  'use strict';

  var VOICE_KEY = 'ww_tts_voice';
  var ENABLED_KEY = 'ww_tts_enabled';
  var MIMO_KEY_STORAGE = 'ww_xiaomi_tts_key';
  var MIMO_MODEL_STORAGE = 'ww_xiaomi_tts_model';
  var MIMO_VOICE_STORAGE = 'ww_xiaomi_tts_voice';
  var MIMO_STYLE_STORAGE = 'ww_xiaomi_tts_style';
  var MIMO_ENDPOINT = 'https://api.xiaomimimo.com/v1/chat/completions';
  var MIMO_TP_ENDPOINT = 'https://token-plan-sgp.xiaomimimo.com/v1/chat/completions';

  function endpointForKey(key) {
    return String(key || '').trim().indexOf('tp-') === 0 ? MIMO_TP_ENDPOINT : MIMO_ENDPOINT;
  }

  var DEFAULT_MODEL = 'mimo-v2.5-tts';
  var DEFAULT_STORY_MODEL = 'mimo-v2.6-flash';
  var DEFAULT_VOICE = 'Dean';
  var DEFAULT_STYLE = 'Speak ONLY in English, in the deep, low-pitched male baritone of a Vincent Price horror narrator: theatrical, sinister, cultured, at a brisk, crisp, engaging pace (not sluggish).';

  var audioCache = {};
  var storyCache = {};
  var currentAudio = null;
  var pendingUrl = null;
  var pendingText = null;
  var speakSeq = 0;
  var speakingListeners = [];
  var blockedListeners = [];
  var statusListeners = [];
  var STATUS_KEY = 'ww_lcd_tts_status';
  var STATUS_BC = null;
  try { if (typeof root.BroadcastChannel === 'function') STATUS_BC = new root.BroadcastChannel('ww_lcd_status'); } catch (e) {}
  var runtimeStatus = {
    mode: 'off',
    lastTts: 'none',
    lastStory: 'none',
    lastError: '',
    ts: 0
  };

  function publishStatus(patch) {
    if (patch) {
      Object.keys(patch).forEach(function (k) { runtimeStatus[k] = patch[k]; });
    }
    var hasKey = Boolean(lsGet(MIMO_KEY_STORAGE, ''));
    runtimeStatus.mode = enabled ? (hasKey ? 'mimo' : 'browser') : 'off';
    runtimeStatus.ts = Date.now();
    lsSet(STATUS_KEY, JSON.stringify(runtimeStatus));
    try { if (STATUS_BC) STATUS_BC.postMessage(runtimeStatus); } catch (e) {}
    for (var i = 0; i < statusListeners.length; i++) {
      try { statusListeners[i](runtimeStatus); } catch (e) {}
    }
  }

  function notifySpeaking(flag) {
    for (var i = 0; i < speakingListeners.length; i++) {
      try { speakingListeners[i](Boolean(flag)); } catch (e) {}
    }
  }

  function notifyBlocked() {
    for (var i = 0; i < blockedListeners.length; i++) {
      try { blockedListeners[i](); } catch (e) {}
    }
  }

  function sanitizeForSpeech(text) {
    return String(text || '')
      .replace(/Seat\s*#(\d+)/gi, 'Seat $1')
      .replace(/#(\d+)/g, 'number $1')
      .replace(/#+/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function store() {
    try { return root.localStorage || null; } catch (e) { return null; }
  }
  function lsGet(k, d) {
    var ls = store();
    if (!ls) return d;
    var v = ls.getItem(k);
    return (v !== null && v !== '') ? v : d;
  }
  function lsSet(k, v) {
    var ls = store();
    if (!ls) return;
    try {
      if (v === null || v === undefined || v === '') ls.removeItem(k);
      else ls.setItem(k, String(v));
    } catch (e) {}
  }

  var enabled = lsGet(ENABLED_KEY, '') === '1' || Boolean(lsGet(MIMO_KEY_STORAGE, ''));

  function getConfig() {
    return {
      apiKey: lsGet(MIMO_KEY_STORAGE, ''),
      model: lsGet(MIMO_MODEL_STORAGE, DEFAULT_MODEL),
      voice: lsGet(MIMO_VOICE_STORAGE, DEFAULT_VOICE),
      style: lsGet(MIMO_STYLE_STORAGE, DEFAULT_STYLE)
    };
  }

  function setConfig(cfg) {
    if (!cfg) return;
    if (cfg.apiKey !== undefined) lsSet(MIMO_KEY_STORAGE, String(cfg.apiKey).trim());
    if (cfg.model !== undefined) lsSet(MIMO_MODEL_STORAGE, String(cfg.model).trim() || DEFAULT_MODEL);
    if (cfg.voice !== undefined) lsSet(MIMO_VOICE_STORAGE, String(cfg.voice).trim() || DEFAULT_VOICE);
    if (cfg.style !== undefined) lsSet(MIMO_STYLE_STORAGE, String(cfg.style).trim() || DEFAULT_STYLE);
    if (cfg.apiKey && String(cfg.apiKey).trim()) {
      enabled = true;
      lsSet(ENABLED_KEY, '1');
    }
    publishStatus({ lastError: '' });
  }

  function stopAudio() {
    if (currentAudio) {
      try { currentAudio.pause(); currentAudio.currentTime = 0; } catch (e) {}
      currentAudio = null;
    }
    try { if (root.speechSynthesis) root.speechSynthesis.cancel(); } catch (e) {}
    notifySpeaking(false);
  }

  function pickVoice() {
    if (!root.speechSynthesis) return null;
    var voices = root.speechSynthesis.getVoices() || [];
    if (!voices.length) return null;
    var remembered = lsGet(VOICE_KEY, null);
    if (remembered) {
      var found = voices.find(function (v) { return v.name === remembered; });
      if (found) return found;
    }
    var preferred = ['Google UK English Male', 'Daniel', 'Google UK English Female', 'Google US English', 'Samantha', 'Karen', 'Moira'];
    for (var i = 0; i < preferred.length; i++) {
      var v = voices.find(function (x) { return x.name.indexOf(preferred[i]) !== -1; });
      if (v) { lsSet(VOICE_KEY, v.name); return v; }
    }
    var en = voices.find(function (v) { return /^en([-_]|$)/i.test(v.lang); });
    var chosen = en || voices[0];
    if (chosen) lsSet(VOICE_KEY, chosen.name);
    return chosen;
  }

  function speakBrowser(text) {
    if (!root.speechSynthesis || !text) return;
    try {
      root.speechSynthesis.cancel();
      var u = new root.SpeechSynthesisUtterance(String(text));
      var v = pickVoice();
      if (v) u.voice = v;
      u.rate = 0.96;
      u.pitch = 0.65;
      u.onstart = function () { notifySpeaking(true); };
      u.onend = function () { notifySpeaking(false); };
      u.onerror = function () { notifySpeaking(false); };
      root.speechSynthesis.speak(u);
    } catch (e) {}
  }

  function base64ToBlobUrl(b64, mime) {
    var bin = root.atob(b64);
    var len = bin.length;
    var bytes = new Uint8Array(len);
    for (var i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);
    var blob = new Blob([bytes], { type: mime || 'audio/mpeg' });
    return root.URL.createObjectURL(blob);
  }

  function playUrl(url) {
    stopAudio();
    pendingUrl = null;
    var a = new root.Audio(url);
    currentAudio = a;
    notifySpeaking(true);
    a.onended = function () { if (currentAudio === a) notifySpeaking(false); };
    a.onerror = function () { if (currentAudio === a) notifySpeaking(false); };
    var p = a.play();
    if (p && typeof p.catch === 'function') {
      p.catch(function (err) {
        if (currentAudio === a) notifySpeaking(false);
        if (err && err.name === 'NotAllowedError') {
          pendingUrl = url;
          notifyBlocked();
        }
      });
    }
    return a;
  }

  function fetchXiaomiTts(text, cfg) {
    var cacheKey = [cfg.model, cfg.voice, cfg.style, text].join('|');
    if (audioCache[cacheKey]) {
      return Promise.resolve(audioCache[cacheKey]);
    }
    var body = {
      model: cfg.model || DEFAULT_MODEL,
      messages: [
        { role: 'user', content: cfg.style || DEFAULT_STYLE },
        { role: 'assistant', content: String(text) }
      ],
      audio: {
        format: 'mp3',
        voice: cfg.voice || DEFAULT_VOICE
      },
      stream: false
    };
    return root.fetch(endpointForKey(cfg.apiKey), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + cfg.apiKey
      },
      body: JSON.stringify(body)
    }).then(function (resp) {
      if (!resp.ok) {
        return resp.text().then(function (t) {
          throw new Error('MiMo TTS HTTP ' + resp.status + ': ' + (t || '').slice(0, 140));
        });
      }
      return resp.json();
    }).then(function (data) {
      var msg = data && data.choices && data.choices[0] && data.choices[0].message;
      var audio = msg && msg.audio;
      if (!audio || !audio.data) throw new Error('No audio.data returned from MiMo TTS');
      var fmt = (audio.format || 'mp3').toLowerCase();
      var mime = fmt === 'wav' ? 'audio/wav' : 'audio/mpeg';
      var url = base64ToBlobUrl(audio.data, mime);
      audioCache[cacheKey] = url;
      return url;
    });
  }

  function speakText(text, force) {
    var clean = sanitizeForSpeech(text);
    if ((!enabled && !force) || !clean) return Promise.resolve();
    var seq = ++speakSeq;
    stopAudio();
    pendingUrl = null;
    pendingText = null;
    var cfg = getConfig();
    if (cfg.apiKey && root.fetch) {
      return fetchXiaomiTts(clean, cfg).then(function (url) {
        if (seq !== speakSeq) return;
        publishStatus({ lastTts: 'mimo_ok', lastError: '' });
        playUrl(url);
      }).catch(function (err) {
        if (seq !== speakSeq) return;
        publishStatus({ lastTts: 'mimo_err', lastError: String(err && err.message ? err.message : err).slice(0, 140) });
        if (root.console && root.console.warn) root.console.warn('MiMo TTS fallback:', err);
        speakBrowser(clean);
        if (force) throw err;
      });
    }
    publishStatus({ lastTts: 'browser' });
    speakBrowser(clean);
    return Promise.resolve();
  }

  function generateStageNarration(promptFact, fallbackText) {
    var cfg = getConfig();
    if (!cfg.apiKey || !root.fetch || !promptFact) {
      publishStatus({ lastStory: 'fallback' });
      return Promise.resolve(fallbackText || '');
    }
    if (storyCache[promptFact]) {
      return Promise.resolve(storyCache[promptFact]);
    }
    var body = {
      model: DEFAULT_STORY_MODEL,
      messages: [
        {
          role: 'system',
          content: 'You are the Vincent Price Voice of God narrator for a Grade 8-9 Werewolf game set in haunted Dartmouth, Nova Scotia (weave in local spots like Brightwood Golf Course, The Dartmouth Commons, Woodside, the graveyard next to Bicentennial, Banook Lake, Sullivan\'s Pond, Crichton Park, Albro Lake, The Narrows, or Tuft\'s Cove). Respond ONLY in English, even if a name looks French or foreign. Write ONE brief, punchy sentence (max 18 words). Use FIRST NAMES ONLY (never last names or initials). Combine gothic flair with the exact student action. Never reveal living roles.'
        },
        { role: 'user', content: String(promptFact) }
      ],
      max_tokens: 55,
      temperature: 0.8
    };
    return root.fetch(endpointForKey(cfg.apiKey), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + cfg.apiKey
      },
      body: JSON.stringify(body)
    }).then(function (resp) {
      if (!resp.ok) throw new Error('MiMo story HTTP ' + resp.status);
      return resp.json();
    }).then(function (data) {
      var txt = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
      txt = String(txt || '').trim().replace(/^["']|["']$/g, '');
      if (!txt) {
        publishStatus({ lastStory: 'fallback' });
        return fallbackText || '';
      }
      storyCache[promptFact] = txt;
      publishStatus({ lastStory: 'mimo_ok', lastError: '' });
      return txt;
    }).catch(function (err) {
      publishStatus({ lastStory: 'mimo_err', lastError: String(err && err.message ? err.message : err).slice(0, 140) });
      return fallbackText || '';
    });
  }

  function speakStage(promptFact, fallbackText, onText) {
    return generateStageNarration(promptFact, fallbackText).then(function (txt) {
      if (onText && txt) {
        try { onText(txt); } catch (e) {}
      }
      if (enabled && txt) return speakText(txt, false);
    });
  }

  root.WWTts = {
    speak: function (text) { return speakText(text, false); },
    speakStage: speakStage,
    generateStageNarration: generateStageNarration,
    onSpeakingChange: function (fn) { if (typeof fn === 'function') speakingListeners.push(fn); },
    onAutoplayBlocked: function (fn) { if (typeof fn === 'function') blockedListeners.push(fn); },
    onStatusChange: function (fn) { if (typeof fn === 'function') statusListeners.push(fn); },
    publishStatus: function () { publishStatus(); },
    getStatus: function () { return runtimeStatus; },
    unlock: function () {
      if (pendingUrl) {
        var u = pendingUrl;
        pendingUrl = null;
        playUrl(u);
      } else if (pendingText) {
        var t = pendingText;
        pendingText = null;
        speakBrowser(t);
      }
      try {
        if (root.speechSynthesis && root.speechSynthesis.paused) root.speechSynthesis.resume();
      } catch (e) {}
    },
    testVoice: function (text) {
      return speakText(text || 'Night falls over Moonhollow Harbour. Lock your doors, and pray the pack passes you by.', true);
    },
    cancel: function () { speakSeq++; stopAudio(); },
    setEnabled: function (v) {
      enabled = Boolean(v);
      lsSet(ENABLED_KEY, enabled ? '1' : '0');
      if (!enabled) root.WWTts.cancel();
      publishStatus();
    },
    isEnabled: function () { return enabled; },
    hasXiaomiKey: function () { return Boolean(getConfig().apiKey); },
    getConfig: getConfig,
    setConfig: setConfig,
    DEFAULT_STYLE: DEFAULT_STYLE,
    DEFAULT_MODEL: DEFAULT_MODEL,
    DEFAULT_VOICE: DEFAULT_VOICE,
    refreshVoices: function () {
      if (root.speechSynthesis) {
        try { root.speechSynthesis.getVoices(); } catch (e) {}
      }
    }
  };
  if (root.speechSynthesis && root.speechSynthesis.onvoiceschanged !== undefined) {
    try { root.speechSynthesis.onvoiceschanged = function () { pickVoice(); }; } catch (e) {}
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
