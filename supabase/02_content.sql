-- Earth's Ants content, copied from src/data on 2026-12-26.
-- Run once in the Supabase SQL Editor, after 01_schema.sql. It stops if content is already there.

begin;

do $$
begin
  if exists (select 1 from public.events) or exists (select 1 from public.site_settings) then
    raise exception 'Content is already in the database. Nothing was changed.';
  end if;
end;
$$;

insert into public.site_settings (email, phone, location, greenfluence_url, facebook, instagram, linkedin, youtube) values
  ('contact@earthsants.org', '+8801887060447', 'Dhaka, Bangladesh', 'https://greenfluenceearthsants.com', 'https://www.facebook.com/earthsantsorgbd', 'https://www.instagram.com/earthsantsorg/', 'https://www.linkedin.com/company/earthsantsorgbd/', 'https://www.youtube.com/@earthsantsorgbd');

insert into public.impact_stats (value, suffix, label, sort_order) values
  (10, 'M+', 'Digital awareness reach', 1),
  (10000, '+', 'Youth engaged', 2),
  (100, '+', 'Institutions connected', 3),
  (16, '+', 'Countries connected', 4);

insert into public.hero_slides (image, mobile_image, alt, caption, url, object_position, sort_order) values
  ('/NewBanner.jpg', '/Greenfluence.png', 'GreenFluence 2026: Empowering Sustainable Brands Through Digital Innovation, with a QR code to the event site', 'GreenFluence 2026', 'https://greenfluenceearthsants.com', '50% 50%', 1),
  ('/pub_5.png', null, 'Banner: World Day to Combat Desertification & Drought', 'World Day to Combat Desertification & Drought', 'https://www.linkedin.com/pulse/world-day-combat-desertification-drought-earthsantsorgbd-ws1kc/?trackingId=DYnBni4cCfTal%2BhCJiWbvw%3D%3D', '50% 100%', 2),
  ('/pub_1.png', null, 'Banner: The Changing Rhythm of Rain: A Necessary Evil?', 'The Changing Rhythm of Rain: A Necessary Evil?', 'https://www.linkedin.com/pulse/changing-rhythm-rain-necessary-evil-earthsantsorgbd-gtyhc/?trackingId=9xM5YB9e5%2FIuQpfl6%2Bf9Rw%3D%3D', '50% 50%', 3),
  ('/pub_2.png', null, 'Banner: War can even change what was once called Home', 'War can even change what was once called Home', 'https://www.linkedin.com/pulse/war-can-even-change-what-once-called-home-earthsantsorgbd-wzwmc/?trackingId=NMHWfeY7T1DPVvq74nF9DQ%3D%3D', '50% 45%', 4);

