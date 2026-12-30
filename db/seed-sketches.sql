-- Real sketch gallery entries (images in KV namespace SKETCH_IMAGES under image_key)
INSERT INTO sketches (title, description, category, medium, tags, date, image_key, emoji, likes, size_class)
SELECT 'Indian Bride Sketch', 'A detailed pencil sketch of a traditional Indian bride wearing layered jewellery and a veil, with bold red accents on her lips and maang tikka.', 'portrait', 'Pencil', 'Portrait,Pencil,Indian Bride,Traditional', '2026-12-30', 'sketches/indian-bride-sketch.jpeg', '👰', 0, ''
WHERE NOT EXISTS (SELECT 1 FROM sketches WHERE title = 'Indian Bride Sketch' AND category = 'portrait');

INSERT INTO sketches (title, description, category, medium, tags, date, image_key, emoji, likes, size_class)
SELECT 'Woman on a Swing', 'A pencil drawing of a woman in a patterned saree sitting on a swing, seen from behind — inspired by traditional Indian art.', 'portrait', 'Pencil', 'Portrait,Pencil,Saree,Indian Art', '2026-12-30', 'sketches/woman-on-swing-saree-sketch.jpeg', '🌸', 0, ''
WHERE NOT EXISTS (SELECT 1 FROM sketches WHERE title = 'Woman on a Swing' AND category = 'portrait');

INSERT INTO sketches (title, description, category, medium, tags, date, image_key, emoji, likes, size_class)
SELECT 'Woman with a Bun', 'A soft pencil portrait of a confident woman with her hair in a high bun and loose strands framing her face.', 'portrait', 'Pencil', 'Portrait,Pencil,Hairstyle,Realism', '2026-12-30', 'sketches/woman-bun-hairstyle-portrait.jpeg', '👩', 0, ''
WHERE NOT EXISTS (SELECT 1 FROM sketches WHERE title = 'Woman with a Bun' AND category = 'portrait');

INSERT INTO sketches (title, description, category, medium, tags, date, image_key, emoji, likes, size_class)
SELECT 'Red Bird in Watercolour', 'A bright red bird perched on a branch, painted in watercolour against a dreamy blue-green speckled background.', 'animals', 'Watercolour', 'Animals,Bird,Watercolour,Colourful', '2026-12-30', 'sketches/watercolour-red-bird.jpeg', '🐦', 0, ''
WHERE NOT EXISTS (SELECT 1 FROM sketches WHERE title = 'Red Bird in Watercolour' AND category = 'animals');

INSERT INTO sketches (title, description, category, medium, tags, date, image_key, emoji, likes, size_class)
SELECT 'Colourful Butterfly', 'A vivid watercolour butterfly with orange, yellow and pink wings, surrounded by soft peach washes and tiny paint splatters.', 'nature', 'Watercolour', 'Nature,Butterfly,Watercolour,Colourful', '2026-12-30', 'sketches/watercolour-butterfly.jpeg', '🦋', 0, ''
WHERE NOT EXISTS (SELECT 1 FROM sketches WHERE title = 'Colourful Butterfly' AND category = 'nature');

INSERT INTO sketches (title, description, category, medium, tags, date, image_key, emoji, likes, size_class)
SELECT 'Fruit Study', 'A coloured pencil study of an avocado half, a watermelon slice, a shiny red apple and a green pear — practising shading and realistic colour.', 'nature', 'Coloured Pencil', 'Nature,Fruit,Coloured Pencil,Study', '2026-12-30', 'sketches/fruit-study-coloured-pencil.jpeg', '🍉', 0, ''
WHERE NOT EXISTS (SELECT 1 FROM sketches WHERE title = 'Fruit Study' AND category = 'nature');

INSERT INTO sketches (title, description, category, medium, tags, date, image_key, emoji, likes, size_class)
SELECT 'Bearded Man Portrait', 'A pencil portrait of a smiling man with curly hair, a moustache and a beard, built up with detailed shading and textured curls.', 'portrait', 'Pencil', 'Portrait,Pencil,Bearded Man,Realism', '2026-12-30', 'sketches/bearded-man-pencil-portrait.jpeg', '🧔', 0, ''
WHERE NOT EXISTS (SELECT 1 FROM sketches WHERE title = 'Bearded Man Portrait' AND category = 'portrait');

