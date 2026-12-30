-- Seed the original gallery sketches (ids are reverse display order; API returns id DESC)
INSERT OR IGNORE INTO sketches
  (id, title, description, category, medium, tags, date, drive_file_id, emoji, featured, likes, size_class)
VALUES
  (1, 'Star Warrior', 'An original manga character I invented — Star Warrior Yuki! She has star-shaped magic powers and protects the moon.', 'manga', 'Pencil', 'Manga,Original,Character', '2025-04-01', NULL, '⭐', '', 41, ''),
  (2, 'Rainy Day Windowsill', 'Looking out the window on a rainy afternoon with a cup of hot cocoa and a book. This one is very personal to me.', 'nature', 'Pencil', 'Nature,Cozy,Pencil', '2024-09-01', NULL, '🌧️', '', 38, 'sk-wide'),
  (3, 'Hummingbird', 'A hummingbird hovering by a flower. I love drawing wings — the feather details took forever but I''m so happy with this.', 'animals', 'Pencil', 'Animals,Bird,Detailed', '2025-02-01', NULL, '🐦', '', 29, ''),
  (4, 'Grandma''s Smile', 'A portrait of my grandma from a photo. The hardest part was getting her eyes right. She cried when she saw it!', 'portrait', 'Pencil', 'Portrait,Pencil,Family', '2024-10-01', NULL, '👵', '', 52, ''),
  (5, 'Dragon Over the Mountains', 'My biggest sketch ever — a dragon soaring over snowy mountains at sunset. Took me 2 weeks and so many pencils!', 'fantasy', 'Pencil', 'Fantasy,Dragon,Pencil,Epic', '2025-01-01', NULL, '🐉', '⭐ Best Work', 47, 'sk-big'),
  (6, 'Cherry Blossom Tree', 'A full cherry blossom tree in the breeze. I spent 3 days on all the tiny petals — worth it!', 'nature', 'Pencil', 'Nature,Pencil,Flowers', '2025-03-01', NULL, '🌸', '', 31, ''),
  (7, 'Sleeping Fox', 'A little fox curled up under autumn leaves. I love how fluffy his tail came out! Used hatching for the fur texture.', 'animals', 'Pencil', 'Animals,Pencil,Nature', '2024-11-01', NULL, '🦊', '', 18, ''),
  (8, 'Sakura Dreams', 'My favourite manga character — inspired by Cardcaptor Sakura. Drew this with 2B pencil and added flower details around her.', 'manga', 'Pencil', 'Manga,Pencil,Character', '2024-12-01', NULL, '🌸', '⭐ Featured', 24, 'sk-tall');

-- Crochet showcase entries (category = 'crochet'). Images are stored in the
-- Cloudflare KV namespace SKETCH_IMAGES under the listed image_key values.
INSERT INTO sketches (title, description, category, medium, tags, date, image_key, emoji, likes)
SELECT 'Cream Crochet Tote Bag', 'A soft cream-coloured tote bag crocheted with an airy openwork mesh pattern and double handles — light, roomy and perfect for carrying everyday essentials.', 'crochet', 'Crochet', 'Crochet,Bag,Tote,Accessories', '2026-12-30', 'sketches/crochet-tote-bag.jpg', '👜', 0
WHERE NOT EXISTS (SELECT 1 FROM sketches WHERE title = 'Cream Crochet Tote Bag' AND category = 'crochet');

INSERT INTO sketches (title, description, category, medium, tags, date, image_key, emoji, likes)
SELECT 'Paw Hand Warmer & Mitt', 'A cozy paw-themed set made with chunky yarn — a white paw-shaped mitt with grey paw pads, plus matching round hand warmers joined by a grey strap. Warm and adorable!', 'crochet', 'Crochet', 'Crochet,Paw,Mittens,Hand Warmers', '2026-12-30', 'sketches/paw-hand-warmer.jpg', '🐾', 0
WHERE NOT EXISTS (SELECT 1 FROM sketches WHERE title = 'Paw Hand Warmer & Mitt' AND category = 'crochet');

INSERT INTO sketches (title, description, category, medium, tags, date, image_key, emoji, likes)
SELECT 'Mini Crochet Pouches', 'Three tiny crochet pouches — a pastel yellow one with a pink bow and scalloped trim, a white one with grey edging, and a strawberry-shaped pouch with green leaves and white seeds. Cute for storing small treasures!', 'crochet', 'Crochet', 'Crochet,Pouches,Strawberry,Cute', '2026-12-30', 'sketches/mini-crochet-pouches.jpg', '🍓', 0
WHERE NOT EXISTS (SELECT 1 FROM sketches WHERE title = 'Mini Crochet Pouches' AND category = 'crochet');