insert into public.events (id, title, description, date_label, external_url, featured_order, sort_order) values
  (1, 'Earth’s Ants Community Meetup', 'Our meetup was more than just a reunion; it was a reminder that Earth''s Ants is built on passion, friendship, and a shared vision for a better tomorrow. Every smile, every idea, and every story shared strengthened the bond that unites us as one family dedicated to youth-led environmental action.', '2026', null, null, 1),
  (2, 'Turning Ideas into Impact: Earth''s Ants at Jahangirnagar University', 'Our team sat down with Founding Advisor Prof. Md. Jamal Uddin Runu (Dept. of Environmental Sciences, JU) to refine GreenFluence 2026—a national platform where students tackle real-world UN SDG challenges through 90-second video reels, connecting creative pitches with tangible corporate brand partnerships.', '2026', null, null, 2),
  (3, 'Strategic Climate Dialogue at Daffodil International University (DIU)', 'Earth’s Ants leadership joined faculty leaders Prof. & Head Dr. A. B. M. Kamal Pasha, Assoc. Prof. Dr. Mahfuza Parveen, Lecturer Anika Anwar, and the Green Earth Club DIU to map out an institutional framework for student-led environmental action, research collaborations, and grassroots campaigns.', 'July 21, 2026', null, 5, 3),
  (4, 'World Environment Day 2026 & National Tree Plantation Campaign', 'Following an official invitation from the Ministry of Environment, Forest and Climate Change (MoEFCC), Earth''s Ants attended the state inauguration of World Environment Day, the National Tree Fair, and the 250-million tree plantation campaign led by state policymakers and national conservation institutions.', 'June 2026', null, 2, 4),
  (5, 'Study Circle: Sustainable Transport & Solar Energy Policies', 'The Research & Publications Department at Earth''s Ants concluded its virtual Study Circle analyzing the economic viability, infrastructural demands, and long-term impacts of shifting toward solar energy and sustainable transport frameworks in Bangladesh, capped by an interactive policy quiz.', 'May 23, 2026', null, null, 5),
  (6, 'Ahl-e-Dastan Iftar 2026 & Underprivileged Food Distribution', 'Bringing the Earth''s Ants family together for community bonding during Ramadan, pairing our annual gathering with a dedicated food distribution initiative for street children and underprivileged families across Dhaka.', 'Ramadan 2026', null, 6, 6),
  (7, 'Landmark MoU with Cornell SEED for K-12 Climate Education', 'Signed a historic MoU with Students for Environmental Education & Discovery (SEED) led by scholars at Cornell University, marking the launch of Bangladesh’s first structured K–12 Climate Education Framework under an international academic partnership.', '2026', null, null, 7),
  (8, 'Shonar Tori: Sustainable Handloom Heritage by Earth''s Ants', 'Introducing our social enterprise, Shonar Tori (সোনার তরী)—a curated collection of handloom luxury crafted from natural materials, blending Bangladeshi heritage with ethical sustainable fashion powered by rural artisan women.', '2026', 'https://www.shonartori.store', null, 8),
  (9, 'BUP Environmental Fest & Career Carnival 2025', 'Serving as official Community & Outreach Partner at Bangladesh University of Professionals (BUP), co-organizing interactive sustainability workshops, project showcases, and a vibrant career carnival connecting students with environmental sector pathways.', 'November 30, 2025', null, 1, 9),
  (10, 'UNICEF Bangladesh Passport to Earning (P2E) Program', 'Facilitating free access to UNICEF Bangladesh''s Passport to Earning (P2E) courses, equipping thousands of youth nationwide with digital work-readiness skills, financial literacy, problem solving, and globally verified international certifications for sustainability-driven careers.', '2025-2026', null, null, 10),
  (11, 'UNESCO MGIEP Collaboration: Youth as Drivers of Peace', 'Partnering with UNESCO MGIEP on ''Youth as Drivers of Peace'' to explore emotional intelligence, social trust, empathy, and the transformative power of education in nurturing compassionate youth changemakers across South Asia.', '2025', null, null, 11),
  (12, 'Strategic Partnership with Shomvob under UNICEF P2E', 'Partnered with Shomvob under the UNICEF P2E initiative to connect purpose-driven youth with sustainability-driven careers, bridging technical capability with meaningful employment opportunities.', '2025', null, null, 12),
  (13, 'Bronze Sponsor at 3rd Ideal Business Festival', 'Joined as Bronze Sponsor of the 3rd Ideal Business Festival organized by Ideal Business & Career Club under #The_Comeback_Of_Possibilities, championing youth entrepreneurship, leadership, and eco-innovation.', '2025', null, null, 13),
  (14, 'Community & Outreach Partnership with Environmental Club of BUP', 'Official partnership announcement with the Environmental Club of BUP, uniting forces to amplify environmental awareness, support youth sustainability hackathons, and inspire grassroots climate innovation.', '2025', null, null, 14),
  (15, 'DIU Civil Fest 2025: NextGen Green City (1st Runner-Up)', 'NextGen Innovators, led by Earth''s Ants member Md. Mofasel, presented their futuristic sustainable urban project ''NextGen Green City (NGGC)'' featuring permeable concrete roads, plastic road recycling, solar-turbine hybrid streetlights, and container duplex housing.', '2025', null, null, 15),
  (16, 'Strategic Climate Meeting with Genesis Foundation', 'Convened at Genesis Foundation Head Office to explore bilateral climate resilience collaborations, youth mobilization pipelines, and joint grassroots community initiatives.', '2025', null, 4, 16),
  (17, 'Inter-Departmental Study Circle on Waste Management', 'Organized by Research & Publications Dept., this interactive session delved into the circular economy, responsible consumption, municipal waste challenges, and community-driven mitigation models.', 'September 3, 2025', null, null, 17),
  (18, 'FinTech Frontier: Bangladesh 2025 with BFIC & Mutual Trust Bank', 'In collaboration with BFIC, hosting Keynote Speaker Mr. Khalid Hossin (CDO, Mutual Trust Bank PLC) to explore digital banking transformation, cashless solutions, open banking, and sustainable financial technologies.', 'September 17, 2025', null, null, 18),
  (19, 'Official Draft Constitutional Assembly of Earth’s Ants', 'A historic 4-hour constitutional convention establishing Earth''s Ants governance framework, integrating international environmental law charters, UN SDG alignments, and strict transparency mechanisms.', 'September 13, 2025', null, null, 19),
  (20, 'FinTech Powerhouse: Digital Banking Transformation & Sustainability', 'Examining Bangladesh''s rapidly growing digital payments ecosystem, AI-powered customer onboarding, virtual finance infrastructure, and fintech partnerships driving financial inclusion.', '2025', null, null, 20),
  (21, 'High-Level Bangladesh Climate Roundtable on ICJ Advisory Opinion', 'Represented youth perspectives alongside MoEFCC Advisor Syeda Rizwana Hasan, BRAC, and international legal scholars examining the ICJ’s advisory opinion on state obligations regarding climate harm.', 'August 2, 2025', null, 3, 21),
  (22, 'Study Circle: Microplastics & The Future of Clean Water', 'An in-depth scientific study circle investigating the ecological sources, bioaccumulation risks, and aquatic toxicity of microplastics, outlining proactive local water conservation measures.', 'August 8, 2025', null, null, 22),
  (23, 'Advisory Board Welcomes Dr. Navin Yadav (Country Advisor - Nepal)', 'Welcomed Dr. Navin Yadav (MBBS, climate activist, former judge at Sustainovate 1.0) to the Advisory Board of Earth''s Ants to strengthen cross-border youth empowerment and public health climate advocacy.', '2025', null, null, 23),
  (24, 'Advisory Board Welcomes Sohag An Nafis (Legal & International Affairs)', 'Welcomed Sohag An Nafis (Country Director, Global Entrepreneurship Bootcamp) to the Advisory Board as Thematic Advisor for Legal & International Affairs, advancing institutional governance and youth leadership.', '2025', null, null, 24),
  (25, 'EcoPolicy 360°: Reclaiming Balance with Nature', 'International seminar bringing 500+ participants together with UNESCO Chair Prof. Dr. Mohammad Nurunnabi and tech leaders to advocate for human-centered, youth-inclusive, and ecologically intelligent governance.', 'July 28, 2025', null, null, 25),
  (26, 'Study Circle: Climate Cost of Everyday Comforts', 'Interactive dialogue across Asia and Africa analyzing carbon footprints and hidden emissions associated with non-essential household appliances like ACs, instant heaters, aerosol sprays, and IPS generators.', 'July 26, 2025', null, null, 26),
  (27, 'Sustainability Summit 2025 at Radisson Blu Dhaka', 'Participated in the flagship summit presented by AkijBashir Group and powered by SMC Enterprise Ltd, discussing ESG manufacturing case studies, net-zero corporate transitions, and youth leadership in sustainability.', 'July 12, 2025', null, null, 27),
  (28, 'Sustainability Summit 2025: CEO Scholarship & ESG Panel', 'Our Founder & CEO Md. Mirajul Islam was awarded a full scholarship to represent youth climate leadership at the Sustainability Summit 2025, engaging with corporate leaders on Orange Bonds and ESG integration.', 'July 12, 2025', null, null, 28),
  (29, 'Earth’s Ants Grand 2025 Orientation Program', 'Officially welcomed the newest cohort of environmental changemakers across Bangladesh with strategic leadership training, mission storytelling, and collaborative action workshops.', '2025', null, null, 29),
  (30, 'Scholastica SMSC’25: CODE RED Signature Seminar', 'Associate Partner at the Scholastica Science Carnival with 2,500+ attendees, hosting the keynote seminar ''CODE RED: Can STEM Save a World on the Edge?'' to inspire youth climate innovation.', '2025', null, null, 30),
  (31, 'Manifesto Talk: Youth, Environment & Climate', 'Represented by General Secretary Nuren Tasnim in high-level political dialogues holding political party leadership accountable for national afforestation commitments and climate policies.', '2025', null, null, 31),
  (32, 'Global Formicary Summit 2026', 'Join leading entomologists, ecological visionaries, and youth climate leaders to discuss the critical role of ant colonies in maintaining soil health and ecosystem equilibrium.', 'July 15, 2026', null, null, 32),
  (33, 'Sustain the Soil: Reforestation & Bioturbation', 'A hands-on regional workshop demonstrating how formicidae facilitate natural composting and aeration. Learn how to encourage local biodiverse habitats in urban environments.', 'August 22, 2026', null, null, 33);