INSERT INTO sketches (title, description, category, medium, tags, date, image_key, emoji, likes, size_class)
SELECT 'Stray Kids Fan Art', 'Two pencil portraits of Stray Kids members Felix and Hyunjin with the group''s logo — fan art for fellow STAYs!', 'portrait', 'Pencil', 'Portrait,Pencil,Fan Art,Stray Kids', '2026-12-30', 'sketches/stray-kids-fan-art.jpeg', '🎤', 0, ''
WHERE NOT EXISTS (SELECT 1 FROM sketches WHERE title = 'Stray Kids Fan Art' AND category = 'portrait');

INSERT INTO sketches (title, description, category, medium, tags, date, image_key, emoji, likes, size_class)
SELECT 'Smiling Woman in a Headscarf', 'A pencil portrait of a smiling woman wearing a headscarf and earrings with a bindi — full of warmth and expression.', 'portrait', 'Pencil', 'Portrait,Pencil,Smiling Woman,Traditional', '2026-12-30', 'sketches/smiling-woman-pencil-portrait.jpeg', '😊', 0, ''
WHERE NOT EXISTS (SELECT 1 FROM sketches WHERE title = 'Smiling Woman in a Headscarf' AND category = 'portrait');

INSERT INTO sketches (title, description, category, medium, tags, date, image_key, emoji, likes, size_class)
SELECT 'Indian Classical Dancer', 'A coloured pencil portrait of an Indian classical dancer in full costume and traditional jewellery, with a bright yellow halo behind her.', 'portrait', 'Coloured Pencil', 'Portrait,Coloured Pencil,Classical Dance,Indian Art', '2026-12-30', 'sketches/indian-classical-dancer-coloured-pencil.jpeg', '💃', 0, ''
WHERE NOT EXISTS (SELECT 1 FROM sketches WHERE title = 'Indian Classical Dancer' AND category = 'portrait');

INSERT INTO sketches (title, description, category, medium, tags, date, image_key, emoji, likes, size_class)
SELECT 'Multi-armed Deity', 'A pencil sketch of a multi-armed Hindu deity seated on a pedestal, holding traditional items and wearing an ornate crown and jewellery.', 'other', 'Pencil', 'Pencil,Deity,Indian Art,Mythology', '2026-12-30', 'sketches/multi-armed-deity-pencil-sketch.jpeg', '🪷', 0, ''
WHERE NOT EXISTS (SELECT 1 FROM sketches WHERE title = 'Multi-armed Deity' AND category = 'other');

INSERT INTO sketches (title, description, category, medium, tags, date, image_key, emoji, likes, size_class)
SELECT 'Blue-and-Yellow Macaw', 'A colourful pencil drawing of a blue-and-yellow macaw parrot perched on a branch, framed by bright green leaves.', 'animals', 'Coloured Pencil', 'Animals,Parrot,Coloured Pencil,Bird', '2026-12-30', 'sketches/blue-and-yellow-macaw-coloured-pencil.jpeg', '🦜', 0, ''
WHERE NOT EXISTS (SELECT 1 FROM sketches WHERE title = 'Blue-and-Yellow Macaw' AND category = 'animals');

INSERT INTO sketches (title, description, category, medium, tags, date, image_key, emoji, likes, size_class)
SELECT 'Kathakali Dancer', 'A vibrant coloured pencil drawing of a Kathakali dancer with the iconic green face, dramatic headgear and layered costume.', 'portrait', 'Coloured Pencil', 'Portrait,Coloured Pencil,Kathakali,Indian Art', '2026-12-30', 'sketches/kathakali-dancer-coloured-pencil.jpeg', '🎭', 0, ''
WHERE NOT EXISTS (SELECT 1 FROM sketches WHERE title = 'Kathakali Dancer' AND category = 'portrait');

