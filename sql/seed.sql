-- ════════════════════════════════════════════════════════════════
-- ALIEN DEV — Seed data (real content from the existing portfolio)
-- Run AFTER schema.sql. Idempotent: safe to run multiple times.
-- ════════════════════════════════════════════════════════════════

insert into public.site_settings (key, value) values
  ('site_name', 'ALIEN.DEV'),
  ('site_description', 'Hanson Nuertey (ALIEN.DEV) — AI Developer, Web Developer, Prompt Engineer & Designer in Accra, Ghana. I build AI websites and AI UGC ads that sell.'),
  ('hero_eyebrow', 'HI, I''M HANSON'),
  ('hero_title', 'FULL STACK DEVELOPER & CREATIVE BUILDER'),
  ('hero_subtitle', 'Web Development • AI Solutions • UI/UX • Prompt Engineering'),
  ('hero_description', 'I build modern websites, web applications, and AI-powered digital solutions. I combine development, design, and AI to turn ideas into functional, engaging digital products.'),
  ('contact_email', 'nuerteyhanson9@gmail.com'),
  ('location', 'Accra, Ghana'),
  ('availability', 'Open to remote'),
  ('github_url', 'https://github.com/nuerteyhanson9-sys'),
  ('linkedin_url', 'https://www.linkedin.com/in/hanson-nuertey-633b053b6'),
  ('x_url', ''),
  ('instagram_url', ''),
  ('whatsapp_url', 'https://wa.me/233509120845?text=Hi%20Hanson!%20I%27d%20like%20to%20work%20with%20you.')
on conflict (key) do nothing;

insert into public.profiles (id, name, title, bio, email, location, availability_status, github_url, linkedin_url, whatsapp_url) values
  (
    'a1f0a4f0-0000-4000-8000-000000000001',
    'Hanson Nuertey',
    'AI Developer, Web Developer, Prompt Engineer & Designer',
    'I''m Hanson Nuertey — a multidisciplinary builder and designer based in Accra, Ghana. Currently a BIT student, I combine AI development, prompt engineering, web builds and visual design to ship things that look great and actually sell.',
    'nuerteyhanson9@gmail.com',
    'Accra, Ghana',
    'Open to remote',
    'https://github.com/nuerteyhanson9-sys',
    'https://www.linkedin.com/in/hanson-nuertey-633b053b6',
    'https://wa.me/233509120845'
  )
on conflict (id) do nothing;

-- ─────────────────────────────────────────────────────────────
-- SERVICES (from the real portfolio positioning)
-- ─────────────────────────────────────────────────────────────
insert into public.services (title, description, icon, technologies, display_order, is_active) values
  (
    'Web Development',
    'Modern, responsive, conversion-focused websites built with React, Tailwind CSS and JavaScript. From landing pages to full multi-page sites that look great on every device.',
    'code',
    array['React', 'Tailwind CSS', 'JavaScript', 'HTML', 'CSS'],
    1, true
  ),
  (
    'AI Engineering',
    'AI websites that sell — AI chatbots, AI UGC ads and AI-driven product builds. I turn AI capabilities into things users actually interact with.',
    'sparkles',
    array['AI Script', 'AI Chatbot', 'UGC'],
    2, true
  ),
  (
    'Prompt Engineering',
    'Careful prompt design for Midjourney, ChatGPT and image tools — from a simple idea to a polished, usable brand asset. One prompt becomes real output.',
    'message-square',
    array['Midjourney', 'Prompt AI', 'ChatGPT'],
    3, true
  ),
  (
    'AI UGC Creation',
    'Short-form AI-assisted ads: script, product styling and editing tuned for social feeds. Built to stop the scroll and drive action.',
    'video',
    array['UGC', 'AI Script', 'Editing'],
    5, true
  ),
  (
    'Mobile App Development',
    'Clean, installable Android apps with thoughtful UI design — from concept to packaged APK.',
    'smartphone',
    array['Android', 'UI Design', 'APK'],
    6, true
  )
on conflict (id) do nothing;