insert into public.event_images (event_id, image, sort_order) values
  (1, '/event_img_1.jpg', 1),
  (2, '/event_img_2.jpg', 1),
  (3, '/event_img_3.jpg', 1),
  (4, '/event_img_4.jpg', 1),
  (4, '/event_img_5.jpg', 2),
  (4, '/event_img_6.jpg', 3),
  (4, '/event_img_7.jpg', 4),
  (5, '/event_img_8.jpg', 1),
  (5, '/event_img_9.jpg', 2),
  (5, '/event_img_10.jpg', 3),
  (5, '/event_img_11.jpg', 4),
  (6, '/event_img_12.jpg', 1),
  (7, '/event_img_13.jpg', 1),
  (8, '/event_img_14.jpg', 1),
  (9, '/event_img_15.jpg', 1),
  (9, '/event_img_16.jpg', 2),
  (9, '/event_img_17.jpg', 3),
  (9, '/event_img_18.jpg', 4),
  (9, '/event_img_19.jpg', 5),
  (9, '/event_img_20.jpg', 6),
  (9, '/event_img_21.jpg', 7),
  (9, '/event_img_22.jpg', 8),
  (9, '/event_img_23.jpg', 9),
  (9, '/event_img_24.jpg', 10),
  (9, '/event_img_25.jpg', 11),
  (9, '/event_img_26.jpg', 12),
  (10, '/event_img_27.jpg', 1),
  (11, '/event_img_28.jpg', 1),
  (12, '/event_img_29.jpg', 1),
  (13, '/event_img_30.jpg', 1),
  (14, '/event_img_31.jpg', 1),
  (15, '/event_img_32.jpg', 1),
  (16, '/event_img_33.jpg', 1),
  (17, '/event_img_34.jpg', 1),
  (17, '/event_img_35.jpg', 2),
  (17, '/event_img_36.jpg', 3),
  (18, '/event_img_37.jpg', 1),
  (19, '/event_img_38.jpg', 1),
  (20, '/event_img_39.jpg', 1),
  (21, '/event_img_40.jpg', 1),
  (21, '/event_img_41.jpg', 2),
  (21, '/event_img_42.jpg', 3),
  (21, '/event_img_43.jpg', 4),
  (21, '/event_img_44.jpg', 5),
  (21, '/event_img_45.jpg', 6),
  (22, '/event_img_46.jpg', 1),
  (22, '/event_img_47.jpg', 2),
  (22, '/event_img_48.jpg', 3),
  (23, '/event_img_49.jpg', 1),
  (24, '/event_img_50.jpg', 1),
  (25, '/event_img_51.jpg', 1),
  (25, '/event_img_52.jpg', 2),
  (25, '/event_img_53.jpg', 3),
  (25, '/event_img_54.jpg', 4),
  (26, '/event_img_55.jpg', 1),
  (26, '/event_img_56.jpg', 2),
  (26, '/event_img_57.jpg', 3),
  (26, '/event_img_58.jpg', 4),
  (27, '/event_img_59.jpg', 1),
  (28, '/event_img_60.jpg', 1),
  (28, '/event_img_61.jpg', 2),
  (28, '/event_img_62.jpg', 3),
  (28, '/event_img_63.jpg', 4),
  (28, '/event_img_64.jpg', 5),
  (28, '/event_img_65.jpg', 6),
  (28, '/event_img_66.jpg', 7),
  (28, '/event_img_67.jpg', 8),
  (29, '/event_img_68.jpg', 1),
  (29, '/event_img_69.jpg', 2),
  (29, '/event_img_70.jpg', 3),
  (29, '/event_img_71.jpg', 4),
  (30, '/event_img_72.jpg', 1),
  (31, '/event_img_73.jpg', 1),
  (32, '/event-1.jpg', 1),
  (33, '/event-2.jpg', 1);

