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
