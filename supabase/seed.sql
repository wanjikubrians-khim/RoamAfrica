-- Seed data for RoamAfrica (Kenya and East Africa destinations, sample packages, settings)

insert into public.site_settings (
  company_name,
  tagline,
  phone,
  email,
  whatsapp_number,
  address,
  hero_config
)
values (
  'RoamAfrica',
  'Discover. Explore. Experience.',
  '+254 700 000 000',
  'info@roamafrica.com',
  '254700000000',
  'Westlands, Nairobi, Kenya',
  '{
    "headline": "Discover. Explore. Experience.",
    "subheadline": "Curated African safaris, coastal escapes, and tailor-made journeys across Kenya, East Africa, and beyond.",
    "media_url": "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=2000&q=80",
    "media_type": "image"
  }'::jsonb
)
on conflict do nothing;

-- Seed initial destinations
insert into public.destinations (
  name,
  slug,
  region,
  country,
  short_description,
  description,
  cover_image_url,
  activities,
  best_time_to_visit,
  estimated_cost_kes,
  estimated_cost_usd,
  is_featured,
  sort_order
)
values
  (
    'Maasai Mara',
    'maasai-mara',
    'kenya',
    'Kenya',
    'Iconic savannah plains home to the Big Five and the annual Great Wildebeest Migration.',
    'The Maasai Mara National Reserve is Kenya''s premier wildlife sanctuary. Famous for its endless rolling grasslands, dramatic river crossings, and rich Maasai heritage, it offers unforgettable year-round game viewing.',
    'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1400&q=80',
    array['Game Drives', 'Hot Air Balloon Safari', 'Maasai Village Visit', 'Sundowners', 'Wildlife Photography'],
    'July to October (Great Migration) and January to March',
    38500,
    450,
    true,
    1
  ),
  (
    'Diani Beach',
    'diani-beach',
    'kenya',
    'Kenya',
    'Award-winning powdery white sands, turquoise Indian Ocean waters, and lush coastal forests.',
    'Located along Kenya''s south coast, Diani Beach blends barefoot luxury with ocean adventure. Enjoy coral reef snorkeling, dhow sunset cruises, kitesurfing, and serene beachfront resorts.',
    'https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=1400&q=80',
    array['Snorkeling & Diving', 'Sunset Dhow Cruise', 'Wasini Island Excursion', 'Kitesurfing', 'Skydiving'],
    'December to March and July to October',
    28000,
    320,
    true,
    2
  ),
  (
    'Amboseli',
    'amboseli',
    'kenya',
    'Kenya',
    'Close encounters with free-ranging elephant herds beneath the snow-capped peak of Mount Kilimanjaro.',
    'Amboseli National Park delivers some of Africa''s most recognizable vistas. Its wetlands attract large elephant families, lions, cheetahs, and over 400 bird species with Mount Kilimanjaro towering in the background.',
    'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1400&q=80',
    array['Elephant Viewing', 'Game Drives', 'Observation Hill Hike', 'Bird Watching', 'Photography'],
    'June to October and January to February',
    32000,
    380,
    true,
    3
  ),
  (
    'Zanzibar',
    'zanzibar',
    'east_africa',
    'Tanzania',
    'Historic Stone Town alleyways, aromatic spice plantations, and idyllic coral-ringed beaches.',
    'The Spice Island of Zanzibar pairs centuries of Swahili and Omani heritage with pristine northern and eastern beaches. Ideal for honeymoons, post-safari relaxation, and cultural discovery.',
    'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1400&q=80',
    array['Stone Town Walking Tour', 'Spice Farm Tour', 'Mnemba Atoll Snorkeling', 'Prison Island', 'Sunset Dhow'],
    'June to October and December to February',
    85000,
    780,
    true,
    4
  ),
  (
    'Watamu',
    'watamu',
    'kenya',
    'Kenya',
    'Protected marine national park, tranquil coves, and ancient Swahili ruins along the north coast.',
    'Watamu is a serene coastal gem known for crystal-clear lagoons, sea turtle conservation, Mida Creek boardwalks, and the historic Gede Ruins.',
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80',
    array['Marine Park Snorkeling', 'Mida Creek Kayaking', 'Gede Ruins Tour', 'Deep Sea Fishing'],
    'October to March',
    26500,
    310,
    false,
    5
  ),
  (
    'Tsavo',
    'tsavo',
    'kenya',
    'Kenya',
    'Vast wilderness of red-dusted elephants, volcanic lava flows, and crystal-clear Mzima Springs.',
    'Divided into Tsavo East and Tsavo West, this immense ecosystem offers untamed safari landscapes, dramatic ridges, and convenient access between Nairobi and the coast.',
    'https://images.unsplash.com/photo-1535941339077-2dd1c7963098?auto=format&fit=crop&w=1400&q=80',
    array['Game Drives', 'Mzima Springs Visit', 'Shetani Lava Flows', 'Birding'],
    'June to October and January to February',
    29500,
    350,
    false,
    6
  ),
  (
    'Naivasha',
    'naivasha',
    'kenya',
    'Kenya',
    'Freshwater Rift Valley lake surrounded by acacia woodlands, geothermal canyons, and walking safaris.',
    'Just a short drive from Nairobi, Lake Naivasha is a favorite weekend retreat featuring Crescent Island walking safaris, Hell''s Gate cycling, and boat rides past hippos and fish eagles.',
    'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1400&q=80',
    array['Boat Safari', 'Crescent Island Walk', 'Hell''s Gate Cycling', 'Mount Longonot Hike'],
    'Year-round',
    14500,
    180,
    false,
    7
  ),
  (
    'Mount Kenya',
    'mount-kenya',
    'kenya',
    'Kenya',
    'Africa''s second-highest peak offering alpine trekking routes, glacier valleys, and highland lodges.',
    'Mount Kenya National Park is a UNESCO World Heritage Site prized by trekkers and nature lovers for its bamboo forests, moorlands, trout-filled streams, and dramatic summit peaks.',
    'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=80',
    array['Sirimon & Chogoria Treks', 'Point Lenana Summit', 'Forest Camping', 'Highland Game Viewing'],
    'January to February and July to October',
    35000,
    420,
    false,
    8
  ),
  (
    'Tanzania',
    'tanzania',
    'east_africa',
    'Tanzania',
    'Home to the Serengeti plains, Ngorongoro Crater, and Mount Kilimanjaro.',
    'Tanzania delivers classic East African adventure across its northern safari circuit, combining vast wildlife migrations, crater-floor safaris, and Africa''s highest peak.',
    'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1400&q=80',
    array['Serengeti Game Drives', 'Ngorongoro Crater Safari', 'Kilimanjaro Trekking', 'Cultural Tours'],
    'June to October and January to March',
    115000,
    1100,
    false,
    9
  ),
  (
    'Uganda',
    'uganda',
    'east_africa',
    'Uganda',
    'The Pearl of Africa, renowned for mountain gorilla trekking, chimpanzee forests, and the source of the Nile.',
    'Uganda combines misty rainforest primate encounters in Bwindi Impenetrable Forest with savannah game drives in Queen Elizabeth and Murchison Falls National Parks.',
    'https://images.unsplash.com/photo-1534177616072-ef7dc120449d?auto=format&fit=crop&w=1400&q=80',
    array['Gorilla Trekking', 'Chimpanzee Tracking', 'White Water Rafting', 'Savannah Safaris'],
    'June to August and December to February',
    125000,
    1250,
    false,
    10
  ),
  (
    'Rwanda',
    'rwanda',
    'east_africa',
    'Rwanda',
    'The Land of a Thousand Hills, blending luxury gorilla conservation, lush canopy walks, and vibrant Kigali.',
    'Rwanda offers seamless, high-impact eco-tourism across Volcanoes National Park, Nyungwe Forest, Lake Kivu, and Akagera National Park.',
    'https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?auto=format&fit=crop&w=1400&q=80',
    array['Gorilla Trekking', 'Nyungwe Canopy Walk', 'Kigali City Tour', 'Lake Kivu Retreat'],
    'June to September and December to February',
    140000,
    1450,
    false,
    11
  )