insert into public.publications (title, description, image, url, sort_order) values
  ('The Changing Rhythm of Rain: A Necessary Evil?', '', '/pub_1.png', 'https://www.linkedin.com/pulse/changing-rhythm-rain-necessary-evil-earthsantsorgbd-gtyhc/?trackingId=9xM5YB9e5%2FIuQpfl6%2Bf9Rw%3D%3D', 1),
  ('War can even change what was once called Home', '', '/pub_2.png', 'https://www.linkedin.com/pulse/war-can-even-change-what-once-called-home-earthsantsorgbd-wzwmc/?trackingId=NMHWfeY7T1DPVvq74nF9DQ%3D%3D', 2),
  ('International Plastic Bag Free Day: Why the Fight Against Plastic Bags Still Matters', '', '/pub_3.png', 'https://www.linkedin.com/pulse/international-plastic-bag-free-day-why-fight-against-bags-ova2c/?trackingId=MH4soY0lSNXFC5WV2BTbwg%3D%3D', 3),
  ('The map is blurring; we''re drawing around our coastlines with rising water, not ink', '', '/pub_4.png', 'https://www.linkedin.com/pulse/map-blurring-were-drawing-around-our-coastlines-rising-zmhxc/?trackingId=bKBseQfZQ3UEitfifml%2B3w%3D%3D', 4),
  ('World Day to Combat Desertification & Drought', 'Every single minute, the world is losing 23 hectares of arable land to drought and desertification; that’s 23 football fields of fertile soil turned to dust whilst reading this line!', '/pub_5.png', 'https://www.linkedin.com/pulse/world-day-combat-desertification-drought-earthsantsorgbd-ws1kc/?trackingId=DYnBni4cCfTal%2BhCJiWbvw%3D%3D', 5),
  ('Earth''s Heart: The Crisis Beneath the Calmness', 'Featuring different types of attributes - But whom or what do these attributes denote - to one or multiple individuals and things!', '/pub_6.png', 'https://www.linkedin.com/feed/update/urn:li:activity:7469778191558262786', 6),
  ('El Niño events', 'What if the next global disaster is not a war but a change in the ocean? What if an increase in sea temperature causes droughts, floods, food shortages, wildfires and unbearable heat everywhere?', '/pub_7.png', 'https://www.linkedin.com/feed/update/urn:li:activity:7464684847979008000', 7),
  ('The gradual erasure of the Sada Ritu: Bangladesh’s Climate Emergency and the Loss of a Cultural Rhythm', 'Summer did not wait for its turn this year. It arrived early, unannounced and unapologetic, stretching its heat across the land before spring could even leave a trace.', '/pub_8.png', 'https://www.linkedin.com/feed/update/urn:li:activity:7462853108772020224', 8),
  ('We didn’t lose the stars - we just made the sky too bright to see them', 'Step outside tonight. Look up. That quiet emptiness you see isn’t natural. For most of human history, the night sky was alive – filled with stars, stories, and a sense of wonder.', '/pub_9.png', 'https://www.linkedin.com/feed/update/urn:li:activity:7456326638386057216', 9);

