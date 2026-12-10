/* ============================================================================
   CAFETERIA RUSH - HL8 CO2 Nutrition & Food Labels Game Data
   90 Real Foods & Dishes (Canadian Nutrition Facts) + 24 School Lunch Tickets
   Zero em/en dashes. Fueling & label-literacy framing (no diet/weight shaming).
   ============================================================================ */
window.CAFETERIA_DATA = (function () {
  // Helper: compact food builder
  // cat: 'veg' | 'protein' | 'grain' | 'main' | 'drink' | 'side'
  // plateZone: 'veg' | 'protein' | 'grain' | 'drink' | 'side'
  function F(id, name, emoji, cat, zone, cost, serving, kcal, pro, fib, sug, sugDv, sod, sodDv, satDv, caf, tags, ing, trapNote) {
    return {
      id, name, emoji, cat, zone, cost, serving, kcal,
      pro, fib, sug, sugDv, sod, sodDv, satDv, caf,
      tags: tags || [], ing: ing || '', trapNote: trapNote || ''
    };
  }

  const FOODS = [
    // ================= VEGETABLES & FRUIT (22) =================
    F('v_apple', 'Whole Crisp Apple', '🍎', 'veg', 'veg', 0.85, '1 medium (182 g)', 95, 0, 4, 19, 19, 2, 0, 0, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','whole-food'],
      'Fresh Nova Scotia apple.'),
    F('v_banana', 'Fresh Banana', '🍌', 'veg', 'veg', 0.60, '1 medium (118 g)', 105, 1, 3, 14, 14, 1, 0, 0, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','whole-food'],
      'Fresh banana.'),
    F('v_orange', 'Navel Orange', '🍊', 'veg', 'veg', 0.80, '1 medium (140 g)', 70, 1, 3, 12, 12, 0, 0, 0, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','whole-food'],
      'Fresh orange.'),
    F('v_berries', 'Mixed Berries Cup', '🫐', 'veg', 'veg', 1.50, '1 cup (145 g)', 70, 1, 5, 10, 10, 2, 0, 0, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','whole-food'],
      'Blueberries, strawberries, raspberries.'),
    F('v_grapes', 'Red Seedless Grapes', '🍇', 'veg', 'veg', 1.15, '1 cup (150 g)', 104, 1, 1, 23, 23, 3, 0, 0, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','whole-food'],
      'Fresh red grapes.'),
    F('v_carrots', 'Baby Carrots & Bell Peppers', '🥕', 'veg', 'veg', 0.90, '1 cup (100 g)', 35, 1, 3, 5, 5, 65, 3, 0, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','whole-food'],
      'Carrots, red and yellow bell peppers.'),
    F('v_broccoli', 'Steamed Broccoli Florets', '🥦', 'veg', 'veg', 0.95, '1 cup (91 g)', 31, 3, 3, 2, 2, 30, 1, 0, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','whole-food'],
      'Broccoli florets.'),
    F('v_salad', 'Garden Greens & Cucumber Salad', '🥗', 'veg', 'veg', 1.25, '2 cups (110 g)', 45, 2, 3, 3, 3, 45, 2, 0, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','whole-food'],
      'Romaine lettuce, spinach, cucumber, cherry tomatoes, olive oil vinaigrette.'),
    F('v_spinach', 'Spinach & Strawberry Salad', '🍓', 'veg', 'veg', 1.45, '2 cups (120 g)', 65, 2, 4, 6, 6, 55, 2, 0, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','whole-food'],
      'Baby spinach, fresh strawberries, balsamic vinaigrette.'),
    F('v_edamame', 'Steamed Edamame Pods', '🫛', 'veg', 'veg', 1.30, '1 cup (155 g)', 188, 18, 8, 3, 3, 9, 0, 2, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','whole-food'],
      'Whole soybeans (edamame), pinch of sea salt.'),
    F('v_sweetpot', 'Roasted Sweet Potato Wedges', '🍠', 'veg', 'veg', 1.15, '1 cup (133 g)', 130, 2, 4, 6, 6, 95, 4, 1, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','whole-food'],
      'Sweet potatoes, canola oil, paprika, pinch of salt.'),
    F('v_corn', 'Roasted Corn & Black Bean Salsa', '🌽', 'veg', 'veg', 1.20, '1 cup (150 g)', 150, 7, 7, 4, 4, 140, 6, 0, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','whole-food'],
      'Sweet corn, black beans, diced tomato, lime juice, cilantro.'),
    F('v_cucumber', 'Cucumber & Cherry Tomato Box', '🥒', 'veg', 'veg', 0.85, '1 cup (125 g)', 25, 1, 2, 3, 3, 10, 0, 0, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','whole-food'],
      'English cucumber, cherry tomatoes.'),
    F('v_pear', 'Bartlett Pear', '🍐', 'veg', 'veg', 0.85, '1 medium (178 g)', 101, 1, 6, 17, 17, 2, 0, 0, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','whole-food'],
      'Fresh pear.'),
    F('v_kiwi', 'Sliced Kiwi & Mango Cup', '🥝', 'veg', 'veg', 1.35, '1 cup (160 g)', 98, 2, 4, 18, 18, 4, 0, 0, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','whole-food'],
      'Kiwi, fresh mango.'),
    F('v_caesar', 'Heavy Bacon Caesar Salad', '🥬', 'veg', 'veg', 2.10, '1 bowl (220 g)', 410, 11, 2, 3, 3, 890, 39, 45, 0,
      ['nut-free','trap'],
      'Romaine lettuce, creamy garlic dressing (soybean oil, egg yolk, salt), parmesan, white bread croutons, bacon bits.',
      'Salad trap: creamy dressing + bacon bits pushed sodium to 39% DV and sat fat to 45% DV!'),
    F('v_fruitcup', 'Canned Peaches in Heavy Syrup', '🍑', 'veg', 'veg', 0.95, '1 cup (170 g)', 160, 1, 1, 31, 31, 15, 1, 0, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','trap'],
      'Peaches, water, sugar, glucose-fructose.',
      'Heavy syrup adds 31% DV sugar (with glucose-fructose) and strips away fibre!'),
    F('v_snap', 'Sugar Snap Peas & Celery', '🫛', 'veg', 'veg', 0.90, '1 cup (100 g)', 38, 2, 3, 4, 4, 35, 2, 0, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','whole-food'],
      'Fresh sugar snap peas, celery sticks.'),
    F('v_tomato_soup', 'Roasted Tomato & Lentil Cup', '🍅', 'veg', 'veg', 1.40, '1 cup (250 mL)', 140, 7, 5, 6, 6, 260, 11, 2, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free'],
      'Tomatoes, red lentils, onion, garlic, olive oil, basil, low-sodium vegetable broth.'),
    F('v_coleslaw', 'Crunchy Apple-Cabbage Slaw', '🥬', 'veg', 'veg', 0.95, '1 cup (100 g)', 70, 1, 3, 7, 7, 85, 4, 0, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','whole-food'],
      'Green cabbage, red cabbage, shredded apple, carrot, apple cider vinegar, canola oil.'),
    F('v_avocado', 'Smashed Avocado & Lime Cup', '🥑', 'veg', 'veg', 1.40, '1/2 avocado (75 g)', 120, 2, 5, 1, 1, 5, 0, 8, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','whole-food'],
      'Hass avocado, fresh lime juice.'),
    F('v_watermelon', 'Fresh Watermelon Cubes', '🍉', 'veg', 'veg', 1.00, '1 cup (152 g)', 46, 1, 1, 9, 9, 2, 0, 0, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','whole-food'],
      'Fresh watermelon.'),

    // ================= PROTEINS (20) =================
    F('p_chicken', 'Grilled Herb Chicken Breast', '🍗', 'protein', 'protein', 2.25, '100 g cooked', 165, 31, 0, 0, 0, 190, 8, 5, 0,
      ['nut-free','dairy-free','gluten-free'],
      'Chicken breast, olive oil, garlic, oregano, black pepper, pinch of salt.'),
    F('p_salmon', 'Baked Atlantic Salmon Fillet', '🐟', 'protein', 'protein', 2.75, '100 g cooked', 206, 22, 0, 0, 0, 120, 5, 15, 0,
      ['nut-free','dairy-free','gluten-free'],
      'Atlantic salmon, lemon juice, dill, black pepper.'),
    F('p_eggs', '2 Hard-Boiled Eggs', '🥚', 'protein', 'protein', 1.00, '2 large eggs (100 g)', 155, 13, 0, 1, 1, 124, 5, 16, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free'],
      'Whole eggs.'),
    F('p_tofu', 'Crispy Sesame-Ginger Tofu', '🧈', 'protein', 'protein', 1.65, '120 g cooked', 175, 16, 2, 2, 2, 210, 9, 5, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free'],
      'Firm tofu (soybeans, water), sesame oil, ginger, low-sodium tamari.'),
    F('p_hummus', 'Roasted Garlic Hummus', '🫘', 'protein', 'protein', 1.15, '1/2 cup (120 g)', 200, 9, 6, 1, 1, 240, 10, 6, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free'],
      'Chickpeas, tahini (sesame), olive oil, lemon juice, garlic.'),
    F('p_chickpeas', 'Spiced Roasted Chickpeas', '🫘', 'protein', 'protein', 1.10, '3/4 cup (110 g)', 190, 10, 8, 3, 3, 180, 8, 2, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free'],
      'Chickpeas, canola oil, cumin, smoked paprika, sea salt.'),
    F('p_greek', 'Plain Greek Yogurt (2%)', '🥣', 'protein', 'protein', 1.35, '3/4 cup (175 g)', 130, 17, 0, 6, 6, 65, 3, 12, 0,
      ['nut-free','vegetarian','gluten-free'],
      'Skim milk, cream, active bacterial cultures.'),
    F('p_yog_0', '0% Fat Flavoured Berry Yogurt', '🍓', 'protein', 'protein', 1.30, '175 g tub', 150, 6, 0, 22, 22, 90, 4, 0, 0,
      ['nut-free','vegetarian','gluten-free','trap'],
      'Skim milk, sugar, modified corn starch, strawberry puree, natural flavour, pectin.',
      '0% fat trap: fat was removed, but sugar jumped to 22% DV with much less protein than plain Greek yogurt!'),
    F('p_lentils', 'Hearty Red Lentil Dal Cup', '🍲', 'protein', 'protein', 1.45, '1 cup (200 g)', 215, 14, 9, 3, 3, 230, 10, 3, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free'],
      'Red lentils, tomatoes, onion, turmeric, ginger, cumin, canola oil.'),
    F('p_tuna', 'Light Tuna & Celery Salad', '🐟', 'protein', 'protein', 1.50, '100 g', 150, 22, 1, 1, 1, 260, 11, 4, 0,
      ['nut-free','dairy-free','gluten-free'],
      'Skipjack tuna, diced celery, light olive oil mayo, lemon juice.'),
    F('p_turkey', 'Roast Turkey Slices (Low-Sodium)', '🦃', 'protein', 'protein', 1.80, '90 g', 120, 21, 0, 1, 1, 280, 12, 3, 0,
      ['nut-free','dairy-free','gluten-free'],
      'Turkey breast, water, herbs, minimal sea salt.'),
    F('p_blackbeans', 'Seasoned Black Beans', '🫘', 'protein', 'protein', 0.95, '3/4 cup (130 g)', 170, 11, 11, 1, 1, 190, 8, 0, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free'],
      'Black beans, water, cumin, garlic powder, lime.'),
    F('p_peanut', 'Peanut Butter Dip Cup', '🥜', 'protein', 'protein', 0.85, '2 tbsp (32 g)', 190, 8, 3, 2, 2, 95, 4, 15, 0,
      ['vegetarian','dairy-free','gluten-free','contains-nuts'],
      'Roasted peanuts, pinch of sea salt.'),
    F('p_almonds', 'Roasted Almonds & Walnuts Pack', '🌰', 'protein', 'protein', 1.40, '30 g pack', 180, 6, 3, 1, 1, 45, 2, 8, 0,
      ['vegetarian','dairy-free','gluten-free','contains-nuts'],
      'Almonds, walnuts.'),
    F('p_sunflower', 'Roasted Pumpkin & Sunflower Seeds', '🌻', 'protein', 'protein', 1.15, '30 g pack', 170, 8, 2, 1, 1, 60, 3, 10, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free'],
      'Pumpkin seeds, sunflower seeds, pinch of sea salt.'),
    F('p_cottage', 'Cottage Cheese (2%)', '🧀', 'protein', 'protein', 1.25, '1/2 cup (125 g)', 110, 15, 0, 4, 4, 320, 14, 10, 0,
      ['nut-free','vegetarian','gluten-free'],
      'Skim milk, cream, salt, bacterial culture.'),
    F('p_beef_chili', 'Lean Beef & Kidney Bean Chili', '🌶️', 'protein', 'protein', 2.20, '1 cup (240 g)', 260, 22, 7, 5, 5, 340, 15, 14, 0,
      ['nut-free','dairy-free','gluten-free'],
      'Lean ground beef, red kidney beans, tomatoes, onion, chili powder, garlic.'),
    F('p_falafel', 'Baked Herb Falafel (3 pcs)', '🧆', 'protein', 'protein', 1.70, '3 pieces (90 g)', 210, 9, 5, 2, 2, 260, 11, 4, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free'],
      'Chickpeas, parsley, cilantro, garlic, onion, cumin, olive oil.'),
    F('p_pro_bar', 'ULTRA-PRO Choco Protein Bar', '🍫', 'protein', 'protein', 2.50, '1 bar (65 g)', 280, 20, 2, 24, 24, 290, 13, 35, 0,
      ['vegetarian','contains-nuts','trap'],
      'Whey protein blend, sugar, palm kernel oil, glucose syrup, cocoa, peanut flour, soy lecithin.',
      'Protein bar hype: 24% DV sugar and 35% DV saturated fat make it eat like a candy bar!'),
    F('p_nuggets', 'Deep-Fried Chicken Nuggets (6 pcs)', '🍗', 'protein', 'protein', 2.15, '6 nuggets (105 g)', 310, 14, 1, 1, 1, 680, 30, 25, 0,
      ['nut-free','dairy-free','trap'],
      'Chicken, enriched wheat flour, vegetable oil, water, salt, modified corn starch, dextrose.',
      'Fried nuggets pack 30% DV sodium and 25% DV sat fat for less protein than grilled chicken.'),

    // ================= WHOLE GRAINS & CARBS (16) =================
    F('g_brownrice', 'Steamed Brown Rice', '🍚', 'grain', 'grain', 0.90, '1 cup cooked (195 g)', 216, 5, 4, 1, 1, 10, 0, 2, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','whole-grain'],
      'Whole grain brown rice, water.'),
    F('g_quinoa', 'Fluffy Tricolour Quinoa', '🌾', 'grain', 'grain', 1.25, '1 cup cooked (185 g)', 222, 8, 5, 2, 2, 13, 1, 2, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','whole-grain'],
      'Whole grain white, red, and black quinoa, water.'),
    F('g_ww_pita', '100% Whole Wheat Pita', '🫓', 'grain', 'grain', 0.85, '1 large pita (64 g)', 170, 6, 5, 1, 1, 210, 9, 0, 0,
      ['nut-free','vegetarian','dairy-free','whole-grain'],
      '100% whole grain whole wheat flour, water, yeast, sea salt.'),
    F('g_oats', 'Warm Cinnamon Oatmeal Cup', '🥣', 'grain', 'grain', 1.00, '1 cup cooked (234 g)', 166, 6, 4, 2, 2, 15, 1, 3, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','whole-grain'],
      '100% whole grain rolled oats, water, cinnamon.'),
    F('g_ww_pasta', 'Whole Wheat Penne Pasta', '🍝', 'grain', 'grain', 1.05, '1 cup cooked (140 g)', 174, 7, 6, 1, 1, 5, 0, 0, 0,
      ['nut-free','vegetarian','dairy-free','whole-grain'],
      '100% whole grain durum wheat semolina, water.'),
    F('g_ww_bun', 'Whole Grain Seeded Roll', '🥖', 'grain', 'grain', 0.90, '1 roll (55 g)', 150, 6, 4, 2, 2, 190, 8, 2, 0,
      ['nut-free','vegetarian','dairy-free','whole-grain'],
      'Whole grain wheat flour, flaxseed, sunflower seeds, water, yeast, salt.'),
    F('g_corn_tort', '2 Corn Tortillas (Whole Grain)', '🌮', 'grain', 'grain', 0.75, '2 tortillas (52 g)', 115, 3, 3, 1, 1, 25, 1, 0, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','whole-grain'],
      'Whole grain stone-ground corn masa flour, water, trace of lime.'),
    F('g_barley', 'Warm Herb Barley Pilaf', '🌾', 'grain', 'grain', 1.05, '1 cup cooked (157 g)', 193, 4, 6, 0, 0, 85, 4, 0, 0,
      ['nut-free','vegetarian','dairy-free','whole-grain'],
      'Whole grain hulled barley, parsley, olive oil, garlic.'),
    F('g_rye', 'Whole Grain Rye Crackers (6)', '🍘', 'grain', 'grain', 0.85, '6 crackers (36 g)', 130, 4, 6, 1, 1, 150, 7, 0, 0,
      ['nut-free','vegetarian','dairy-free','whole-grain'],
      'Whole grain rye flour, water, salt.'),
    F('g_buckwheat', 'Buckwheat Soba Noodles', '🍜', 'grain', 'grain', 1.35, '1 cup cooked (114 g)', 140, 6, 4, 0, 0, 68, 3, 0, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','whole-grain'],
      '100% whole grain buckwheat flour, water.'),
    F('g_multigrain', '"Multigrain" Honey Crunch Cereal', '🥣', 'grain', 'grain', 1.20, '1 cup (40 g)', 160, 2, 1, 16, 16, 210, 9, 2, 0,
      ['nut-free','vegetarian','dairy-free','trap'],
      'Enriched white wheat flour, sugar, corn meal, honey, brown sugar syrup, salt, oat fibre.',
      'Whole-grain illusion: first ingredient is white flour (not whole grain), only 1 g fibre, 16% DV sugar!'),
    F('g_white_bagel', 'Jumbo White Bagel & Cream Cheese', '🥯', 'grain', 'grain', 1.85, '1 large bagel (135 g)', 410, 12, 2, 8, 8, 590, 26, 30, 0,
      ['nut-free','vegetarian','trap'],
      'Enriched bleached white wheat flour, water, sugar, cream cheese, salt.',
      'Refined white flour + heavy cream cheese: 26% DV sodium, 30% DV sat fat, almost no fibre.'),
    F('g_garlicbread', 'Cheesy White Garlic Bread (2 pcs)', '🍞', 'grain', 'grain', 1.50, '2 slices (90 g)', 320, 8, 1, 3, 3, 620, 27, 40, 0,
      ['nut-free','vegetarian','trap'],
      'Enriched white flour, butter, mozzarella, garlic powder, salt.',
      'Not a whole grain: 27% DV sodium and 40% DV saturated fat.'),
    F('g_popcorn', 'Air-Popped Whole Grain Popcorn', '🍿', 'grain', 'grain', 0.75, '3 cups (24 g)', 95, 3, 4, 0, 0, 75, 3, 0, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','whole-grain'],
      '100% whole grain popping corn, light sea salt.'),
    F('g_wildrice', 'Canadian Wild Rice Blend', '🍚', 'grain', 'grain', 1.30, '1 cup cooked (164 g)', 170, 7, 4, 1, 1, 15, 1, 0, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','whole-grain'],
      'Whole grain wild rice, brown rice, water.'),
    F('g_ww_wrap', '100% Whole Wheat Tortilla Wrap', '🌯', 'grain', 'grain', 0.85, '1 large wrap (60 g)', 160, 5, 5, 1, 1, 220, 10, 3, 0,
      ['nut-free','vegetarian','dairy-free','whole-grain'],
      '100% whole grain whole wheat flour, water, canola oil, baking powder, salt.'),

    // ================= CAFETERIA MAINS & COMBO DISHES (12) =================
    F('m_turkey_wrap', 'Whole Wheat Turkey & Veggie Wrap', '🌯', 'main', 'protein', 2.85, '1 wrap (210 g)', 340, 24, 6, 4, 4, 410, 18, 10, 0,
      ['nut-free','dairy-free','whole-grain'],
      'Whole wheat tortilla, roast turkey breast, spinach, bell pepper, cucumber, hummus.'),
    F('m_burrito_bowl', 'Black Bean & Brown Rice Bowl', '🥙', 'main', 'protein', 2.65, '1 bowl (310 g)', 410, 16, 13, 4, 4, 340, 15, 6, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','whole-grain'],
      'Whole grain brown rice, black beans, roasted corn, tomato salsa, avocado, lime.'),
    F('m_stirfry', 'Tofu & Broccoli Brown Rice Bowl', '🥡', 'main', 'protein', 2.75, '1 bowl (320 g)', 390, 19, 7, 5, 5, 380, 17, 6, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','whole-grain'],
      'Brown rice, firm tofu, broccoli, carrots, snap peas, ginger, low-sodium soy sauce.'),
    F('m_salmon_poke', 'Salmon, Quinoa & Edamame Bowl', '🍣', 'main', 'protein', 3.25, '1 bowl (310 g)', 440, 29, 8, 4, 4, 320, 14, 14, 0,
      ['nut-free','dairy-free','gluten-free','whole-grain'],
      'Atlantic salmon, tricolour quinoa, edamame, cucumber, avocado, sesame drizzle.'),
    F('m_chicken_pasta', 'Whole Wheat Chicken & Marinara', '🍝', 'main', 'protein', 2.90, '1 bowl (300 g)', 380, 28, 7, 6, 6, 360, 16, 8, 0,
      ['nut-free','dairy-free','whole-grain'],
      'Whole wheat penne, grilled chicken breast, crushed tomato sauce, basil, garlic.'),
    F('m_lentil_stew', 'Moroccan Lentil & Sweet Potato Stew', '🍲', 'main', 'protein', 2.40, '1 bowl (320 g)', 340, 16, 12, 7, 7, 310, 13, 4, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free'],
      'Red lentils, sweet potato, chickpeas, spinach, tomatoes, cumin, cinnamon.'),
    F('m_ramen', 'Instant Ramen Noodle Cup', '🍜', 'main', 'grain', 1.25, '1 cup prepared (350 g)', 380, 8, 2, 3, 3, 1840, 80, 35, 0,
      ['nut-free','dairy-free','trap'],
      'Enriched white wheat flour, palm oil, salt, monosodium glutamate, dehydrated vegetables, sugar.',
      'Sodium bomb: 80% DV sodium in a single cup plus refined white noodles and 35% DV sat fat!'),
    F('m_pizza', 'Pepperoni Cafeteria Pizza Slice', '🍕', 'main', 'protein', 2.50, '1 jumbo slice (165 g)', 430, 17, 2, 5, 5, 980, 43, 45, 0,
      ['nut-free','trap'],
      'Enriched white wheat flour, mozzarella cheese, pepperoni (pork, beef, salt, sodium nitrite), tomato sauce.',
      'One jumbo slice hits 43% DV sodium and 45% DV saturated fat on white crust.'),
    F('m_mac', 'Boxed Cheesy Mac & Cheese', '🧀', 'main', 'grain', 1.95, '1 bowl (260 g)', 420, 11, 2, 7, 7, 890, 39, 40, 0,
      ['nut-free','vegetarian','trap'],
      'Enriched white macaroni, whey, cheddar cheese powder, salt, butter, sodium phosphate.',
      '39% DV sodium and 40% DV saturated fat with refined white pasta.'),
    F('m_hotdog', 'Jumbo Hot Dog on White Bun', '🌭', 'main', 'protein', 1.85, '1 hot dog (120 g)', 350, 11, 1, 5, 5, 920, 40, 38, 0,
      ['nut-free','dairy-free','trap'],
      'Mechanically separated pork/beef, water, salt, corn syrup, sodium nitrite, white wheat bun.',
      'Ultra-processed meat: 40% DV sodium and 38% DV sat fat.'),
    F('m_grilled_cheese', 'Whole Grain Grilled Cheese & Tomato', '🥪', 'main', 'protein', 2.20, '1 sandwich (150 g)', 320, 15, 5, 4, 4, 420, 18, 24, 0,
      ['nut-free','vegetarian','whole-grain'],
      '100% whole wheat bread, light cheddar cheese, sliced fresh tomato, canola spread.'),
    F('m_egg_muffin', 'Whole Wheat Egg & Spinach Sandwich', '🥯', 'main', 'protein', 2.15, '1 sandwich (155 g)', 270, 16, 4, 3, 3, 330, 14, 15, 0,
      ['nut-free','vegetarian','whole-grain'],
      'Whole wheat English muffin, poached egg, baby spinach, light cheddar slice.'),

    // ================= DRINKS (10) =================
    F('d_water', 'Cold Tap Water Bottle', '💧', 'drink', 'drink', 0.00, '500 mL', 0, 0, 0, 0, 0, 0, 0, 0, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','water-drink'],
      'Fresh Dartmouth tap water.'),
    F('d_sparkling', 'Unsweetened Lemon Sparkling Water', '🫧', 'drink', 'drink', 0.75, '355 mL can', 0, 0, 0, 0, 0, 5, 0, 0, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','water-drink'],
      'Carbonated water, natural lemon essence.'),
    F('d_milk', 'Plain 2% Milk Carton', '🥛', 'drink', 'drink', 0.90, '250 mL', 130, 9, 0, 12, 12, 120, 5, 15, 0,
      ['nut-free','vegetarian','gluten-free','water-drink'],
      'Partly skimmed milk, vitamin A palmitate, vitamin D3.'),
    F('d_soy', 'Unsweetened Fortified Soy Beverage', '🥛', 'drink', 'drink', 1.10, '250 mL', 80, 8, 2, 1, 1, 95, 4, 2, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','water-drink'],
      'Filtered water, organic soybeans, calcium carbonate, vitamin D2, vitamin B12.'),
    F('d_chocmilk', 'Sweetened Chocolate Milk (355 mL)', '🍫', 'drink', 'drink', 1.40, '355 mL', 250, 11, 1, 34, 34, 210, 9, 15, 5,
      ['nut-free','vegetarian','gluten-free','trap'],
      'Partly skimmed milk, sugar, cocoa, corn starch, salt, carrageenan.',
      '34% DV sugar in one bottle!'),
    F('d_juice', '100% Pure Apple Juice Box (355 mL)', '🧃', 'drink', 'drink', 1.25, '355 mL', 170, 0, 0, 39, 39, 15, 1, 0, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','trap'],
      'Apple juice from concentrate, water, vitamin C.',
      'Even "100% juice" removes all the apple fibre and hits 39% DV free sugar!'),
    F('d_energy', 'VOLT-X Zero-Sugar Energy Drink', '⚡', 'drink', 'drink', 2.75, '473 mL can', 10, 0, 0, 0, 0, 370, 16, 0, 180,
      ['nut-free','vegetarian','dairy-free','gluten-free','trap'],
      'Carbonated water, citric acid, taurine, caffeine (180 mg), sucralose, B-vitamins.',
      'Caffeine trap: 180 mg caffeine is WAY over the safe daily limit for teens, even with 0 g sugar!'),
    F('d_icedcoffee', 'Caramel Iced Coffee Blast (Large)', '🧋', 'drink', 'drink', 3.50, '500 mL', 490, 7, 0, 59, 59, 240, 10, 60, 145,
      ['nut-free','vegetarian','gluten-free','trap'],
      'Milk, sugar, cream, coffee, caramel syrup (glucose-fructose, butter, salt), whipped topping.',
      '59% DV sugar + 60% DV saturated fat + 145 mg caffeine in one drink!'),
    F('d_sports', 'Neon Blue Sports Drink (591 mL)', '🥤', 'drink', 'drink', 1.90, '591 mL', 140, 0, 0, 34, 34, 270, 12, 0, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','trap'],
      'Water, sugar, dextrose, citric acid, salt, artificial blue colour.',
      '34% DV sugar: water is better unless doing 60+ minutes of intense nonstop sweat.'),
    F('d_soda', 'Cola Soda Can (355 mL)', '🥫', 'drink', 'drink', 1.25, '355 mL', 140, 0, 0, 39, 39, 45, 2, 0, 34,
      ['nut-free','vegetarian','dairy-free','gluten-free','trap'],
      'Carbonated water, glucose-fructose, caramel colour, phosphoric acid, caffeine.',
      '39% DV added sugar with zero nutrients.'),
    F('d_diet_coke', 'Diet Coke (355 mL)', '🥤', 'drink', 'drink', 1.25, '355 mL', 0, 0, 0, 0, 0, 40, 2, 0, 46,
      ['nut-free','vegetarian','dairy-free','gluten-free','trap'],
      'Carbonated water, caramel colour, aspartame, phosphoric acid, potassium benzoate, natural flavour, citric acid, caffeine (46 mg).',
      'Zero-sugar trap: 0 g sugar looks healthy, but it packs 46 mg caffeine (fails 0-caffeine tickets) and zero nutrients!'),

    // ================= SNACKS & SIDES (10) =================
    F('s_granola', 'Chewy "Oat & Honey" Granola Bar', '🍫', 'side', 'side', 1.00, '1 bar (35 g)', 160, 2, 1, 14, 14, 115, 5, 15, 0,
      ['nut-free','vegetarian','trap'],
      'Rolled oats, glucose-fructose, brown sugar, honey, corn syrup, palm oil, chocolate chips.',
      'Sugar splitting trap: 4 different sugars (glucose-fructose, brown sugar, honey, corn syrup) hidden on the list!'),
    F('s_chips', 'Salted Tortilla Chips (Full Bag)', '🌮', 'side', 'side', 1.65, '1 bag (85 g = 2 servings)', 420, 6, 4, 2, 2, 460, 20, 14, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','trap'],
      'Corn, vegetable oil, salt. (Label lists 1/2 bag per serving - full bag doubles sodium to 20% DV!)',
      'Serving-size trap: the label shows half a bag, so eating the whole bag doubles sodium and fat.'),
    F('s_pretzels', 'Whole Grain Mini Pretzels', '🥨', 'side', 'side', 0.90, '30 g pack', 110, 3, 3, 1, 1, 210, 9, 0, 0,
      ['nut-free','vegetarian','dairy-free','whole-grain'],
      'Whole wheat flour, water, yeast, salt.'),
    F('s_cheese', 'Part-Skim Mozzarella Cheese String', '🧀', 'side', 'protein', 0.85, '1 stick (28 g)', 80, 7, 0, 0, 0, 170, 7, 15, 0,
      ['nut-free','vegetarian','gluten-free'],
      'Partly skimmed milk, bacterial culture, salt, microbial enzyme.'),
    F('s_applesauce', 'Unsweetened Applesauce Cup', '🍎', 'side', 'veg', 0.75, '1 cup (113 g)', 50, 0, 2, 10, 10, 0, 0, 0, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','whole-food'],
      'Apples, water, ascorbic acid (vitamin C).'),
    F('s_fries', 'Cafeteria French Fries (Large)', '🍟', 'side', 'side', 2.00, '1 large order (150 g)', 460, 5, 4, 1, 1, 610, 27, 22, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','trap'],
      'Potatoes, canola/palm oil blend, salt, dextrose.',
      '27% DV sodium and 22% DV saturated fat for a side.'),
    F('s_muffin', 'Jumbo Bakery Chocolate Chip Muffin', '🧁', 'side', 'side', 2.25, '1 muffin (140 g)', 510, 6, 2, 41, 41, 420, 18, 35, 0,
      ['nut-free','vegetarian','trap'],
      'Enriched white flour, sugar, soybean oil, chocolate chips, eggs, salt.',
      'Cake in disguise: 41% DV sugar and 35% DV sat fat!'),
    F('s_fruit_gummies', '"Real Fruit" Gummy Snacks', '🍬', 'side', 'side', 0.95, '1 pouch (25 g)', 90, 0, 0, 17, 17, 20, 1, 0, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','trap'],
      'Corn syrup, sugar, apple juice concentrate, modified corn starch, citric acid, wax.',
      'Candy dressed as fruit: first two ingredients are corn syrup and sugar, 0 g fibre!'),
    F('s_trailmix', 'Nut-Free Seed & Raisin Trail Mix', '🌻', 'side', 'protein', 1.15, '35 g pack', 160, 5, 3, 9, 9, 30, 1, 5, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free'],
      'Pumpkin seeds, sunflower seeds, raisins, roasted soybeans.'),
    F('s_pickle', 'Crunchy Dill Pickle Spear', '🥒', 'side', 'side', 0.65, '1 large spear (65 g)', 10, 0, 1, 1, 1, 520, 23, 0, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','trap'],
      'Cucumber, water, vinegar, salt, garlic, dill.',
      'Low calories, huge sodium: one spear is 23% DV sodium!'),

    // ================= GLOBAL, BREAKFAST & EXTRA VARIETY (+32 = 122 TOTAL) =================
    F('m_shawarma', 'Chicken Shawarma Whole-Wheat Wrap', '🌯', 'main', 'protein', 2.95, '1 wrap (230 g)', 390, 27, 6, 4, 4, 440, 19, 12, 0,
      ['nut-free','dairy-free','whole-grain','global'],
      'Whole wheat flatbread, spiced grilled chicken, pickled turnip, lettuce, tomato, garlic tahini.'),
    F('m_sushi', 'Avocado & Cucumber Brown-Rice Sushi', '🍣', 'main', 'grain', 2.60, '6 pieces (180 g)', 280, 6, 6, 4, 4, 310, 13, 6, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','whole-grain','global'],
      'Whole grain brown sushi rice, nori seaweed, Hass avocado, cucumber, rice vinegar.'),
    F('m_curry', 'Chickpea Coconut Curry & Brown Rice', '🍛', 'main', 'protein', 2.70, '1 bowl (310 g)', 410, 14, 11, 5, 5, 340, 15, 16, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','whole-grain','global'],
      'Chickpeas, brown rice, tomatoes, light coconut milk, spinach, onion, garam masala.'),
    F('m_pho', 'Lean Beef & Rice Noodle Pho', '🍜', 'main', 'protein', 2.85, '1 bowl (360 g)', 350, 24, 3, 3, 3, 520, 23, 8, 0,
      ['nut-free','dairy-free','gluten-free','global'],
      'Low-sodium beef bone broth, rice noodles, lean sliced beef, bean sprouts, Thai basil, lime.'),
    F('m_dumplings', 'Steamed Veggie & Tofu Dumplings (6)', '🥟', 'main', 'protein', 2.25, '6 pieces (165 g)', 260, 12, 4, 3, 3, 390, 17, 4, 0,
      ['nut-free','vegetarian','dairy-free','global'],
      'Whole wheat wrapper, firm tofu, napa cabbage, shiitake mushroom, ginger, green onion.'),
    F('m_tzatziki', 'Greek Tzatziki & Whole-Wheat Pita Plate', '🥙', 'main', 'protein', 2.30, '1 plate (210 g)', 290, 14, 6, 5, 5, 310, 13, 10, 0,
      ['nut-free','vegetarian','whole-grain','global'],
      '100% whole wheat pita, plain Greek yogurt, cucumber, garlic, dill, cherry tomatoes.'),
    F('m_bibimbap', 'Korean Veggie & Egg Bibimbap Bowl', '🍚', 'main', 'protein', 2.85, '1 bowl (320 g)', 420, 17, 8, 5, 5, 390, 17, 10, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','whole-grain','global'],
      'Brown rice, spinach, carrots, bean sprouts, shiitake mushrooms, soft-boiled egg, sesame oil.'),
    F('m_butterchick', 'Heavy Cream Butter Chicken & White Naan', '🍛', 'main', 'protein', 3.25, '1 plate (350 g)', 690, 26, 2, 11, 11, 1120, 49, 65, 0,
      ['nut-free','global','trap'],
      'Chicken, heavy whipping cream, butter, tomato paste, sugar, salt, enriched white naan bread.',
      'Heavy cream + butter + white naan hit 65% DV saturated fat and 49% DV sodium!'),
    F('m_springroll', 'Deep-Fried Pork Spring Rolls (4)', '🥟', 'main', 'side', 2.15, '4 rolls (140 g)', 410, 9, 2, 6, 6, 760, 33, 32, 0,
      ['nut-free','dairy-free','global','trap'],
      'Enriched white wheat wrapper, pork, palm oil, cabbage, sugar, salt, sweet chili dipping sauce.',
      'Deep-fried rolls + sweet sauce pack 33% DV sodium and 32% DV sat fat.'),
    F('m_falafel_tab', 'Falafel & Parsley Tabouleh Plate', '🧆', 'main', 'protein', 2.55, '1 plate (240 g)', 340, 13, 9, 3, 3, 320, 14, 5, 0,
      ['nut-free','vegetarian','dairy-free','whole-grain','global'],
      'Baked chickpea falafel, whole grain bulgur wheat, fresh parsley, tomato, mint, lemon, olive oil.'),
    F('m_pierogi', 'Whole-Wheat Potato Pierogies & Peas', '🥟', 'main', 'grain', 2.20, '5 pierogies (210 g)', 320, 11, 7, 3, 3, 370, 16, 10, 0,
      ['nut-free','vegetarian','whole-grain','global'],
      'Whole wheat dough, mashed potato, light cheddar, green peas, caramelized onion.'),
    F('m_miso', 'Tofu & Seaweed Miso Soup Cup', '🍲', 'main', 'protein', 1.45, '1 cup (250 mL)', 95, 8, 2, 2, 2, 460, 20, 2, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','global'],
      'Water, fermented soybean miso paste, silken tofu, wakame seaweed, green onion.'),
    F('g_chia_oats', 'Overnight Chia & Berry Oats', '🥣', 'grain', 'grain', 1.55, '1 jar (220 g)', 240, 9, 9, 7, 7, 45, 2, 4, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','whole-grain'],
      '100% whole grain rolled oats, chia seeds, unsweetened soy beverage, blueberries.'),
    F('g_pancakes', 'Whole-Grain Banana Oat Pancakes (2)', '🥞', 'grain', 'grain', 1.65, '2 pancakes (140 g)', 230, 8, 5, 6, 6, 180, 8, 5, 0,
      ['nut-free','vegetarian','whole-grain'],
      'Whole grain oat flour, mashed banana, egg, 2% milk, baking powder, cinnamon.'),
    F('p_smoked_salm', 'Smoked Salmon & Whole-Grain Toast', '🐟', 'protein', 'protein', 2.50, '1 slice (115 g)', 220, 18, 4, 2, 2, 430, 19, 8, 0,
      ['nut-free','whole-grain'],
      '100% whole grain sprouted bread, Atlantic smoked salmon, light cream cheese, capers, dill.'),
    F('v_pumpkin', 'Roasted Pumpkin & Ginger Soup', '🎃', 'veg', 'veg', 1.40, '1 cup (250 mL)', 115, 3, 5, 6, 6, 210, 9, 2, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','whole-food'],
      'Roasted pumpkin, carrot, onion, fresh ginger, low-sodium vegetable broth, pumpkin seeds.'),
    F('m_turk_burr', 'Turkey & Black Bean Whole-Wheat Burrito', '🌯', 'main', 'protein', 2.80, '1 burrito (250 g)', 390, 27, 9, 3, 3, 410, 18, 10, 0,
      ['nut-free','dairy-free','whole-grain'],
      '100% whole wheat tortilla, lean ground turkey, black beans, brown rice, tomato salsa, lettuce.'),
    F('p_soba_edam', 'Chilled Edamame & Soba Noodle Salad', '🍜', 'protein', 'protein', 2.40, '1 bowl (240 g)', 310, 17, 7, 3, 3, 280, 12, 3, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','whole-grain','global'],
      '100% buckwheat soba noodles, shelled edamame, shredded carrot, cucumber, sesame ginger dressing.'),
    F('p_sardines', 'Atlantic Sardines & Rye Crackers', '🐟', 'protein', 'protein', 1.65, '1 tin + 4 crackers (110 g)', 240, 21, 4, 0, 0, 310, 13, 12, 0,
      ['nut-free','dairy-free','whole-grain'],
      'Wild Atlantic sardines in water, whole grain rye crackers, lemon wedge.'),
    F('p_diet_coke_fish', 'Diet Coke Fish (1 Minnow)', '🐟', 'protein', 'protein', 0.15, '1 tiny minnow (5 g)', 6, 1, 0, 0, 0, 5, 0, 0, 0,
      ['nut-free','dairy-free','gluten-free','whole-food'],
      'Single whole wild minnow (5 g).'),
    F('p_ricotta', 'Whipped Ricotta & Berry Whole-Grain Toast', '🍓', 'protein', 'protein', 1.75, '1 slice (125 g)', 210, 11, 5, 6, 6, 170, 7, 14, 0,
      ['nut-free','vegetarian','whole-grain'],
      '100% whole grain toast, part-skim ricotta cheese, fresh strawberries, chia seeds.'),
    F('s_donut', 'Glazed Sprinkled Frosted Donut', '🍩', 'side', 'side', 1.60, '1 donut (75 g)', 340, 4, 1, 28, 28, 290, 13, 42, 0,
      ['nut-free','vegetarian','trap'],
      'Enriched white flour, sugar, palm oil shortening, icing sugar, corn syrup, artificial colour.',
      'Refined flour + icing + shortening: 28% DV sugar and 42% DV saturated fat!'),
    F('m_poutine', 'Loaded Bacon Cafeteria Poutine', '🍟', 'main', 'side', 3.40, '1 bowl (340 g)', 780, 21, 5, 4, 4, 1580, 69, 85, 0,
      ['nut-free','trap'],
      'Deep-fried potatoes, cheddar cheese curds, beef gravy mix (salt, modified corn starch), bacon bits.',
      '69% DV sodium and 85% DV saturated fat in a single bowl!'),
    F('v_brussels', 'Roasted Maple-Mustard Brussels Sprouts', '🥬', 'veg', 'veg', 1.15, '1 cup (110 g)', 85, 4, 4, 5, 5, 95, 4, 1, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','whole-food'],
      'Brussels sprouts, olive oil, grainy Dijon mustard, tiny drizzle of pure maple syrup.'),
    F('v_mango_bean', 'Mango, Black Bean & Bell Pepper Salad', '🥭', 'veg', 'veg', 1.45, '1 cup (165 g)', 145, 5, 6, 12, 12, 70, 3, 0, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','whole-food'],
      'Fresh mango, black beans, red bell pepper, red onion, lime juice, cilantro.'),
    F('v_pineapple', 'Fresh Pineapple Chunks', '🍍', 'veg', 'veg', 1.10, '1 cup (165 g)', 82, 1, 2, 16, 16, 2, 0, 0, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','whole-food'],
      'Fresh golden pineapple.'),
    F('v_caprese', 'Cherry Tomatoes & Bocconcini Cup', '🍅', 'veg', 'veg', 1.55, '1 cup (140 g)', 135, 9, 2, 4, 4, 140, 6, 18, 0,
      ['nut-free','vegetarian','gluten-free'],
      'Cherry tomatoes, fresh mini mozzarella (bocconcini), basil leaves, olive oil.'),
    F('s_kalechips', 'Baked Kale & Sea Salt Chips', '🥬', 'side', 'veg', 1.25, '1 bag (25 g)', 110, 4, 3, 1, 1, 130, 6, 3, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','whole-food'],
      'Curly kale, olive oil, nutritional yeast, pinch of sea salt.'),
    F('d_kefir', 'Plain Probiotic Kefir Drink', '🥛', 'drink', 'drink', 1.35, '250 mL', 110, 11, 0, 9, 9, 115, 5, 10, 0,
      ['nut-free','vegetarian','gluten-free','water-drink'],
      'Partly skimmed milk, live probiotic kefir cultures, vitamin D3.'),
    F('d_matcha', 'Sweetened Iced Matcha Latte (Large)', '🍵', 'drink', 'drink', 3.45, '473 mL', 360, 9, 1, 44, 44, 190, 8, 28, 85,
      ['nut-free','vegetarian','gluten-free','trap'],
      'Whole milk, sugar, sweetened matcha green tea powder (sugar, ground green tea), vanilla syrup.',
      'Green looks healthy, but the first ingredient in the matcha powder is sugar (44% DV sugar + 85 mg caffeine)!'),
    F('d_boba', 'Brown Sugar Bubble Tea with Pearls', '🧋', 'drink', 'drink', 4.25, '500 mL', 470, 5, 0, 62, 62, 160, 7, 32, 65,
      ['nut-free','vegetarian','gluten-free','trap'],
      'Whole milk, tapioca pearls, brown sugar syrup, glucose-fructose, black tea, creamer.',
      'Dessert in a cup: 62% DV sugar and 32% DV saturated fat!'),
    F('s_yogtube', 'Neon Berry Squeezable Yogurt Tube', '🍓', 'side', 'side', 0.85, '1 tube (60 g)', 70, 2, 0, 11, 11, 40, 2, 4, 0,
      ['nut-free','vegetarian','gluten-free','trap'],
      'Milk, sugar, modified corn starch, glucose-fructose, beet juice colour, artificial flavour.',
      'Only 2 g protein with two added sugars (sugar + glucose-fructose)!'),
    F('s_seaweed', 'Roasted Sesame Seaweed Snacks', '🍙', 'side', 'veg', 0.95, '1 pack (10 g)', 50, 2, 2, 0, 0, 110, 5, 2, 0,
      ['nut-free','vegetarian','dairy-free','gluten-free','whole-food','global'],
      'Roasted nori seaweed, sesame oil, sea salt.')
  ];

  // ================= 24 CAFETERIA ORDER TICKETS =================
  const ORDERS = [
    {
      id: 'ord_01', title: 'Standard Grade 8 Lunch', customer: 'Homeroom 801',
      brief: 'Build a balanced Canada\'s Food Guide tray: veg/fruit, protein, whole grain, and a smart drink. Keep sodium & sugar low.',
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 18, maxSodDv: 30, maxSugDv: 25, maxCaf: 0, noTraps: true }
    },
    {
      id: 'ord_02', title: 'Tournament Day Athlete Fuel', customer: 'Grade 8 Soccer Captain',
      brief: 'Big afternoon game! Needs high protein (28g+), good fibre (8g+), whole grains, and zero energy-drink caffeine.',
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 28, minFibG: 8, maxSodDv: 35, maxSugDv: 30, maxCaf: 0, noTraps: true }
    },
    {
      id: 'ord_03', title: 'Tight $4.50 Cafeteria Budget', customer: 'Budget-Smart Student',
      brief: 'Stay at or under $4.50 while still hitting veg/fruit, protein (15g+), whole grain, and water/milk.',
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 15, maxBudget: 4.50, maxSodDv: 30, maxSugDv: 25, maxCaf: 0 }
    },
    {
      id: 'ord_04', title: 'Fix the "Healthy-Looking" Tray!', customer: 'Trap Audit #1',
      brief: 'This tray looks trendy, but it is full of label traps. Remove the traps and rebuild a balanced, low-sugar, low-sodium meal!',
      preloaded: ['v_fruitcup', 'g_multigrain', 'd_juice', 's_granola'],
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 18, maxSodDv: 30, maxSugDv: 25, maxCaf: 0, noTraps: true }
    },
    {
      id: 'ord_05', title: '100% Nut-Free Homeroom', customer: 'Allergy-Safe Table',
      brief: 'Strict nut-free tray! Zero peanuts or tree nuts, balanced Food Guide plate, and at least 20g protein.',
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 20, maxSodDv: 30, maxSugDv: 25, reqTag: 'nut-free', maxCaf: 0 }
    },
    {
      id: 'ord_06', title: 'Plant-Powered Vegetarian Tray', customer: 'Veggie Club Lead',
      brief: '100% vegetarian tray with strong plant protein (20g+) and high fibre (10g+). No label traps!',
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 20, minFibG: 10, maxSodDv: 30, maxSugDv: 25, reqTag: 'vegetarian', maxCaf: 0, noTraps: true }
    },
    {
      id: 'ord_07', title: 'Fix the Sodium Bomb!', customer: 'Trap Audit #2',
      brief: 'Instant ramen + pickle + pizza blew past 100% DV sodium. Strip out the traps and serve a balanced tray under 25% DV sodium.',
      preloaded: ['m_ramen', 's_pickle', 'd_soda'],
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 18, maxSodDv: 25, maxSugDv: 25, maxCaf: 0, noTraps: true }
    },
    {
      id: 'ord_08', title: 'Dairy-Free Track Practice', customer: 'Dairy-Free Sprinter',
      brief: 'Zero dairy anywhere on the tray! Hit 22g+ protein, whole grain, veg/fruit, and a dairy-free drink.',
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 22, maxSodDv: 30, maxSugDv: 25, reqTag: 'dairy-free', maxCaf: 0 }
    },
    {
      id: 'ord_09', title: 'Gluten-Free Balanced Lunch', customer: 'Celiac-Safe Order',
      brief: 'Every single item on the tray must be gluten-free, with 20g+ protein, 6g+ fibre, and under 30% DV sodium.',
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 20, minFibG: 6, maxSodDv: 30, maxSugDv: 25, reqTag: 'gluten-free', maxCaf: 0 }
    },
    {
      id: 'ord_10', title: 'Brain Fuel: High-Fibre Study Day', customer: 'Math Test Afternoon',
      brief: 'Steady afternoon energy without a sugar crash: 12g+ fibre, 18g+ protein, max 18% DV sugar, and zero caffeine.',
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 18, minFibG: 12, maxSodDv: 30, maxSugDv: 18, maxCaf: 0, noTraps: true }
    },
    {
      id: 'ord_11', title: 'Fix the Caffeine & Sugar Crash!', customer: 'Trap Audit #3',
      brief: 'Someone ordered an Iced Coffee Blast, Energy Drink, and Bakery Muffin. Replace everything with real fueling food!',
      preloaded: ['d_icedcoffee', 'd_energy', 's_muffin'],
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 20, minFibG: 6, maxSodDv: 30, maxSugDv: 22, maxCaf: 0, noTraps: true }
    },
    {
      id: 'ord_12', title: 'Ultra-Low Sodium Challenge', customer: 'Heart-Smart Spec',
      brief: 'Keep the entire lunch tray at 15% DV sodium or lower while still hitting 18g+ protein and a whole grain.',
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 18, maxSodDv: 15, maxSugDv: 25, maxCaf: 0, noTraps: true }
    },
    {
      id: 'ord_13', title: 'Super-Saver $3.75 Tray', customer: 'Cafeteria Budget Boss',
      brief: 'Tightest budget of the day: $3.75 max! Still needs veg/fruit, 15g+ protein, whole grain, and tap water.',
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 15, maxBudget: 3.75, maxSodDv: 30, maxSugDv: 25, maxCaf: 0 }
    },
    {
      id: 'ord_14', title: 'Double Veggie Rainbow Plate', customer: 'Food Guide Inspector',
      brief: 'Canada\'s Food Guide puts half the plate in veggies & fruit! Include at least 2 veg/fruit items, 18g+ protein, and whole grain.',
      rules: { minVeg: 2, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 18, maxSodDv: 30, maxSugDv: 28, maxCaf: 0, noTraps: true }
    },
    {
      id: 'ord_15', title: 'Hockey Practice Power Tray', customer: 'Centennial Forward',
      brief: 'Needs serious fuel: 32g+ protein, 8g+ fibre, whole grain, and under 35% DV sodium. No candy-bar protein bars!',
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 32, minFibG: 8, maxSodDv: 35, maxSugDv: 25, maxCaf: 0, noTraps: true }
    },
    {
      id: 'ord_16', title: 'Vegan (Veggie + Dairy-Free) Bowl', customer: 'Plant-Based Student',
      brief: 'Zero animal products (vegetarian AND dairy-free), 18g+ protein, 10g+ fibre, whole grain, and under $5.50.',
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 18, minFibG: 10, maxBudget: 5.50, maxSodDv: 30, reqTags: ['vegetarian','dairy-free'], maxCaf: 0 }
    },
    {
      id: 'ord_17', title: 'Fix the "Gym Bro" Trap Tray', customer: 'Trap Audit #4',
      brief: 'Protein bar + fried nuggets + sports drink looks sporty, but it is loaded with sugar, sat fat, and sodium. Fix it!',
      preloaded: ['p_pro_bar', 'p_nuggets', 'd_sports'],
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 25, maxSodDv: 30, maxSugDv: 22, maxCaf: 0, noTraps: true }
    },
    {
      id: 'ord_18', title: 'Low-Sugar Label Master', customer: 'Zero-Crash Spec',
      brief: 'Keep total sugar across the entire tray at 12% DV or lower, with 20g+ protein, 8g+ fibre, and a whole grain.',
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 20, minFibG: 8, maxSodDv: 30, maxSugDv: 12, maxCaf: 0, noTraps: true }
    },
    {
      id: 'ord_19', title: 'Nut-Free + Gluten-Free Combo', customer: 'Dual-Allergy Order',
      brief: 'Every item must be both nut-free AND gluten-free! Hit 20g+ protein, veg/fruit, whole grain, and under 30% DV sodium.',
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 20, maxSodDv: 30, maxSugDv: 25, reqTags: ['nut-free','gluten-free'], maxCaf: 0 }
    },
    {
      id: 'ord_20', title: 'Band Rehearsal Balance', customer: 'After-School Band',
      brief: 'Long rehearsal ahead: under $5.00, 20g+ protein, 8g+ fibre, zero caffeine, and zero label traps.',
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 20, minFibG: 8, maxBudget: 5.00, maxSodDv: 28, maxSugDv: 22, maxCaf: 0, noTraps: true }
    },
    {
      id: 'ord_21', title: 'Fix the "Just a Salad" Trap', customer: 'Trap Audit #5',
      brief: 'A heavy bacon Caesar salad + white garlic bread + chocolate milk has 66% DV sodium and 85% DV sat fat. Rebuild it!',
      preloaded: ['v_caesar', 'g_garlicbread', 'd_chocmilk'],
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 20, maxSodDv: 25, maxSugDv: 22, maxCaf: 0, noTraps: true }
    },
    {
      id: 'ord_22', title: 'Omega-Rich Brain & Fibre Tray', customer: 'Science Fair Finalist',
      brief: 'Build a sharp, clean lunch: 2 veg/fruit items, 22g+ protein, 8g+ fibre, under 20% DV sodium, zero traps.',
      rules: { minVeg: 2, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 22, minFibG: 8, maxSodDv: 20, maxSugDv: 25, maxCaf: 0, noTraps: true }
    },
    {
      id: 'ord_23', title: 'Allergy-Safe Budget Hero ($4.75)', customer: 'Field Trip Box Lunch',
      brief: 'Nut-free AND dairy-free, max $4.75, 18g+ protein, whole grain, veg/fruit, and a smart drink.',
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 18, maxBudget: 4.75, maxSodDv: 30, reqTags: ['nut-free','dairy-free'], maxCaf: 0 }
    },
    {
      id: 'ord_24', title: 'Iron Chef Final Inspection', customer: 'School Board Dietitian',
      brief: 'Master level: 2 veg/fruit items, 26g+ protein, 10g+ fibre, max $5.50, max 20% DV sodium, max 18% DV sugar, nut-free, zero traps!',
      rules: { minVeg: 2, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 26, minFibG: 10, maxBudget: 5.50, maxSodDv: 20, maxSugDv: 18, reqTag: 'nut-free', maxCaf: 0, noTraps: true }
    },
    {
      id: 'ord_25', title: 'Global Flavours Day', customer: 'Culture Club Lunch',
      brief: 'Celebrate world food! Include at least 1 global dish (shawarma, sushi, curry, bibimbap, falafel, pho, dumplings), 18g+ protein, and under 30% DV sodium.',
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 18, maxSodDv: 30, maxSugDv: 25, needAnyTag: 'global', maxCaf: 0, noTraps: true }
    },
    {
      id: 'ord_26', title: 'Fix the Poutine & Boba Trap!', customer: 'Trap Audit #6',
      brief: 'Loaded poutine + brown sugar bubble tea hits 117% DV saturated fat and 76% DV sodium! Clear the traps and rebuild a real meal.',
      preloaded: ['m_poutine', 'd_boba'],
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 20, maxSodDv: 25, maxSugDv: 20, maxSatDv: 20, maxCaf: 0, noTraps: true }
    },
    {
      id: 'ord_27', title: 'Low Saturated Fat Challenge', customer: 'Heart-Healthy Spec',
      brief: 'Keep total saturated fat at 15% DV or lower while still hitting 20g+ protein, 8g+ fibre, whole grain, and veg/fruit.',
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 20, minFibG: 8, maxSodDv: 28, maxSugDv: 22, maxSatDv: 15, maxCaf: 0, noTraps: true }
    },
    {
      id: 'ord_28', title: 'Fix the Donut & Matcha Trap!', customer: 'Trap Audit #7',
      brief: 'A frosted donut + sweetened matcha latte + yogurt tube looks like a cafe snack, but has 83% DV sugar and 85 mg caffeine. Fix it!',
      preloaded: ['s_donut', 'd_matcha', 's_yogtube'],
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 18, minFibG: 6, maxSodDv: 28, maxSugDv: 20, maxCaf: 0, noTraps: true }
    },
    {
      id: 'ord_29', title: 'Breakfast-for-Lunch Rush', customer: 'Morning Fuel Fan',
      brief: 'Build a balanced breakfast-style lunch: whole grain (oats, pancakes, or toast), 18g+ protein, fruit/veg, smart drink, max 20% DV sugar.',
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 18, minFibG: 7, maxSodDv: 25, maxSugDv: 20, maxCaf: 0, noTraps: true }
    },
    {
      id: 'ord_30', title: 'Regional Track Finals (35g+ Pro)', customer: 'Varsity Track Team',
      brief: 'Heavy training day: 35g+ protein, 10g+ fibre, whole grain, veg/fruit, under 35% DV sodium, zero caffeine.',
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 35, minFibG: 10, maxSodDv: 35, maxSugDv: 25, maxCaf: 0, noTraps: true }
    },
    {
      id: 'ord_31', title: 'Ultra-Fibre 15g+ Challenge', customer: 'Gut Health Spec',
      brief: 'Hit 15g+ fibre (beans, lentils, berries, quinoa, veggies, chia oats!) with 18g+ protein and under 25% DV sodium.',
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 18, minFibG: 15, maxSodDv: 25, maxSugDv: 22, maxCaf: 0, noTraps: true }
    },
    {
      id: 'ord_32', title: 'Super-Tight $3.50 Budget Boss', customer: 'Cafeteria Saver',
      brief: 'Can you build a full Food Guide lunch for $3.50 or less? Veg/fruit, 15g+ protein, whole grain, and free tap water!',
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 15, maxBudget: 3.50, maxSodDv: 30, maxSugDv: 25, maxCaf: 0 }
    },
    {
      id: 'ord_33', title: 'Fix the Heavy Curry & Spring Rolls!', customer: 'Trap Audit #8',
      brief: 'Heavy cream butter chicken + deep-fried spring rolls = 97% DV sat fat and 82% DV sodium! Swap for cleaner global flavours.',
      preloaded: ['m_butterchick', 'm_springroll'],
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 20, maxSodDv: 30, maxSatDv: 20, maxCaf: 0, noTraps: true }
    },
    {
      id: 'ord_34', title: 'Plant-Based Global Bowl', customer: 'Eco-Kitchen Crew',
      brief: 'Vegetarian AND dairy-free, include a global dish, 18g+ protein, 10g+ fibre, under 28% DV sodium.',
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 18, minFibG: 10, maxSodDv: 28, reqTags: ['vegetarian','dairy-free'], needAnyTag: 'global', maxCaf: 0, noTraps: true }
    },
    {
      id: 'ord_35', title: 'Dairy-Free + Low Sat Fat', customer: 'Clean Fuel Spec',
      brief: '100% dairy-free, max 12% DV saturated fat, 22g+ protein, whole grain, veg/fruit, zero traps.',
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 22, maxSodDv: 28, maxSatDv: 12, reqTag: 'dairy-free', maxCaf: 0, noTraps: true }
    },
    {
      id: 'ord_36', title: 'Grand Master Dietitian Audit', customer: 'Province-Wide Finals',
      brief: 'Ultimate test: 2 veg/fruit, 28g+ protein, 12g+ fibre, max $5.50, max 18% DV sodium, max 15% DV sat fat, max 18% DV sugar, nut-free, zero traps!',
      rules: { minVeg: 2, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 28, minFibG: 12, maxBudget: 5.50, maxSodDv: 18, maxSugDv: 18, maxSatDv: 15, reqTag: 'nut-free', maxCaf: 0, noTraps: true }
    },
    {
      id: 'ord_37', title: 'One-Swap Fix: Sodium Bomb', customer: 'Track Meet Runner',
      swap: true,
      preloaded: ['v_apple', 'p_chicken', 'm_ramen', 'd_water'],
      brief: 'This tray is ONE item away from perfect! That instant noodle cup blasts the sodium limit (80% DV). Yank it and swap in one better food for a +100 Surgical Swap bonus!',
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 20, maxSodDv: 25, maxSugDv: 25, maxCaf: 0, noTraps: true }
    },
    {
      id: 'ord_38', title: 'One-Swap Fix: Cereal Sugar Trap', customer: 'Morning Study Group',
      swap: true,
      preloaded: ['v_berries', 'p_eggs', 'g_multigrain', 'd_water'],
      brief: 'This tray is ONE item away from perfect! That sugary "multigrain" cereal is refined white flour with 16% DV sugar. Yank it and swap in one real whole grain for +100 Surgical Swap!',
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 18, minFibG: 6, maxSodDv: 30, maxSugDv: 20, maxCaf: 0, noTraps: true }
    },
    {
      id: 'ord_39', title: 'One-Swap Fix: Caffeine Crash', customer: 'Robotics Build Night',
      swap: true,
      preloaded: ['v_carrots', 'm_turkey_wrap', 'g_brownrice', 'd_energy'],
      brief: 'This tray is ONE item away from perfect! The VOLT-X energy drink adds 180 mg caffeine on a zero-caffeine ticket. Yank it and swap in one smart drink for +100 Surgical Swap!',
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 20, maxSodDv: 30, maxSugDv: 25, maxCaf: 0, noTraps: true }
    },
    {
      id: 'ord_40', title: 'One-Swap Fix: Peanut Alert', customer: 'Field Trip Allergy Table',
      swap: true,
      preloaded: ['v_pear', 'p_peanut', 'g_brownrice', 'd_water'],
      brief: 'This tray is ONE item away from perfect! The peanut butter cup breaks the strict nut-free table rule. Yank it and swap in one nut-free protein for +100 Surgical Swap!',
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 15, maxSodDv: 30, maxSugDv: 25, reqTags: ['nut-free'], maxCaf: 0 }
    },
    {
      id: 'ord_41', title: 'One-Swap Fix: Fried and Fatty', customer: 'Hockey Practice',
      swap: true,
      preloaded: ['v_broccoli', 'p_nuggets', 'g_ww_pasta', 'd_water'],
      brief: 'This tray is ONE item away from perfect! Deep-fried nuggets spike saturated fat to 25% DV and add 30% DV sodium. Yank them and swap in one clean protein for +100 Surgical Swap!',
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 20, maxSodDv: 30, maxSugDv: 25, maxSatDv: 15, maxCaf: 0, noTraps: true }
    },
    {
      id: 'ord_42', title: 'One-Swap Fix: Over Budget', customer: 'Cafeteria Budget Boss',
      swap: true,
      preloaded: ['v_carrots', 'm_salmon_poke', 'g_oats', 'd_water'],
      brief: 'This tray is ONE item away from perfect, but the $3.25 poke bowl pushes the total over the $4.00 budget! Yank it and swap in one affordable protein for +100 Surgical Swap!',
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 15, maxBudget: 4.00, maxSodDv: 30, maxSugDv: 25, maxCaf: 0 }
    },
    {
      id: 'ord_43', title: 'Dairy-Free Lunchbox', customer: 'Dairy Allergy Student',
      brief: 'Strict dairy allergy! Build a balanced plate with 18g+ protein and zero milk, yogurt, cheese, kefir, or creamy sauces.',
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 18, maxSodDv: 30, maxSugDv: 25, reqTags: ['dairy-free'], maxCaf: 0 }
    },
    {
      id: 'ord_44', title: 'Celiac-Safe Plate', customer: 'Gluten-Free Student',
      brief: 'Celiac-safe ticket! Zero wheat, barley, rye, or breaded foods. Hit 18g+ protein and 6g+ fibre using gluten-free whole grains like brown rice, quinoa, or oats.',
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 18, minFibG: 6, maxSodDv: 30, maxSugDv: 25, reqTags: ['gluten-free'], maxCaf: 0 }
    },
    {
      id: 'ord_45', title: 'One-Swap Fix: Hidden Dairy Alert', customer: 'Dairy Allergy Table',
      swap: true,
      preloaded: ['v_berries', 'p_greek', 'g_oats', 'd_water'],
      brief: 'This tray is ONE item away from safe! Greek yogurt contains dairy. Yank it and swap in a dairy-free protein for +100 Surgical Swap!',
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 15, maxSodDv: 30, maxSugDv: 25, reqTags: ['dairy-free'], maxCaf: 0 }
    },
    {
      id: 'ord_46', title: 'One-Swap Fix: Hidden Gluten Alert', customer: 'Celiac Allergy Table',
      swap: true,
      preloaded: ['v_broccoli', 'p_salmon', 'g_ww_pasta', 'd_water'],
      brief: 'This tray is ONE item away from safe! Whole wheat pasta contains gluten. Yank it and swap in a gluten-free whole grain for +100 Surgical Swap!',
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 20, maxSodDv: 30, maxSugDv: 25, reqTags: ['gluten-free'], maxCaf: 0 }
    },
    {
      id: 'ord_47', title: 'Double Allergy Boss: Nut & Dairy Free', customer: 'Allergy-Safe Athlete',
      brief: 'Double allergy check! Must be BOTH nut-free AND dairy-free with 24g+ protein, 8g+ fibre, and zero label traps.',
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 24, minFibG: 8, maxSodDv: 25, maxSugDv: 20, reqTags: ['nut-free','dairy-free'], maxCaf: 0, noTraps: true }
    },
    {
      id: 'ord_48', title: 'Triple-Safe Allergy Boss', customer: 'Nurse Office Lunch Table',
      brief: 'Top-tier allergy challenge! Nut-free, dairy-free, AND gluten-free with 22g+ protein, 7g+ fibre, and zero label traps.',
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 22, minFibG: 7, maxSodDv: 25, maxSugDv: 20, reqTags: ['nut-free','dairy-free','gluten-free'], maxCaf: 0, noTraps: true }
    },
    {
      id: 'ord_49', title: '903 Soy & Edamame Special', customer: 'Andrew from 903', custId: 'cust_17',
      brief: 'Andrew from 903 wants NO meat - just soy, edamame, or plant protein! Hit 16g+ protein on a balanced vegetarian tray.',
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, reqTags: ['vegetarian'], minProG: 16, maxSodDv: 30, maxSugDv: 25, maxCaf: 0 }
    },
    {
      id: 'ord_50', title: 'Breakfast-for-Lunch Rush', customer: 'Nadia from 802', custId: 'cust_19',
      brief: 'Breakfast-for-lunch! Build a balanced tray with 15g+ protein and 5g+ fibre (eggs, oats, yogurt, or fruit) under 20% DV sugar.',
      rules: { minVeg: 1, minPro: 1, minGrain: 1, needWaterDrink: true, minProG: 15, minFibG: 5, maxSodDv: 25, maxSugDv: 20, maxCaf: 0 }
    }
  ];

  const ALLERGIES = [
    { id:'al_nut', tag:'nut-free', title:'Severe Peanut & Tree-Nut Allergy!', msg:'No peanuts, almonds, or nut-containing bars on this tray. Check ingredients!', bonus:75 },
    { id:'al_dairy', tag:'dairy-free', title:'Dairy / Lactose Allergy!', msg:'Zero milk, cheese, yogurt, kefir, or butter/cream sauces on this tray!', bonus:75 },
    { id:'al_gf', tag:'gluten-free', title:'Celiac / Gluten-Free Required!', msg:'Avoid wheat, barley, rye, regular wraps/pasta, and breaded items!', bonus:75 }
  ];

  const CURVEBALLS = [
    { id:'cb_meat', title:'DELIVERY DELAY: Poultry & Fish Sold Out!', msg:'Chicken, salmon, turkey, and tuna did not arrive on the truck. Pivot to plant proteins, eggs, or dairy for this tray!', banIds:['p_chicken','p_salmon','p_turkey','p_tuna','m_turkey_wrap','m_salmon_poke','m_chicken_pasta','m_shawarma','m_turk_burr','p_smoked_salm','p_sardines'] },
    { id:'cb_water', title:'FOUNTAIN MAINTENANCE: Tap Water Off!', msg:'The cafeteria water fountain is being serviced. Pick another smart drink (plain milk, kefir, unsweetened soy, or sparkling water)!', banIds:['d_water'] },
    { id:'cb_rice', title:'RICE COOKER DOWN!', msg:'No brown rice or wild rice for this ticket. Use quinoa, whole wheat pita/pasta, oats, corn tortillas, or barley!', banIds:['g_brownrice','g_wildrice','m_burrito_bowl','m_stirfry','m_curry','m_bibimbap'] },
    { id:'cb_fruit', title:'ORCHARD TRUCK LATE: Apples & Bananas Out!', msg:'Apples and bananas are sold out right now. Grab berries, veggies, salad, sweet potato, mango, or pear instead!', banIds:['v_apple','v_banana','s_applesauce'] },
    { id:'cb_dairy', title:'DAIRY COOLER BROKEN!', msg:'Milk, yogurt, kefir, and cheese are offline for this ticket. Use soy beverage, tap water, and plant/meat proteins!', banIds:['d_milk','d_kefir','p_greek','p_cottage','s_cheese','p_ricotta','v_caprese','m_tzatziki'] },
    { id:'cb_wheat', title:'BAKERY OVEN DOWN: No Wheat Bread/Wraps!', msg:'Pitas, wraps, rolls, and wheat pasta are out. Pivot to quinoa, brown rice, corn tortillas, oats, or buckwheat soba!', banIds:['g_ww_pita','g_ww_pasta','g_ww_bun','g_ww_wrap','m_turkey_wrap','m_chicken_pasta','m_shawarma','m_turk_burr'] }
  ];

  const INSPECTOR_QUIZ = [
    { q:'On a Canadian Nutrition Facts label, what does 5% DV or less mean?', opts:['A little of that nutrient','A lot of that nutrient','Zero calories','Not approved in Canada'], ans:0, note:'5% DV or less is a little; 15% DV or more is a lot.' },
    { q:'On a Canadian Nutrition Facts label, what does 15% DV or more mean?', opts:['A little of that nutrient','A lot of that nutrient','Always safe for teens','Half a serving'], ans:1, note:'15% DV or more is a lot (good for fibre/iron; watch out for sodium/sugar/sat fat).' },
    { q:'Ingredients: Rolled oats, glucose-fructose, brown sugar, honey, corn syrup. What trick is this?', opts:['Whole-grain illusion','Sugar splitting','Serving-size halving','Protein hype'], ans:1, note:'Splitting sugar into 4 names keeps sugar from appearing as the #1 ingredient!' },
    { q:'A bag of chips lists 10% DV sodium per serving, and the bag holds 2 servings. If you eat the whole bag, how much sodium is that?', opts:['5% DV','10% DV','20% DV','40% DV'], ans:2, note:'Always check the serving size first: 2 servings = double every number on the label.' },
    { q:'How are ingredients ordered on a Canadian food label?', opts:['Alphabetical order','Most expensive to cheapest','By weight, heaviest first','By healthiness'], ans:2, note:'Ingredients are always listed by weight from most to least.' },
    { q:'Why is a whole apple a better everyday choice than 100% pure apple juice?', opts:['Juice has no calories','Whole apples keep the fibre, which slows down sugar absorption','Apples have 20g protein','Juice has 80% DV sodium'], ans:1, note:'Juicing removes the fibre and concentrates free sugars.' },
    { q:'A cereal box says "MULTIGRAIN" on the front, but the first ingredient is "Enriched white wheat flour." Is it a whole grain?', opts:['Yes, multigrain always means whole grain','No, look for "100% whole grain" as the first ingredient','Only if it has 15% DV sugar','Only if it is nut-free'], ans:1, note:'"Multigrain" just means multiple grains (often refined white flours). Look for "whole grain" first.' },
    { q:'An energy drink has 0 g sugar and 180 mg caffeine. Why is it still a red flag for Grade 8s?', opts:['Zero sugar means zero energy','180 mg caffeine exceeds safe teen limits and hurts sleep & heart rate','It has too much fibre','It contains peanuts'], ans:1, note:'Zero sugar does not make a high-caffeine energy drink safe for teens.' },
    { q:'What is the main job of CARBOHYDRATES in your body?', opts:['Build bone enamel','Primary fuel for your brain and muscles','Replace water during sports','Store vitamin D'], ans:1, note:'Complex carbs (whole grains, fruit, beans) give steady energy for your brain and muscles.' },
    { q:'What is the main job of PROTEIN in your body?', opts:['Instant sugar rush','Build and repair muscles, tissues, and immune cells','Hydrate you faster than water','Lower fibre intake'], ans:1, note:'Protein is essential for growth, muscle repair, and feeling full between classes.' },
    { q:'Why does your body actually NEED healthy unsaturated fats (like salmon, avocado, olive oil, seeds)?', opts:['It does not need any fat at all','To support brain function, hormones, and absorb vitamins A, D, E, K','To raise sodium levels','To replace whole grains'], ans:1, note:'Healthy unsaturated fats are essential for teen brain growth and vitamin absorption; limit saturated/trans fats.' },
    { q:'What are the proportions on Canada\'s Food Guide plate?', opts:['1/2 protein, 1/4 grains, 1/4 veg','1/2 vegetables & fruit, 1/4 whole grains, 1/4 protein','1/2 dairy, 1/2 meat','Equal thirds of snacks, drinks, and mains'], ans:1, note:'Canada\'s Food Guide recommends 1/2 veg & fruit, 1/4 whole grains, 1/4 protein, and water as your drink of choice.' },
    { q:'What is a "calorie" on a food label?', opts:['A type of unhealthy fat','A unit of energy your body uses to think, move, and grow','The amount of sugar in grams','A vitamin supplement'], ans:1, note:'Calories are simply fuel/energy - growing teens need enough real fuel every day, not crash diets.' },
    { q:'Why do extreme crash diets or skipping meals backfire for teens?', opts:['They slow metabolism, drain focus/mood, and harm growth','They double your protein automatically','They are recommended by Canada\'s Food Guide','They add extra fibre'], ans:0, note:'Teens are growing fast - fueling consistently with balanced meals supports both physical and mental health.' },
    { q:'A sweetened iced matcha latte is bright green. Why might it still be a label trap?', opts:['Green tea has too much fibre','Sweetened matcha powder often lists sugar as the #1 ingredient + adds caffeine','Milk has 80% DV sodium','It is always gluten-free'], ans:1, note:'Always check the label and ingredients - healthy colours and words do not guarantee low sugar!' },
    { q:'Which nutrient helps keep digestion healthy, keeps you full longer, and slows down blood sugar spikes?', opts:['Sodium','Fibre','Caffeine','Saturated fat'], ans:1, note:'Fibre (found in whole grains, beans, lentils, veggies, and whole fruit) is your steady-energy superpower.' }
  ];

  const NUTRITION_TIPS = [
    'Pairing whole grains + protein keeps blood sugar steady all afternoon!',
    '5% DV or less is a little; 15% DV or more is a lot on Canadian labels.',
    'Whole fruit beats fruit juice because fibre slows down sugar absorption.',
    'Healthy fats (salmon, avocado, seeds, olive oil) fuel your growing brain!',
    'Canada\'s Food Guide: 1/2 veg & fruit, 1/4 whole grains, 1/4 protein, water first.',
    'Ingredients are listed by weight - watch for sugar splitting across 3-4 names!',
    'Calories are energy your brain and muscles need to grow, focus, and play.',
    'High sodium (15%+ DV) hides in soups, noodles, sauces, and processed meats.'
  ];

  const CUSTOMERS = {
    cust_01: {
      name: 'Marco', role: 'Soccer Striker',
      like: { re: 'banana|orange|watermelon', txt: 'fruit', line: 'Yes! Fresh fruit keeps my legs flying in the second half!' },
      dislike: { re: 'broccoli|brussels', txt: 'broccoli', line: 'Aw man, steamed broccoli right before soccer? Tough chew, Chef!' }
    },
    cust_02: {
      name: 'Maya', role: 'Track Sprinter',
      like: { re: 'oats|chia|pancake|berr', txt: 'oats and berries', line: 'Oats and berries! Clean sprint fuel with zero stomach ache!' },
      dislike: { re: 'tuna|sardine', txt: 'fishy smells', line: 'Whoa, tinned fish before track? Everyone in lane 4 can smell it!' }
    },
    cust_03: {
      name: 'Jonah', role: 'Band Drummer',
      like: { re: 'burrito|turk_burr|corn_tort|ww_wrap', txt: 'wraps and burritos', line: 'A wrap I can hold with one hand while holding drumsticks! Awesome!' },
      dislike: { re: 'cottage|ricotta', txt: 'cottage cheese', line: 'Curds and whey? Not really my jam before jazz band, Chef.' }
    },
    cust_04: {
      name: 'Dev', role: 'Robotics Captain',
      like: { re: 'sushi|edamame|soba|miso|bibimbap', txt: 'Japanese and Korean', line: 'Elite choice! Sushi and Japanese/Korean dishes power our whole robot build!' },
      dislike: { re: 'beef_chili', txt: 'chili', line: 'Heavy chili right over the circuit boards? Dangerously messy, Chef!' }
    },
    cust_05: {
      name: 'Theo', role: 'Drama Club Lead',
      like: { re: 'pasta|caprese|tomato', txt: 'tomato dishes', line: 'Bravo! Encore! Fresh tomato flavour deserves a standing ovation!' },
      dislike: { re: 'kalechips|seaweed', txt: 'kale chips', line: 'Dry kale leaves before a monologue? My throat is crying!' }
    },
    cust_06: {
      name: 'Cole', role: 'Skateboarder',
      like: { re: 'shawarma|falafel|hummus|pita', txt: 'Middle Eastern', line: 'Sick! Shawarma, hummus, and pita are top-tier lunch fuel!' },
      dislike: { re: 'g_oats|chia_oats', txt: 'oatmeal at lunch', line: 'Oatmeal at noon? Feels like I overslept until Period 4!' }
    },
    cust_07: {
      name: 'Sofia', role: 'Art Club',
      like: { re: 'kiwi|mango|pineapple|berr|spinach', txt: 'colourful produce', line: 'Look at that palette! Bright fruit and greens taste as good as they look!' },
      dislike: { re: 'brownrice|barley', txt: 'all-brown plates', line: 'So beige, Chef! Give my plate at least a splash of colour!' }
    },
    cust_08: {
      name: 'Ethan', role: 'Library Bookworm',
      like: { re: 'tomato_soup|lentil|stew|pumpkin', txt: 'warm soups', line: 'Warm, cozy bowl for quiet reading hour. Thank you, Chef!' },
      dislike: { re: 'snap|cucumber', txt: 'loud crunchy food', line: 'CRUNCH! Everyone in the quiet reading corner just glared at me!' }
    },
    cust_09: {
      name: 'Sam', role: 'Hockey Forward',
      like: { re: 'chicken|turkey|beef', txt: 'meat', line: 'Now THAT is hockey fuel! Solid protein for three hard periods!' },
      dislike: { re: 'quinoa', txt: 'quinoa', line: 'Tiny little seeds rolling off my fork? Give me real bite, Chef!' }
    },
    cust_10: {
      name: 'Okafor', role: 'Science Teacher',
      like: { re: 'salmon|sardine|avocado', txt: 'omega-3 foods', line: 'Brain-cell membrane science on a plate! Love the omega-3s!' },
      dislike: { re: 'sparkling', txt: 'fizzy water', line: 'Too fizzy before afternoon lab demo! Still water next time please.' }
    },
    cust_11: {
      name: 'MacLeod', role: 'Principal',
      like: { re: 'grilled_cheese|egg_muffin|tomato_soup', txt: 'classics', line: 'Ah, a comforting cafeteria classic done the healthy way!' },
      dislike: { re: 'sushi|seaweed|miso', txt: 'seaweed', line: 'I appreciate the nutrition, though seaweed is not my favourite!' }
    },
    cust_12: {
      name: 'River', role: 'Eco Club',
      like: { re: 'lentil|chickpea|blackbean|falafel|tofu', txt: 'plant protein', line: 'Low-footprint plant power! Huge win for us and the planet!' },
      dislike: { re: 'beef|turkey|chicken|salmon|tuna|sardine', txt: 'meat and fish', line: 'Hey, I eat mostly plant-based for the Eco Club, remember?' }
    },
    cust_13: {
      name: 'Amara', role: 'Culture Club',
      like: { re: 'curry|pho|dumpling|bibimbap|shawarma|sushi|pierogi|tzatziki', txt: 'global dishes', line: 'Amazing! Global flavours make every lunch feel like a celebration!' },
      dislike: { re: 'popcorn|rye|pretzel', txt: 'plain crackers', line: 'Just plain dry crackers? Where is the seasoning and spice, Chef?' }
    },
    cust_14: {
      name: 'Malik', role: 'Basketball Centre',
      like: { re: 'beef_chili|burrito|chicken_pasta|turk_burr', txt: 'hearty bowls', line: 'Boom! Big hearty bowl to fuel tip-off after school!' },
      dislike: { re: 'v_salad|cucumber|v_spinach', txt: 'light salads', line: 'I am 6 foot 2! A bowl of lettuce will not last me till Period 5!' }
    },
    cust_15: {
      name: 'Fournier', role: 'School Dietitian',
      like: { re: 'spinach|broccoli|brussels|kale', txt: 'dark greens', line: 'Dark leafy and cruciferous greens! Textbook micronutrient game!' },
      dislike: { re: 'popcorn|pretzel|seaweed', txt: 'snack food as lunch', line: 'Snack packs on a dietitian inspection tray? Come on, Chef!' }
    },
    cust_17: {
      name: 'Andrew', role: '903 Soy & Edamame Fan', avatar: 'cust_04',
      like: { re: 'soy|edamame|tofu', txt: 'soy and edamame', line: 'YES! Soy and edamame! Zero meat, pure 903 plant power!' },
      dislike: { re: 'beef|chicken|turkey|salmon|tuna|sardine|pork|bacon|meat', txt: 'meat', line: 'Whoa, I am Andrew from 903 - no meat, just soy and edamame!' }
    },
    cust_18: {
      name: 'Jordan', role: 'Spice & Curry Fan', avatar: 'cust_06',
      like: { re: 'curry|chili|bibimbap|shawarma|salsa', txt: 'bold spices', line: 'Now THAT has some kick! Bold flavour wakes up Period 4!' },
      dislike: { re: 'oats|rice_cake|cottage', txt: 'bland foods', line: 'Zero spice, Chef? My taste buds just fell asleep!' }
    },
    cust_19: {
      name: 'Nadia', role: '802 Breakfast-for-Lunch', avatar: 'cust_07',
      like: { re: 'egg|oats|chia|yog|berr|banana', txt: 'breakfast-for-lunch', line: 'Eggs, oats, and berries at lunch? Best meal of the day!' },
      dislike: { re: 'tuna|sardine|smoked_salm', txt: 'tinned fish', line: 'Fish at noon when I wanted breakfast-for-lunch? Hard pass!' }
    },
    cust_20: {
      name: 'Mr. Waugh', role: 'Room 8 Teacher', avatar: 'cust_10',
      like: { re: 'salmon|avocado|edamame|diet_coke_fish', txt: 'brain fuel', line: 'Solid nutrition! Ready to teach five more periods without a crash!' },
      dislike: { re: 'donut|soda|energy|icedcoffee|d_diet_coke', txt: 'sugar & caffeine traps', line: 'Nice try! Room 8 teachers read the Nutrition Facts label first!' }
    }
  };

  return { FOODS, ORDERS, CURVEBALLS, ALLERGIES, INSPECTOR_QUIZ, NUTRITION_TIPS, CUSTOMERS };
})();