INSERT INTO sketches (title, description, category, medium, tags, date, image_key, emoji, likes, size_class)
SELECT 'Face Close-Up Study', 'A close-up pencil and charcoal study focusing on expressive eyes, soft shading around the nose and detailed lips.', 'portrait', 'Pencil', 'Portrait,Pencil,Study,Realism', '2026-12-30', 'sketches/face-close-up-charcoal-sketch.jpeg', '👁️', 0, ''
WHERE NOT EXISTS (SELECT 1 FROM sketches WHERE title = 'Face Close-Up Study' AND category = 'portrait');

INSERT INTO sketches (title, description, category, medium, tags, date, image_key, emoji, likes, size_class)
SELECT 'Zhao Lusi Portrait', 'A light pencil portrait of Chinese actress Zhao Lusi, capturing her gentle expression and long wavy hair.', 'portrait', 'Pencil', 'Portrait,Pencil,Fan Art,Zhao Lusi', '2026-12-30', 'sketches/zhao-lusi-pencil-portrait.jpeg', '🎬', 0, ''
WHERE NOT EXISTS (SELECT 1 FROM sketches WHERE title = 'Zhao Lusi Portrait' AND category = 'portrait');

INSERT INTO sketches (title, description, category, medium, tags, date, image_key, emoji, likes, size_class)
SELECT 'Dancing Ganesha', 'A pencil sketch of Lord Ganesha dancing, with detailed jewellery, a lotus flower and the word Vinayagar below.', 'other', 'Pencil', 'Pencil,Ganesha,Indian Art,Mythology', '2026-12-30', 'sketches/dancing-ganesha-pencil-sketch.jpeg', '🐘', 0, ''
WHERE NOT EXISTS (SELECT 1 FROM sketches WHERE title = 'Dancing Ganesha' AND category = 'other');

INSERT INTO sketches (title, description, category, medium, tags, date, image_key, emoji, likes, size_class)
SELECT 'Two Puppies', 'A sweet pencil drawing of two fluffy puppies sitting together — one looking up at the other with big, curious eyes.', 'animals', 'Pencil', 'Animals,Puppies,Pencil,Dogs', '2026-12-30', 'sketches/two-puppies-pencil-sketch.jpeg', '🐶', 0, ''
WHERE NOT EXISTS (SELECT 1 FROM sketches WHERE title = 'Two Puppies' AND category = 'animals');

INSERT INTO sketches (title, description, category, medium, tags, date, image_key, emoji, likes, size_class)
SELECT 'Girl with Braids', 'A pencil portrait of a girl with long braided hair and a striped top, holding up her phone for a selfie.', 'portrait', 'Pencil', 'Portrait,Pencil,Braids,Selfie', '2026-12-30', 'sketches/girl-braids-selfie-sketch.jpeg', '📱', 0, ''
WHERE NOT EXISTS (SELECT 1 FROM sketches WHERE title = 'Girl with Braids' AND category = 'portrait');

INSERT INTO sketches (title, description, category, medium, tags, date, image_key, emoji, likes, size_class)
SELECT 'Woman in a Saree', 'A graceful pencil portrait of a woman with long wavy hair, a bindi and a simple saree — focused on soft shading and calm eyes.', 'portrait', 'Pencil', 'Portrait,Pencil,Saree,Indian Art', '2026-12-30', 'sketches/woman-saree-pencil-portrait.jpeg', '🌺', 0, ''
WHERE NOT EXISTS (SELECT 1 FROM sketches WHERE title = 'Woman in a Saree' AND category = 'portrait');

INSERT INTO sketches (title, description, category, medium, tags, date, image_key, emoji, likes, size_class)
SELECT 'Woman Looking Back', 'A pencil portrait of a woman with her hair tied in a low bun, glancing over her shoulder — a study in soft light and shadow.', 'portrait', 'Pencil', 'Portrait,Pencil,Hairstyle,Realism', '2026-12-30', 'sketches/woman-bun-over-shoulder-portrait.jpeg', '✨', 0, ''
WHERE NOT EXISTS (SELECT 1 FROM sketches WHERE title = 'Woman Looking Back' AND category = 'portrait');