insert into public.awards (title, description, date_label, image, is_lead, sort_order) values
  ('Green Apple Environment Award 2025', 'Earth’s Ants made history as the first Bangladeshi organization to win the prestigious Green Apple Environment Award 2025, presented at the House of Lords, Palace of Westminster, London.', 'London, UK • 2025', '/global_award_1.png', true, 1),
  ('Global Robotics & Innovation Competition (GRIC) 2026', 'Md. Mofasel & His Team NexGen Innovator''s project, "Clean Energy and Smart Fuel Station," presented a visionary approach to shaping the future of sustainable energy infrastructure which secured him a Gold Medal.', 'May 2026', '/achieve_1.png', false, 2),
  ('Global Robotics & Innovation Championship 2026 Bangladesh National Round', 'Heartiest congratulations to our IT & Graphics Department''s Junior Executive, Avijit Saha, for winning a Gold Medal at the Global Robotics & Innovation Championship 2026 Bangladesh National Round.', '2026', '/achieve_2.png', false, 3),
  ('BUP Environmental Fest & Career Carnival 2025', 'Earth''s Ants Organization successfully participated as the Community & Outreach Partner in the BUP Environmental Fest & Career Carnival 2025, held on 30 November at Bangladesh University of Professionals.', 'November 2025', '/achieve_3.png', false, 4),
  ('Delegate to Harvard’s HPAIR 2026 Conference', 'Fatema Akter Munni from the Department of Research & Publications has been selected as a delegate for the Harvard Project for Asian and International Relations (HPAIR) 2026 Conference.', 'February 2026', '/achieve_4.png', false, 5),
  ('International Science and Innovation Fair (ISIF) Global Round 2025', 'Md. Mofasel Hossain will represent the nation at the ISIF Global Round 2025 in Bali, Indonesia, after his team earned international recognition with their project "NextGen Green City".', '2025', '/achieve_5.png', false, 6),
  ('Campus Director of the Hult Prize at ULAB', 'Congratulations to our dedicated member, Salman Al Farsy, on his prestigious appointment as the Campus Director of the Hult Prize at ULAB for 2025–26.', '2025-26', '/achieve_6.png', false, 7),
  ('DIU Civil Fest 2025', 'NextGen Innovators achieved the 1st Runner-Up in the Project Showcasing category of the DIU Civil Fest 2025 with their futuristic project "NextGen Green City (NGGC)".', '2025', '/achieve_7.png', false, 8),
  ('skin''O Business Intelligence Case Competition 2025', 'Earth’s Ants honors our CEO, Md. Mirajul Islam, for securing the title of 1st Runner-Up at the prestigious skin''O presents Business Intelligence Case Competition 2025.', '2025', '/achieve_8.png', false, 9),
  ('TechnoBiz segment at Techathon 2.0', 'Adian Mahmud Shukhon emerged as the Champion in the TechnoBiz segment at Techathon 2.0, hosted by IUT Robotics Society.', '2025', '/achieve_9.png', false, 10),
  ('ICCR Scholarship', 'Pritom Nondi has been awarded the prestigious ICCR Scholarship to pursue his higher studies at Gujarat University, India.', '2025', '/achieve_10.png', false, 11);