-- ─────────────────────────────────────────────────────────────
-- SKILLS (categories + qualitative proficiency)
-- ─────────────────────────────────────────────────────────────
insert into public.skills (name, category, icon, proficiency, display_order, is_active) values
  ('HTML', 'Frontend', 'html', 'Advanced', 1, true),
  ('CSS', 'Frontend', 'css', 'Advanced', 2, true),
  ('JavaScript', 'Frontend', 'javascript', 'Advanced', 3, true),
  ('React', 'Frontend', 'react', 'Advanced', 4, true),
  ('Tailwind CSS', 'Frontend', 'tailwind', 'Advanced', 5, true),
  ('Responsive Design', 'Frontend', 'responsive', 'Advanced', 6, true),
  ('Python', 'Backend', 'python', 'Proficient', 7, true),
  ('Web Development', 'Full Stack', 'web', 'Advanced', 8, true),
  ('AI UGC Creation', 'AI', 'video', 'Advanced', 9, true),
  ('AI Script Writing', 'AI', 'script', 'Advanced', 10, true),
  ('Prompt Engineering', 'AI', 'message-square', 'Expert', 11, true),
  ('Midjourney', 'AI', 'image', 'Advanced', 12, true),
  ('Photoshop', 'Design', 'palette', 'Advanced', 13, true),
  ('Branding', 'Design', 'palette', 'Proficient', 14, true),
  ('UI Design', 'Design', 'pen-tool', 'Advanced', 15, true),
  ('Editing', 'Design', 'clapperboard', 'Advanced', 16, true),
  ('Upscale', 'Tools', 'image', 'Proficient', 17, true),
  ('Android App Dev', 'Mobile', 'smartphone', 'Intermediate', 18, true),
  ('APK Packaging', 'Mobile', 'package', 'Proficient', 19, true)
on conflict (id) do nothing;

-- ─────────────────────────────────────────────────────────────
-- PROJECTS (real projects from the existing portfolio)
-- ─────────────────────────────────────────────────────────────

insert into public.projects
  (id, title, slug, short_description, description, problem, solution, outcome,
   features, category, image_url, live_url, github_url, technologies, featured, display_order, is_active)