on conflict (slug) do nothing;

-- Seed sample packages
insert into public.packages (
  destination_id,
  title,
  slug,
  category,
  summary,
  description,
  duration_days,
  duration_nights,
  price_kes,
  price_usd,
  original_price_kes,
  original_price_usd,
  price_note,
  cover_image_url,
  itinerary,
  inclusions,
  exclusions,
  is_featured,
  is_special_offer,
  sort_order
)
values
  (
    (select id from public.destinations where slug = 'maasai-mara'),
    '3-Day Maasai Mara Classic Safari',
    '3-day-maasai-mara-classic-safari',
    'safari',
    'Experience thrilling Big Five game drives, golden savannah sunsets, and handpicked tented camps.',
    'Designed for both local and international travelers, this 3-day safari immerses you in the heart of the Maasai Mara with expert driver-guides, 4x4 Land Cruiser transport, and full-board lodge accommodation.',
    3,
    2,
    42500,
    520,
    48000,
    590,
    'Per person sharing',
    'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1400&q=80',
    '[
      {"day": 1, "title": "Nairobi to Maasai Mara & Afternoon Game Drive", "description": "Depart Nairobi through the Great Rift Valley viewpoint, arrive for lunch, and head out for your first afternoon game drive.", "meals": "Lunch, Dinner", "accommodation": "Mara Safari Camp"},
      {"day": 2, "title": "Full-Day Mara Reserve Exploration", "description": "Spend a full day tracking lions, leopards, elephants, and migration herds with a picnic lunch by the Mara River.", "meals": "Breakfast, Lunch, Dinner", "accommodation": "Mara Safari Camp"},
      {"day": 3, "title": "Sunrise Game Drive & Return to Nairobi", "description": "Optional morning game drive or Maasai village visit before breakfast and scenic return to Nairobi.", "meals": "Breakfast", "accommodation": "Departure"}
    ]'::jsonb,
    array['4x4 Safari Land Cruiser transport', '2 nights full-board accommodation', 'Professional English-speaking safari guide', 'Game drives as per itinerary', 'Bottled drinking water'],
    array['Park entry fees (quoted per residency status)', 'Hot air balloon safari (optional)', 'Personal travel insurance', 'Tips and beverages'],
    true,
    true,
    1
  ),
  (
    (select id from public.destinations where slug = 'diani-beach'),
    '4-Day Diani Beach Coastal Escape',
    '4-day-diani-beach-coastal-escape',
    'beach',
    'Unwind on white sands with SGR or flight transfers, beachfront resort stay, and a Wasini Island dhow excursion.',
    'A relaxing Indian Ocean getaway crafted for couples, families, and friends seeking warm turquoise waters, coral reef snorkeling, and Swahili hospitality.',
    4,
    3,
    36500,
    440,
    null,
    null,
    'Per person sharing',
    'https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=1400&q=80',
    '[
      {"day": 1, "title": "Arrival in Diani & Beachfront Check-in", "description": "Private transfer from Ukunda Airstrip or SGR terminus to your beachfront resort.", "meals": "Dinner", "accommodation": "Diani Beach Resort"},
      {"day": 2, "title": "Wasini Island & Kisite Marine Park", "description": "Full-day traditional dhow sail, dolphin spotting, coral snorkeling, and Swahili seafood lunch.", "meals": "Breakfast, Lunch, Dinner", "accommodation": "Diani Beach Resort"},
      {"day": 3, "title": "Leisure Day & Sunset Cruise", "description": "Relax by the ocean, enjoy spa treatments or water sports, and cap the day with a Kongo River sunset.", "meals": "Breakfast, Dinner", "accommodation": "Diani Beach Resort"},
      {"day": 4, "title": "Departure", "description": "Leisurely breakfast followed by transfer for your return flight or train.", "meals": "Breakfast", "accommodation": "Departure"}
    ]'::jsonb,
    array['3 nights half-board beachfront resort', 'Return local transfers', 'Wasini Island full-day dhow excursion', 'Marine park fees'],
    array['Flights or SGR tickets (available on request)', 'Lunches not specified', 'Personal expenses'],
    true,
    false,
    2
  ),
  (
    (select id from public.destinations where slug = 'zanzibar'),
    '5-Day Zanzibar Honeymoon & Spice Retreat',
    '5-day-zanzibar-honeymoon-retreat',
    'honeymoon',
    'Romantic beachfront suites, Stone Town heritage walks, spice tours, and private sunset dhow sailing.',
    'Celebrate love on the Spice Island. This curated itinerary balances boutique coastal relaxation in Nungwi with authentic cultural excursions in UNESCO-listed Stone Town.',
    5,
    4,
    98000,
    890,
    112000,
    990,
    'Per person sharing',
    'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1400&q=80',
    '[
      {"day": 1, "title": "Arrive Zanzibar & Stone Town Evening", "description": "Airport pickup and transfer to your boutique hotel. Evening stroll along Forodhani Gardens.", "meals": "Dinner", "accommodation": "Stone Town Boutique Hotel"},
      {"day": 2, "title": "Stone Town & Spice Plantation Tour", "description": "Guided cultural walk and spice farm tasting before transferring to the north coast.", "meals": "Breakfast, Dinner", "accommodation": "Nungwi Beach Resort"},
      {"day": 3, "title": "Mnemba Atoll Snorkeling", "description": "Boat excursion to Mnemba reef for snorkeling in crystal-clear waters.", "meals": "Breakfast, Lunch, Dinner", "accommodation": "Nungwi Beach Resort"},
      {"day": 4, "title": "Private Sunset Dhow & Beach Dinner", "description": "Relax at leisure followed by a private sunset sail and candlelit beachfront dinner.", "meals": "Breakfast, Dinner", "accommodation": "Nungwi Beach Resort"},
      {"day": 5, "title": "Departure Transfer", "description": "Transfer to Abeid Amani Karume International Airport.", "meals": "Breakfast", "accommodation": "Departure"}
    ]'::jsonb,
    array['4 nights boutique accommodation', 'Private airport and inter-hotel transfers', 'Stone Town & Spice Tour', 'Mnemba snorkeling trip', 'Private sunset dhow cruise'],
    array['International flights', 'Visa fees and Zanzibar infrastructure tax', 'Travel insurance'],
    true,
    true,
    3
  ),
  (
    (select id from public.destinations where slug = 'naivasha'),
    '2-Day Naivasha & Hell''s Gate Weekend Getaway',
    '2-day-naivasha-weekend-getaway',
    'weekend_getaway',
    'An energizing weekend escape featuring cycling in Hell''s Gate, lake boat rides, and lakeside relaxation.',
    'Perfect for Nairobi residents, groups, and families looking for a quick, well-organized Rift Valley adventure without taking leave days.',
    2,
    1,
    16500,
    210,
    null,
    null,
    'Per person sharing',
    'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1400&q=80',
    '[
      {"day": 1, "title": "Nairobi to Naivasha & Hell''s Gate Cycling", "description": "Morning drive to Naivasha, guided cycling through Hell''s Gate gorge, and lakeside resort check-in.", "meals": "Lunch, Dinner", "accommodation": "Lake Naivasha Resort"},
      {"day": 2, "title": "Boat Safari & Crescent Island Walk", "description": "Morning boat ride on Lake Naivasha and walking safari among giraffes and zebras before returning to Nairobi.", "meals": "Breakfast, Lunch", "accommodation": "Departure"}
    ]'::jsonb,
    array['Return transport from Nairobi', '1 night full-board accommodation', 'Boat ride and bicycle hire', 'Guide services'],
    array['Park entry fees', 'Drinks and personal items'],
    false,
    false,
    4
  )
on conflict (slug) do nothing;

-- Seed approved testimonials
insert into public.testimonials (
  client_name,
  client_location,
  trip_title,
  rating,
  review_text,
  status,
  is_featured
)
values
  (
    'Wanjiru Kamau',
    'Nairobi, Kenya',
    '3-Day Maasai Mara Classic Safari',
    5,
    'Everything from pickup in Nairobi to our tented camp in the Mara was seamlessly organized. Our guide spotted a leopard within two hours and made the whole trip unforgettable for our family.',
    'approved',
    true
  ),
  (
    'David & Claire Miller',
    'London, United Kingdom',
    '5-Day Zanzibar Honeymoon & Spice Retreat',
    5,
    'RoamAfrica crafted the perfect combination of safari and Zanzibar beach relaxation. Communication over WhatsApp was prompt, transparent, and warm from day one.',
    'approved',
    true
  ),
  (
    'Brian Ochieng',
    'Mombasa, Kenya',
    '2-Day Naivasha & Hell''s Gate Weekend Getaway',
    5,
    'Booked a group weekend trip for ten friends and not a single detail was missed. Great value, comfortable transport, and genuinely attentive hosts.',
    'approved',
    true
  );