insert into public.team_members (section, name, job_title, bio, image, linkedin, instagram, email, sort_order) values
  ('advisory', 'Prof. Dr. Md. Zillur Rahman', 'Founding Advisor', 'PhD in Geotechnical Earthquake Engineering (UBC, Canada). MSc in Geological Engineering (UT, Netherlands). BSc & MSc in Geology (DU). Engineering Geologist and Professor, Department of Disaster Science and Climate Resilience, University of Dhaka. Former Dean, Faculty of Earth and Environmental Sciences, University of Dhaka.', '/Zillur.jpg', 'https://www.linkedin.com/in/md-zillur-rahman-81872440/', null, null, 1),
  ('advisory', 'Prof. Mohammed Jamal Uddin', 'Founding Advisor', 'Professor, Department of Environmental Sciences. Director, Students Counselling and Guidance Centre, Jahangirnagar University.', '/jamal.jpeg', null, null, 'jamaluddinrunu@juniv.edu', 2),
  ('advisory', 'Sohag An Nafis', 'Thematic Advisor, Legal & International Affairs', 'Country Director (Bangladesh), Global Entrepreneurship Bootcamp; Trainer- English Speaking, NDF BD (National Debate Federation Bangladesh); Founder Chairman, Saidpur Debate Federation', '/Sohag.png', null, null, 'snafis238@gmail.com', 3),
  ('advisory', 'Dr. Navin Yadav', 'Country Advisor, Nepal', 'Medical Officer, Civil Service Hospital, Nepal; Founder President, Nepalese Medical Students Association, Bangladesh; Charter President, Kathmandu Ramechhap Leo Club; Former Intern Doctor, Popular Medical College & Hospital, Bangladesh', '/Nav.jpg', null, 'https://www.instagram.com/naya_navin', null, 4),
  ('executive', 'Md. Mirajul Islam', 'Chief Executive Officer (CEO)', '', '/miraj.jpg', 'https://www.linkedin.com/in/mirajulislam003/', null, 'mirajul.communications@gmail.com', 1),
  ('executive', 'Rafi Ahamed Fida', 'Chief Technology Officer (CTO)', '', '/Rafi.jpg', 'https://www.linkedin.com/in/rafiahamed001/', null, 'fidaahamed15@gmail.com', 2),
  ('executive', 'Nuren Tasnim', 'Chief Operating Officer (COO)', '', '/Nur.jpg', 'https://www.linkedin.com/in/nuren-tasnim/', null, 'tasnim.zeezpay@gmail.com', 3),
  ('executive', 'Noshin Tanzim Authoi', 'Chief Marketing Officer (CMO)', '', '/authoi.jpg', 'https://www.linkedin.com/in/noshin-tanzim-authoi/', null, 'mpr.earthsants@gmail.com', 4),
  ('executive', 'Akib Ahmed Talukder', 'Chief Research Officer (CRO)', '', '/akib.jpg', 'https://www.linkedin.com/in/akib-ahmed-talukder-649674312/', null, 'dept.respub.earthsants@gmail.com', 5),
  ('executive', 'Md Shahnoor Mridul', 'Chief Convening Officer (CCO)', '', '/mridul.jpg', 'https://www.linkedin.com/in/md-shahnoor-mridul-09m/', null, 'eo.earthsants@gmail.com', 6),
  ('executive', 'Ratul Ghosh', 'Chief Publications Officer (CPO)', '', '/ratul.jpg', 'https://www.linkedin.com/in/ratul-ghosh-7bb172377/', null, 'dept.respub.earthsants@gmail.com', 7),
  ('executive', 'Nowshin Sharmily', 'Chief Legal Officer (CLO)', '', '/nowshin.jpg', 'https://www.linkedin.com/in/nowshin-sarmily-9679b627b/', null, 'nsharmily65@gmail.com', 8),
  ('departments', 'IT & Graphics (ITG)', 'Technology & Creative Design', 'Handles the organization’s digital infrastructure, technology solutions, visual identity, and creative design. ITG ensures effective use of technology while creating engaging graphics and digital content.', '/9.png', null, null, null, 1),
  ('departments', 'Marketing & Public Relations (MPR)', 'Marketing & Public Relations', 'Builds the organization’s public presence through strategic marketing, communication, branding, and media engagement. MPR connects the organization with communities, partners, and the wider audience.', '/11.png', null, null, null, 2),
  ('departments', 'Event & Operation (EO)', 'Events & Operations Management', 'Plans, coordinates, and executes events while managing day-to-day operational activities. EO ensures smooth collaboration, efficient execution, and successful delivery of organizational programs.', '/13.png', null, null, null, 3),
  ('departments', 'Research & Publication (RP)', 'Research & Publication Management', 'Conducts research, develops insightful content, and manages publications to support knowledge sharing and organizational growth. RP focuses on collecting reliable information, producing quality publications, and communicating ideas effectively through research-based content.', '/15.png', null, null, null, 4);