values
  (
    'b1000000-0000-4000-8000-000000000001',
    'BeKind Hotel & Suites',
    'bekind-hotel',
    'A modern booking-style site rebuilt responsive, fast and conversion-focused for a hotel.',
    'BeKind Hotel & Suites needed a modern booking-style website that turns mobile visitors into bookings.',
    'The hotel site was not converting mobile visitors into bookings — it needed to be fast, responsive and structured around a booking flow.',
    'Rebuilt the site responsive, fast and conversion-focused using React and Tailwind CSS, with an experience designed for the mobile-first hotel guest.',
    'A modern, fast, mobile-first hotel website designed to turn visitors into bookings.',
    array['Responsive booking-style layout', 'Mobile-first experience', 'Conversion-focused design', 'Rebuilt with React + Tailwind CSS'],
    'Web Development',
    'https://nuerteyhanson9-sys.github.io/alien-developer-portfolio/previews/bekind.jpg',
    'https://bekind-hotel-suites.vercel.app/',
    '',
    array['React', 'Tailwind CSS', 'Responsive'],
    true, 1, true
  ),
  (
    'b1000000-0000-4000-8000-000000000002',
    'AI UGC Ad — Vaseline',
    'ai-ugc-vaseline',
    'A 15-second AI-assisted short-form product ad built to stop the scroll and drive action.',
    'A 15-second short-form ad featuring a Vaseline product — AI-assisted script, product styling and editing tuned for social feeds.',
    'Creating UGC ads from scratch is slow and expensive. This piece needed to look native to the feed and push viewers to act quickly.',
    'Combined an AI-assisted script with product styling and careful editing into a punchy 15-second short-form ad.',
    'A social-ready UGC-style ad designed to stop the scroll in the first second and drive action.',
    array['15-second short-form ad', 'AI-assisted script', 'Product styling', 'Editing tuned for social feeds'],
    'AI / UGC',
    'https://nuerteyhanson9-sys.github.io/alien-developer-portfolio/assets/vaseline-ugc-poster-DSXX122P.jpg',
    'https://nuerteyhanson9-sys.github.io/alien-developer-portfolio/assets/vaseline-ugc-opt-J9Gi6fHp.mp4',
    '',
    array['UGC', 'AI Script', 'Editing'],
    true, 2, true
  ),
  (
    'b1000000-0000-4000-8000-000000000003',
    'Prompt to Design',
    'prompt-to-design',
    'One prompt becomes a brand asset — generated, refined and polished into usable design.',
    'A generative design experiment: starting from the prompt "futuristic Ghanaian astronaut, neon lights, cinematic, 4k" and turning it into a polished, usable design asset.',
    'Brands need original visual assets fast. Traditional illustration is slow and expensive; a single well-crafted prompt can produce something striking.',
    'Wrote a refined prompt, generated the image, then polished and upscaled it into a finished, usable brand asset.',
    'A generated preview showing how prompt engineering plus post-production creates original visuals.',
    array['Midjourney generation', 'Refined art direction', 'Photoshop polish', 'Upscale to usable resolution'],
    'Design',
    '',
    '',
    '',
    array['Midjourney', 'Photoshop', 'Upscale'],
    true, 3, true
  ),
  (
    'b1000000-0000-4000-8000-000000000004',
    'Chow Heaven',
    'chow-heaven',
    'Nigerian restaurant platform with online ordering, reservations, gallery and full menu.',
    'A modern restaurant platform for Chow Heaven — online ordering, table reservations, photo gallery, full menu with prices and an account system.',
    'The restaurant needed a full digital experience — browse the menu, order online, reserve a table and browse the gallery from one place.',
    'Built a complete restaurant platform with online ordering, reservations, gallery and comprehensive menu browsing, designed around the food.',
    'A complete restaurant platform that takes visitors from browsing the menu to ordering or reserving a table.',
    array['Online ordering', 'Table reservations', 'Gallery', 'Full menu with prices', 'Account system', 'Responsive design'],
    'Web Development',
    'https://nuerteyhanson9-sys.github.io/alien-developer-portfolio/previews/chow-heaven.jpg',
    'https://chowheaven.vercel.app/',
    '',
    array['Next.js', 'React', 'Tailwind CSS', 'JavaScript'],
    true, 4, true
  ),
  (
    'b1000000-0000-4000-8000-000000000005',
    'Wedding Invitation',
    'wedding-invitation',
    'A complete digital wedding invitation with story, gallery, schedule and RSVP.',
    'A complete digital wedding invitation — hero, story, gallery, schedule and RSVP — designed to feel personal and elegant.',
    'Print invitations are static and hard to share remotely. The couple wanted something elegant, personal and easy to send digitally.',
    'Designed and built a self-contained digital invitation with a hero, the couple''s story, a photo gallery, the event schedule and an RSVP flow.',
    'A polished, personal digital invitation that is easy to share and elegant on every device.',
    array['Hero section', 'Couple story', 'Photo gallery', 'Schedule', 'RSVP flow', 'Fully responsive'],
    'Web Development',
    'https://nuerteyhanson9-sys.github.io/alien-developer-portfolio/previews/wedding.jpg',
    'https://nuerteyhanson9-sys.github.io/wedding-invitation/',
    'https://github.com/nuerteyhanson9-sys/wedding-invitation',
    array['HTML', 'CSS', 'JavaScript', 'Responsive'],
    true, 5, true
  ),
  (
    'b1000000-0000-4000-8000-000000000006',
    'ShopWave — Mobile App',
    'shopwave',
    'A shopping app built and packaged as an installable Android APK with a clean UI.',
    'A shopping app built and packaged as an installable Android APK — clean UI, ready to install on any device.',
    'A fully self-contained shopping app needed to be deliverable as a direct, installable Android package.',
    'Designed a clean shopping UI and packaged the app as an APK that installs directly on any Android device.',
    'An installable Android shopping app with a clean, modern UI.',
    array['Clean UI design', 'Direct APK download', 'Installable on Android devices'],
    'Mobile App',
    'https://nuerteyhanson9-sys.github.io/alien-developer-portfolio/previews/shopwave.png',
    'https://nuerteyhanson9-sys.github.io/alien-developer-portfolio/assets/shopwave.apk',
    '',
    array['Android', 'APK', 'UI Design'],
    true, 6, true
  )
on conflict (id) do nothing;

-- ─────────────────────────────────────────────────────────────
-- PROJECT IMAGES (galleries)
-- ─────────────────────────────────────────────────────────────
insert into public.project_images (project_id, image_url, alt_text, display_order) values
  -- BeKind Hotel & Suites
  ('b1000000-0000-4000-8000-000000000001',
   'https://nuerteyhanson9-sys.github.io/alien-developer-portfolio/previews/bekind.jpg',
   'BeKind Hotel & Suites website preview', 1),
  -- AI UGC Vaseline
  ('b1000000-0000-4000-8000-000000000002',
   'https://nuerteyhanson9-sys.github.io/alien-developer-portfolio/assets/vaseline-ugc-poster-DSXX122P.jpg',
   'Vaseline AI UGC ad poster frame', 1),
  -- Wedding invitation
  ('b1000000-0000-4000-8000-000000000005',
   'https://nuerteyhanson9-sys.github.io/alien-developer-portfolio/previews/wedding.jpg',
   'Wedding invitation website preview', 1),
  -- Chow Heaven
  ('b1000000-0000-4000-8000-000000000004',
   'https://nuerteyhanson9-sys.github.io/alien-developer-portfolio/previews/chow-heaven.jpg',
   'Chow Heaven restaurant website preview', 1)
on conflict (id) do nothing;