insert into public.testimonials (quote, author, author_title, image, sort_order) values
  ('As a geologist, I believe Earth''s Ants is paving the way for a greener future by engaging communities in environmental conservation. Their initiatives inspire real change and safeguard our planet for generations to come.', 'Md. Jamal Uddin', 'Professor and Chairman, Department of Environmental Sciences; Students Counselling & Guidance Center, Jahangirnagar University', '/jamal.jpeg', 1),
  ('Earth''s Ants stands out for its commitment to raising environmental awareness. Their work is crucial in addressing pressing climate challenges and fostering a sustainable world for our future.', 'Md. Zillur Rahman', 'Professor, Department of Disaster Science and Climate Resilience; Former Dean, Faculty of Earth & Environmental Sciences, University of Dhaka', '/Zillur.jpg', 2),
  ('Earth''s Ants stands out for its commitment to raising environmental awareness. Their work is crucial in addressing pressing climate challenges and fostering a sustainable world for our future.', 'Dr. Navin Yadav', 'Founder President, Nepalese Medical Students Association, Bangladesh; Charter President, Kathmandu Ramechhap Leo Club; Former Intern Doctor, Popular Medical College & Hospital', '/Nav.jpg', 3),
  ('Earth''s Ants is dedicated to fostering environmental awareness and sustainable practices through impactful initiatives. Their work empowers communities to take meaningful action toward a greener, more resilient planet.', 'Sohag An Nafis', 'Country Director (Bangladesh), Global Entrepreneurship Bootcamp; Trainer, English Speaking, National Debate Federation Bangladesh; Founder Chairman, Saidpur Debate Federation', '/Sohag.png', 4);

insert into public.partners (name, image, sort_order) values
  ('', '/sponsor-logo-1.jpg', 1),
  ('', '/sponsor-logo-2.jpg', 2),
  ('', '/sponsor-logo-3.jpg', 3),
  ('', '/sponsor-logo-4.jpg', 4),
  ('', '/sponsor-logo-5.jpg', 5),
  ('', '/sponsor-logo-6.jpg', 6),
  ('', '/sponsor-logo-7.jpg', 7),
  ('', '/sponsor-logo-8.jpg', 8),
  ('', '/sponsor-logo-9.jpg', 9),
  ('', '/sponsor-logo-10.jpg', 10),
  ('', '/sponsor-logo-11.jpg', 11),
  ('', '/sponsor-logo-12.jpg', 12),
  ('', '/sponsor-logo-13.jpg', 13),
  ('', '/sponsor-logo-14.jpg', 14),
  ('', '/sponsor-logo-15.jpg', 15),
  ('', '/sponsor-logo-16.jpg', 16),
  ('', '/sponsor-logo-17.jpg', 17),
  ('', '/sponsor-logo-18.jpg', 18),
  ('', '/sponsor-logo-19.jpg', 19),
  ('', '/sponsor-logo-20.jpg', 20),
  ('', '/sponsor-logo-21.jpg', 21),
  ('', '/sponsor-logo-22.jpg', 22),
  ('', '/sponsor-logo-23.jpg', 23),
  ('', '/sponsor-logo-24.jpg', 24),
  ('', '/sponsor-logo-25.jpg', 25);

-- Events were added with fixed ids, so move the counter past them
select setval(pg_get_serial_sequence('public.events', 'id'), (select max(id) from public.events));

commit;
