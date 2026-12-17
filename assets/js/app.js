(function(){
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r=document) => r.querySelector(s), $$ = (s, r=document) => [...r.querySelectorAll(s)];
  const IMG_ALIAS = {"cta_afrex": "afx_open", "art_ia_3": "afx_lounge", "art_fm_2": "afx_audit", "art_ia_2": "dg_bar"}; for (const k in IMG_ALIAS) if (IMG[IMG_ALIAS[k]]) IMG[k] = IMG[IMG_ALIAS[k]];
  const imgSrc = k => IMG[k] || (/^(https?:\/\/|\/|assets\/)/.test(k || '') ? k : '');
  const setImgs = r => $$('[data-img]', r).forEach(i => { const u = imgSrc(i.dataset.img); if (u) i.src = u; });
  setImgs(document);

  /* ---------- DATA ---------- */
  const P_ = (id, name, sector, loc, year, duration, service, hero, gallery, extra) => Object.assign({ id, name, sector, loc, year, duration, service, client: name, tag: service, hero, gallery }, extra || {});
  const PROJECTS = [
    P_('afreximbank','Afreximbank','Workplace','Abuja, Nigeria','2022 – 2025','','Interior design','afx_atrium',['afx_open','afx_lounge','afx_audit','res_onomo3'],
      { tag:'Trade Centre, Bold Legacy', text:['One of our landmark projects, the Afreximbank headquarters reflects a progressive Africa: rooted in culture, driven by purpose and designed for global impact. Geometry, pattern and African artistry give the spaces a language that is bold yet refined.','Working as both corporate office and hospitality venue, formal workspaces sit alongside warm areas for guests, partners and dignitaries. Green for growth, gold for prestige and deep earthy tones run throughout, and clear wayfinding helps visitors and staff move easily through a complex building.'] }),
    P_('diageo','Diageo Spirit Office','Workplace','Lagos, Nigeria','2024 – 2025','10 months','Fit-out','dg_bar',['dg_open','dg_board','dg_a','dg_b'],
      { client:'Diageo', tag:'Refined Heritage', text:['Inspired by Diageo’s legacy, the design merges tradition with innovation, using natural textures, bold colour and meaningful materials that reflect culture and craftsmanship. Each space tells part of a brand story about heritage meeting function.','Rich tones, rattan, timber and locally inspired patterns echo that heritage, while high-performance materials keep the space durable and sustainable. The concept is bold, progressive and connected, bringing the people who use it together.'] }),
    P_('sterling','Sterling Bank','Workplace','Lagos, Nigeria','2023','','Design and build','sterl1',['sterl2']),
    P_('tradegrid','TradeGrid','Workplace','Lagos, Nigeria','','','Interior Design Consultancy','tg_cover',[], { client:'TradeGrid', tag:'Transforming the Workplace', youtube:'78Ss5dL46Ec', text:["TradeGrid was conceived as a workplace that transforms an existing structure into a contemporary environment designed for productivity, collaboration, and growth. Rather than simply reconfiguring space, the design reimagines how people experience the workplace; creating an intuitive journey that supports both individual focus and collective innovation.", "Guided by James Cubitt Interiors’ ethos of improving wellbeing through interior design, every intervention was intentional. Thoughtful space planning, natural light, refined materiality, and flexible work settings come together to create an environment that is efficient, adaptable, and human-centred. From arrival to collaboration spaces, every element was designed to enhance the daily experience of its users.", "The result is a modern workplace that reflects TradeGrid’s forward-looking vision; an environment where purposeful design strengthens culture, enables performance, and supports the evolving needs of a growing business."] }),
    P_('project-oasis','Project Oasis','Workplace','Lagos, Nigeria','2023 – ongoing','','Design and build','stan_roof',['stan_caf','stan_conf']),
    P_('mtn-ci','MTN Côte d’Ivoire','Workplace','Côte d’Ivoire','2023 – ongoing','','Interior Design Consultancy','r_cafe',['mtnci2','mtnci3'], { client:'MTN' }),
    P_('aeb','Africa Energy Bank','Workplace','','','','','aeb_lounge',['aeb_a','aeb_b','art_ia_hero','aeb_c'], { tag:'Workplace interior' }),
    P_('project-gold','Project Gold','Workplace','Lagos, Nigeria','2022 – 2023','','Fit-out','gold3',['gold1','gold2']),
    P_('sony-music','Sony Music','Workplace','Lagos, Nigeria','2022 – 2023','','Interior design','sony1',['sony2','sony3']),
    P_('paramount','Paramount','Workplace','Lagos, Nigeria','2022 – 2023','6 months','Fit-out','para3',['para1','para2']),
    P_('afd','AFD','Workplace','Lagos, Nigeria','2022 – 2023','','Interior design','afd_a',['afd2','afd_b']),
    P_('promasidor','Promasidor','Workplace','Lagos, Nigeria','2022','6 months','Design consultancy and sourcing','promo1',['promo2','promo3']),
    P_('nmrc','NMRC','Workplace','Lagos, Nigeria','2021 – 2022','9 months','Design and build','nmrc1',['nmrc2']),
    P_('iff','IFF','Workplace','Wings Tower, Lagos','2020','6 months','Interior design, sourcing and procurement','iff',['iff3','iff4','iff2'],
      { video:'IFFV', tag:'Serene Functionality', text:['The IFF office follows minimalist principles: clean lines, open space and a restrained palette, lifted by the brand’s signature colour to create a calm, cohesive environment.','A green wall brings nature indoors, improving air quality and supporting health and productivity. The result reflects the brand while promoting wellness and hospitality-level comfort at work.'] }),
    P_('clickatell','Clickatell','Workplace','Wings Tower, Lagos','2020','6 months','Fit-out','click1',['click2']),
    P_('nlng','NLNG Campus','Workplace','Port Harcourt, Nigeria','2019 – 2020','12 months','Space optimisation, design and build','nlng1',['nlng2','nlng3'], { client:'NLNG' }),
    P_('guinness','Guinness HQ','Workplace','Lagos, Nigeria','2019 – 2023','','Interior design, sourcing and procurement','gn_hq',['gn_booth','gn_herring','gn_meet','gn_a'], { client:'Guinness' }),
    P_('access-bank','Diamond Bank / Access Bank HQ','Workplace','Lagos, Nigeria','2019','6 months','Interior design, sourcing and procurement','acc_a',['access3','acc_b','acc_c'], { client:'Access Bank' }),
    P_('reckitt','Reckitt Benckiser','Workplace','Heritage Place, Lagos','2019','8 months','Interior design and sourcing','reck1',['reck2','reck3']),
    P_('continental-re','Continental Reinsurance','Workplace','Lagos, Nigeria','2018 – 2021','20 months','Design consultancy','conre_a',['conre_b','conre_c','conre_d']),
    P_('ifc','IFC','Workplace','Alliance Place, Lagos','2017 – 2018','10 months','Fit-out','ifc1',['ifc2','ifc3']),
    P_('airtel','Airtel Store','Retail','Lagos, Nigeria','2016','6 months','Design and build','airtel_a',['airtel_b','airtel_c','airtel_d'], { client:'Airtel' }),
    P_('ericsson-ghana','Ericsson Ghana','Workplace','Accra, Ghana','','','Interior design','eri_1',['eri_2'], { client:'Ericsson' }),
    P_('mtn-accra','MTN Accra HQ','Workplace','Accra, Ghana','2014 – 2016','24 months','Interior design, sourcing and procurement','mtna1',['mtna2','mtna3'], { client:'MTN' }),
    P_('mtn-graphic','MTN Graphic Road','Workplace','Accra, Ghana','2014 – 2016','24 months','Interior design, sourcing and procurement','mtng1',['mtng2','mtng3'], { client:'MTN' }),
    P_('house-of-light','House of Light','Residential','Lagos, Nigeria','','','Design fit-out','res_hol4',['svc_residential','res_hol2','res_hol3'],
      { client:'Private', tag:'Refined Heritage', text:['House of Light explores the relationship between natural light, warmth and contemporary living. Thoughtfully designed spaces, subtle material contrasts and a calm, welcoming atmosphere create a home that feels both refined and deeply personal.','The residence celebrates light as more than a visual element, allowing it to shape the mood, character and experience of everyday living. A balance of comfort, elegance and functionality brings together a home that feels timeless yet distinctly modern.','The result is a residence where light becomes part of the architecture, creating moments of warmth, connection and quiet beauty throughout the home.'] }),
    P_('probyn-haven','Probyn Haven','Residential','Lagos, Nigeria','','','Design fit-out','res_probyn1',['res_probyn2'],
      { client:'Private', tag:'Refined Heritage', text:['Inspired by the richness of African craftsmanship, Probyn Haven reinterprets heritage through a contemporary lens. Natural materials, bespoke detailing and carefully curated finishes come together to create interiors that feel both timeless and distinctly modern.','Warm timber, textured stone, handcrafted accents and layered lighting define spaces that are elegant yet inviting. Every design decision celebrates authenticity, transforming everyday living into an experience of comfort, sophistication and enduring character. The result is a residence where heritage is not preserved in the past, but thoughtfully reimagined for contemporary living.'] }),
    P_('party-house','Party House','Residential','Lagos, Nigeria','','','Interior design consultancy','res_party1',['res_party2'],
      { client:'Private residence', tag:'Timeless Haven', text:['Conceived as a home for effortless entertaining, Party House balances openness, sophistication and everyday comfort. Generous living spaces flow seamlessly into one another, creating an environment that is equally suited to intimate gatherings and grand celebrations.','A restrained palette of natural stone, warm timber and refined textures is elevated by bespoke joinery and carefully layered lighting, giving each space a sense of depth and quiet luxury. Every detail is intentionally curated to foster connection, comfort and lasting elegance. The result is a residence where hospitality meets timeless design: crafted to create memorable experiences while remaining a sanctuary for everyday living.'] }),
    P_('ruxton','Ruxton','Residential','Lagos, Nigeria','2025 – ongoing','','Interior design consultancy','res_ruxton1',['res_ruxton2'],
      { client:'Private residence', tag:'Elevated Serenity', text:['Step into a space where simplicity is elevated through richness, warmth and thoughtful restraint. The design begins with a soft, neutral foundation, gradually introducing warm timber, expressive stone, organic greenery and sculptural forms to create a sense of depth and quiet sophistication.','As the experience unfolds from the living room through the ante-room and into the master bedroom, each space reveals another layer of the same design story. Natural textures soften the clean geometry, while carefully curated furniture, lighting and finishes bring moments of character without disrupting the calm. The result is an interior that feels effortlessly luxurious, deeply comfortable and naturally connected.'] }),
    P_('dhr-apartment','DHR Apartment','Residential','Lagos, Nigeria','','','Interior design consultancy','res_dhr1',['res_dhr2'],
      { client:'Private residence', tag:'Contemporary Living', text:['Designed as a refined urban residence, the DHR Apartment balances contemporary aesthetics with everyday functionality. Every space is carefully curated to create a seamless flow between living, dining and private areas, delivering a home that feels both sophisticated and inviting. A restrained material palette, warm finishes and carefully layered lighting establish a calm, timeless atmosphere.','Thoughtful space planning maximises comfort and flexibility, while bespoke detailing introduces moments of character throughout the home. The result is a residence that goes beyond appearance; one that supports modern living through intentional design, comfort and enduring elegance.'] }),
    P_('nicon-town','Nicon Town','Residential','Lagos, Nigeria','','','Interior design consultancy','res_nicon1',['res_nicon2'],
      { client:'Private residence', tag:'Rooted Serenity', text:['Designed as a sanctuary from the pace of city life, Nicon Town embraces a quiet elegance where architecture and interiors come together to create a home of lasting comfort. Every space is carefully composed to balance openness with intimacy, encouraging effortless living and meaningful connection.','A palette of natural stone, warm timber and refined finishes is complemented by abundant daylight, creating interiors that feel calm, timeless and welcoming. Clean lines, generous volumes and thoughtful detailing define a residence where luxury is expressed through simplicity, craftsmanship and enduring quality. The result is a contemporary home that nurtures well-being while reflecting the character and lifestyle of its occupants.'] }),
    P_('yad-residence','Yad Residence','Residential','Lagos, Nigeria','2025 – present','','Interior design consultancy','res_yad1',['res_yad2','res_yad3'],
      { client:'NN Residences Ltd', tag:'Timeless Haven', text:['The interior is envisioned as a sophisticated retreat, where timeless detailing meets the ease of contemporary living. A warm, neutral foundation is elevated with rich marble, soft upholstery, reflective finishes and subtle gold accents, creating depth without overwhelming the space. The goal: a journey of balanced harmony through every space.','Carefully balanced textures, warm lighting and refined statement pieces bring softness, character and subtle glamour, creating an atmosphere that feels polished yet inviting. Every element works together to create a luxurious yet comfortable experience, guiding you through each space in a journey of refined continuity.'] }),
    P_('onomo-hotel','Onomo Hotel','Hospitality','Lagos, Nigeria','2021 – 2025','','Interior design consultancy','res_onomo1',['res_onomo2','onomo_a','onomo_b'], { client:'Afreximbank', tag:'Hotel interiors' }),
    P_('takum','Hotel Takum','Hospitality','Lagos, Nigeria','2025 – present','','Design consultancy','takum',['takum2','takum3','takumbed'],
      { tag:'Rooted Serenity', text:['Hotel Takum is a serviced apartment hotel that invites guests into a curated experience of calm. The design draws on the ease of the Mediterranean while celebrating local culture, with soft textures, earthy tones and locally inspired details.','Wellness sits at the centre: the material palette and the rhythm of the spaces encourage rest without giving up function. From sunlit lounges to quiet suites, it is a retreat in the heart of the city.'] }),
    P_('gabfol','Gabfol Airport Lounge','Hospitality','Lagos, Nigeria','2025 – present','','Design consultancy','gabfol',['gabbar','gabcafe'],
      { client:'Gabfol', tag:'Calm Sophistication', text:['Designed for the modern business traveller, the Gabfol lounge offers understated luxury through earthy tones, neutral palettes and refined materials, calm yet elevated.','Greenery and open, breathable layouts enhance the experience without compromising durability, and every detail was chosen for comfort and easy navigation.'] }),
    P_('metclub','Metropolitan Club','Hospitality','Lagos, Nigeria','2025 – present','','Design consultancy','metclub',['metlounge','banquet'],
      { client:'Metclub', tag:'Polished Simplicity', text:['The Metropolitan Club reflects quiet sophistication rooted in tradition. A calm palette of whites, greys and warm lighting creates a backdrop for comfort and conversation, with furniture chosen for both elegance and use.','Art and sculptural pieces tell stories of culture and taste, while greenery brings freshness that balances formality with life, an atmosphere where heritage meets hospitality.'] }),
    P_('parkinn','Park Inn','Residential','Lagos, Nigeria','2025 – present','','Design consultancy','parkinn',['parkroom','parkroom2'],
      { client:'Skyline', tag:'Prestige Journey', text:['For Park Inn, the room concept celebrates modern comfort and simple, purposeful travel, drawing on the brand’s values of accessible quality and vibrant hospitality.','Soft charcoals, serene whites and accents of teal and ochre bring each room to life. Natural light, fluid lines and smart detailing make the guest journey from check-in to wind-down feel fresh and personal.'] }),
  ];
  const SERVICES = [
    { name:'Design', img:'svc_design', text:'Interior architecture and design taken from first research through to a fully developed design.', items:['Research','Programming and conceptualisation','Design development'] },
    { name:'Workplace strategy', img:'svc_workplace', text:'We assess how your space is used today and plan how it should work for your organisation tomorrow.', items:['Space assessment','Space programming','Space standard advisory'] },
    { name:'Residential design', img:'svc_residential', text:'Homes designed around the way you live, from layout and finishes to furniture, art and lighting, delivered with the same care as our commercial work.', items:['Space planning','Finishes and joinery','Furniture, art and styling'] },
    { name:'Wellness assessment and correction', img:'dg_bar', text:'We assess current and future interiors against best practice and industry metrics for wellness and sustainability, identify where they fall short, and recommend the right corrections.', items:[] },
    { name:'Experiential projects', img:'sterl1', text:'Spaces that carry your brand, helping visitors and staff understand where they are and who you are.', items:['Brand strategy','Wayfinding and signage','Brand identity guidelines'] },
    { name:'Design intelligence', img:'r_office', text:'See and walk through your space before it is built, so decisions are made with confidence.', items:['3D visualisation','Virtual reality'] },
    { name:'Project monitoring and reporting', img:'stan2', text:'We track progress on site and report back to you, so you always know where your project stands.', items:[] },
    { name:'FF&E', img:'gn_hq', text:'Furniture, fixtures and equipment specified, sourced and installed so the finished space matches the design.', items:['Sourcing','Procurement','Installation'] },
    { name:'Lighting design', img:'afx_cafe', text:'Lighting planned as part of the interior, for atmosphere, comfort and the way each space is used.', items:[] },
  ];
  const ARTICLES = [
    { id:'outlook-2026', series:'Outlook', edition:'Outlook 2026', topic:'Strategy', cats:['blog','research'],
      title:'Outlook 2026: Wellness-led Commercial Interiors, Built for Performance',
      standfirst:'In 2026, companies will stop treating space as a cost line and start treating it as a performance lever. Our Managing Director on what’s changing, and how we’re responding.',
      author:{ name:'Jacqueline Aki', role:'Managing Director, James Cubitt Interiors', img:'ja_portrait', bio:[] },
      hero:'dg_bar', heroAlt:'Workplace bar and lounge designed by James Cubitt Interiors',
      body:[
        ['callout','Designing thoughtful partnerships','It’s a privilege to keep building with you. In 2026, our focus is steady: design that performs, and delivery that holds. We support decision-makers with clarity from day one: tight briefs, realistic programmes, transparent assumptions, and specifications that balance performance with cost.<br><br>Our job is to reduce avoidable risk: fewer redesign cycles, fewer surprises on site, fewer grey areas that become variations. We do that through procurement-ready documentation, coordinated consultant inputs, disciplined change control, and value engineering that protects the original intent without inflating budgets.<br><br>This Outlook reflects what we’re seeing in the market (rising expectations, tighter governance, and the need for faster, more accountable delivery) and how we’re responding with stronger systems and a dependable partner ecosystem. We look forward to building with you.<br><br><strong>Mrs. Jacqueline Aki</strong>, Managing Director'],
        ['h3','Executive perspective'],
        ['p','In 2026, companies will stop treating space as a cost line and start treating it as a performance lever. Talent, health, productivity and retention are now board-level risks, and the built environment is part of the solution.'],
        ['p','At James Cubitt Interiors, our work sits at the intersection of well-being, commercial performance and execution discipline. We design environments that support how people actually work, heal, move, buy and stay, then we deliver them with clarity.'],
        ['p','We are focused on continental expansion across key commercial sectors, including workplace, hospitality, retail, transport, healthcare and mixed-use developments. Our approach combines data-driven decision support, strategic sourcing across Africa, Asia and Europe, and a strong emphasis on circularity and material intelligence to deliver efficient, ESG-aligned commercial spaces.'],
        ['img','ol_fmcg','Workplace for an FMCG client, Lagos, Nigeria.'],
        ['p','<strong>2025: what we strengthened</strong>'],
        ['ul',['Delivery across complex commercial projects, with stronger execution controls.','Deeper workplace wellness thinking, centred on human experience.','Expanded collaboration with local and international partners.','More structured documentation and decision trails, with less improvisation.','Better client alignment rhythms: fewer surprises, faster decisions.']],
        ['h3','What’s changing in 2026: six forces shaping commercial interiors'],
        ['ul',['<strong>Workplace expectations are rising.</strong> Hybrid is normal. Experience is now part of retention.','<strong>Wellness is measurable.</strong> Clients want proof: comfort, acoustics, engagement and spatial performance.','<strong>Capital is cautious.</strong> More scrutiny, faster questions, clearer ROI requirements.','<strong>Delivery risk is real.</strong> Cost swings, lead times, import friction and quality variance.','<strong>Technology is becoming practical.</strong> Tools that support decisions, not innovation theatre.','<strong>Circularity is becoming a procurement strategy.</strong> ESG, waste reduction, durability and end-of-life decisions are moving from optional to expected.']],
        ['pull','What this means for clients: you need faster clarity before you spend. You need design options linked to outcomes, not opinions. You need procurement that respects your constraints: budget, timeline, compliance, durability, and the sustainability expectations your stakeholders now demand.'],
        ['img','afx_open','Workplace for a financial institution, Nigeria.'],
        ['h3','Our 2026 strategic priorities: scale, intelligence, delivery'],
        ['p','<strong>1. Continental expansion (commercial-first).</strong> We are expanding our footprint across Africa, taking on more work in workplace, hospitality, retail, transport, healthcare and mixed-use commercial. Our promise is consistent delivery standards, local intelligence and partner-enabled scale, without compromising the human experience that makes spaces perform.'],
        ['p','<strong>2. Data-driven decisions (Insight Platform).</strong> We are building a decision-support platform to help leadership teams make clearer, faster workplace and commercial space decisions based on what is shifting globally and what it means locally. This supports sharper briefs, fewer redesign loops, faster stakeholder alignment, and options tested against performance outcomes.'],
        ['p','<strong>3. Tailor-made sourcing and procurement.</strong> We are strengthening our procurement offer through partners across Africa, Asia, Europe and the Americas, curating solutions that match each client’s constraints while protecting design intent and delivery certainty:'],
        ['ul',['Budget ceilings and cost certainty','Delivery timelines and lead times','Durability and maintenance realities','Brand standards and design intent','Local content requirements','Compliance, warranties and after-sales support','Site conditions and installer capability']],
        ['p','<strong>4. Circularity and material intelligence (embedded across all priorities).</strong> We are expanding our circular economy capability to help clients reduce waste and improve long-term value without disrupting delivery. With our global partners, we are deepening material research so recommendations are guided by performance, availability, durability and end-of-life reality, not trend cycles:'],
        ['ul',['<strong>ESG goals:</strong> material and procurement decisions aligned to reporting needs.','<strong>Accessibility and inclusion goals:</strong> safe, durable, maintainable choices that support equitable use.','<strong>Operational efficiency:</strong> reduced replacement cycles and lower maintenance burden.','<strong>Waste reduction:</strong> practical pathways that cut fit-out waste and improve lifecycle value.']],
        ['img','ol_telco','Ongoing: telco headquarters, Côte d’Ivoire.'],
        ['h3','How we deliver: process, precision, outcomes'],
        ['p','<strong>Our execution model</strong>'],
        ['ul',['<strong>Diagnose:</strong> brief clarity, stakeholder alignment, risks and constraints.','<strong>Design:</strong> concept to technical, with performance and experience aligned.','<strong>Plan:</strong> programme, cost logic, procurement strategy and circularity checkpoints.','<strong>Deliver:</strong> site coordination, quality control and reporting cadence.','<strong>Embed:</strong> snag closure, handover, and post-occupancy learnings (where agreed).']],
        ['p','<strong>What we’re known for</strong>'],
        ['ul',['Wellness-led thinking that works in real African operating conditions.','High-detail documentation and disciplined coordination.','A strong partner ecosystem of specialists, suppliers and allied consultants.','Commercial interiors experience across multiple sectors.']],
        ['img','ol_expo','Product innovation: design and innovation exhibition.'],
        ['h3','Closing perspective'],
        ['p','2026 will reward teams that combine clarity, execution and intelligence. That is the lane we are building in, across design, data, delivery and circularity.'],
        ['p','If you are planning a workplace refresh, a new site, a hospitality rollout, a retail concept or a transport hub experience, we can help you move from ambition to buildable reality: quickly, clearly and with controlled risk.'],
        ['h3','Three ways to start with us'],
        ['offers',[['Workplace Insight Sprint','Timeline: 2–3 weeks',['Decision-ready brief','Clear workplace scenarios','Concise leadership summary for alignment']],['Procurement Concierge','',['Curated sourcing options','Alignment to budget, timeline, durability and warranties','Streamlined coordination across trusted partners']],['Circularity Entry-Point Audit','Timeline: 10 working days',['Practical circularity opportunities for your project','Actionable recommendations','Specification guidance supporting ESG, accessibility and waste reduction']]]],
      ],
      cta:'Planning a workplace refresh, a new site or a hospitality rollout? Let’s move from ambition to buildable reality.' },
    { id:'designing-for-the-modern-professional', series:'Incubitt', edition:'Research · April 2025', topic:'Workplace wellness', cats:['research'],
      title:'Designing for the Modern Professional: How Workplace Wellness Is Evolving',
      standfirst:'We surveyed 400 office-based professionals. The message was clear: the modern office must become a destination, a place people choose, not endure.',
      author:{ name:'Jacqueline Aki & Fikayo Moronkola', role:'James Cubitt Interiors', img:'ja_portrait', bio:[] },
      authors:[
        { name:'Jacqueline Aki', role:'Managing Partner, James Cubitt Interiors', img:'ja_portrait', bio:['Jacqueline has shaped high-performance commercial environments across West Africa for over 20 years. Her work emphasises wellness, performance and the psychology of space.'] },
        { name:'Fikayo Moronkola', role:'Design Researcher, James Cubitt Interiors', img:'art_fm_author', bio:['A design researcher with over three years of experience in research and post-pandemic work culture. Her insights into behavioural trends contribute to the data-driven direction of James Cubitt Interiors’ design solutions.'] },
      ],
      hero:'gn_meet', heroAlt:'Head office meeting room, designed by James Cubitt Interiors',
      body:[
        ['p','The modern office must move beyond four walls. It should become a destination: a place people choose, not endure.'],
        ['p','Across Nigeria and beyond, work culture is once again shifting. While remote work became the norm post-pandemic, there is now a quiet but steady movement back to the office. However, this isn’t a return to what was. It is a reset.'],
        ['p','At James Cubitt Interiors, we recently surveyed 400 office-based professionals across industries. The message was clear: today’s offices often feel rigid and uninspired, like being squeezed back into a shoebox after years of working with freedom and flexibility at home.'],
        ['pull','Spaces designed purely for efficiency now leave employees craving autonomy, comfort and energy. The question isn’t just how to bring people back, but how to make offices worth returning to.'],
        ['p','We believe design can bridge that gap, turning workplaces into spaces people want to return to, not just have to. This paper identifies four actionable priorities, based on data and design experience, to help companies rethink their offices as well-being-driven environments that attract, inspire and retain top talent.'],
        ['stats',[['80%+','rated clean, consistent airflow as a top priority'],['50%+','crave flexibility in how and where they work'],['60%','connected energy efficiency to workplace wellness'],['~50%','ranked tech-enabled environments in their top three needs']]],
        ['h3','1. Prioritise air quality'],
        ['p','<strong>What the data shows:</strong> over 80% of respondents rated clean, consistent airflow as a top priority.'],
        ['p','<strong>Why it matters:</strong> poor air quality undermines focus, comfort and health. Inadequate ventilation leads to fatigue and irritability, lowering team performance.'],
        ['p','<strong>Practical action:</strong> audit your HVAC systems. Integrate smart filtration and climate control tailored to user density and work patterns. When air feels fresh, energy and engagement rise.'],
        ['img','gn_open','Head Office Building.'],
        ['h3','2. Create flexible, adaptive spaces'],
        ['p','<strong>What the data shows:</strong> more than 50% of professionals crave flexibility in how and where they work.'],
        ['p','<strong>Why it matters:</strong> modern professionals seek choice, with zones for quiet work, collaboration and mental breaks. Fixed layouts no longer support modern workflows.'],
        ['p','<strong>Practical action:</strong> use modular furniture, movable partitions and multifunctional rooms. Think in layers, allowing one space to transform based on time of day or user need.'],
        ['h3','3. Embrace energy efficiency'],
        ['p','<strong>What the data shows:</strong> 60% of respondents connected energy efficiency to workplace wellness.'],
        ['p','<strong>Why it matters:</strong> post-pandemic, many professionals have become energy-aware. Having paid their own utility bills, they now expect offices to be smarter and more sustainable.'],
        ['p','<strong>Practical action:</strong> don’t stop at solar panels and certifications. Use motion-sensor lighting, zone-specific AC and smart automation tailored to human behaviour. The key is not just technology, but thoughtful application.'],
        ['h3','4. Use technology to respond'],
        ['p','<strong>What the data shows:</strong> almost 50% ranked tech-enabled environments among their top three needs.'],
        ['p','<strong>Why it matters:</strong> technology should not overwhelm. It should serve. Occupancy sensors, adaptive lighting and responsive controls elevate both comfort and productivity.'],
        ['p','<strong>Practical action:</strong> begin with environmental controls: air, light, noise. Let tech amplify experience, not replace human connection.'],
        ['h3','Composite case study: designing a destination office'],
        ['p','When a global company in Lagos consolidated from two floors to one, they didn’t downsize experience; they amplified it. Working with James Cubitt Interiors, the transformation began with listening: staff surveys, one-on-one interviews and real-time observation.'],
        ['ul',['Zoned areas for collaboration, concentration and decompression.','Acoustic pods for focus work.','Hybrid-ready meeting rooms.','Zoned climate control and intelligent air purification.','Responsive lighting with motion sensors tailored by zone.']],
        ['callout','Impact','Reduced operating costs. Improved employee satisfaction. An elevated sense of ownership and well-being.'],
        ['img','r_cafe','MTN Côte d’Ivoire HQ.'],
        ['h3','Conclusion: the office isn’t dead, it’s evolving'],
        ['p','Employees no longer want a place to sit. They want a place to thrive. The workplace must become a space of purpose, energy and care.'],
        ['close','For leaders, this is a business opportunity. Those who invest in wellness-centred design will gain more than retention: they will unlock resilience.'],
      ],
      cta:'Planning a return-to-office refresh? Let’s design a workplace your people choose.' },
    { id:'beyond-aesthetics-kay-sargent', series:'Incubitt', edition:'IWD 2026', topic:'Leadership', cats:['blog'],
      title:'Beyond Aesthetics: Kay Sargent on Women’s Careers and Neuroinclusive Design',
      standfirst:'At a James Cubitt Interiors mentorship session, Kay Sargent shared reflections from more than four decades of practice, leadership, research and advocacy.',
      author:{ name:'Tolulope Daramola', role:'James Cubitt Interiors', img:'logo', bio:[] },
      hero:'ks_hero', heroAlt:'Kay Sargent in conversation during a James Cubitt Interiors mentorship session',
      ctaText:'Inspired by this conversation? Apply for our free IWD 2026 mentorship programme for women in interior design and architecture.', ctaHref:'mailto:info@jamescubittinteriors.com?subject=IWD%202026%20Mentorship%20application', ctaLabel:'Apply for mentorship ↗',
      body:[
        ['callout','IWD 2026: Giving back through mentorship','Everyone deserves access to guidance, but finding the right mentor, someone who supports you through your early mistakes and growth, isn’t always easy. At James Cubitt Interiors, we’re committed to changing that. We’re offering a <strong>free 3-week mentorship</strong> to <strong>3 women in interior design and architecture</strong> who are ready to grow, learn and be guided by experienced professionals. If you’re a student or early-career professional looking for direction and real industry insight, this is for you. Our senior female leaders are ready to mentor. We’re ready to invest in you.'],
        ['p','At a recent mentorship session hosted by James Cubitt Interiors, Kay Sargent shared reflections shaped by more than four decades of practice, leadership, research and advocacy.'],
        ['p','What emerged was not a soft conversation about inspiration or personal success. It was a clear and pointed reminder that design is about influence. It shapes careers, affects culture, and determines how people actually feel in the spaces we create.'],
        ['p','Across the session, two themes stood out with particular force. The first focused on women’s careers, visibility and leadership. The second turned to neurodiversity and the broader responsibility of design to support human well-being. Together, they formed a larger argument, one that pushed the conversation beyond aesthetics and toward impact.'],
        ['img','ks_kay','Kay Sargent in conversation during a James Cubitt Interiors mentorship session.'],
        ['h3','Women, career and visibility: careers are not built on silence'],
        ['p','One of the most grounded and memorable parts of the session was Sargent’s honesty about career and family. She spoke candidly about raising five children while building a demanding professional life, and she did not try to present that experience as seamless or perfectly balanced. Some seasons required family to take priority. Others required more from her career.'],
        ['p','That truth matters. Too often, women are still handed a polished but incomplete model of success, one that leaves little room for trade-offs, strain, or the reality that priorities shift over time.'],
        ['p','Sargent also pointed to something many professionals continue to underestimate: the value of contributing beyond the boundaries of a formal role. Volunteering, serving on boards and taking part in industry activity were not side interests for her. They were central to the way she built relationships, expanded influence, and created a career with greater meaning and reach.'],
        ['img','ks_crowd','Leadership, advocacy and visibility remain central to women’s advancement in design.'],
        ['p','She was equally direct about self-advocacy. Many women, she noted, struggle to speak openly about their accomplishments because visibility can feel too close to self-promotion. Her message was simple and necessary: do not assume people know what you do. Learn to name your value. Learn to speak clearly about your contribution. And where possible, build relationships with champions who can advocate for you as well.'],
        ['quote','Do not assume people know what you do. Learn to name your value.','Kay Sargent'],
        ['p','That is not vanity. It is professional survival. Visibility, in this sense, is not performance for its own sake. It is part of influence, advancement and long-term professional sustainability.'],
        ['pull','Why it matters for IWD: professional progress is not only about talent, but about visibility, support, opportunity, and the confidence to speak with clarity about one’s value.'],
        ['h3','Distinct value and the future of design'],
        ['p','Sargent was just as clear on what creates momentum in a career. Doing your job well, she argued, is not the differentiator. It is the baseline. Real influence begins when you bring something distinct, whether that means opening new conversations, earning trust, creating fresh value, or contributing in ways others are not. That shift from competence to distinct value is where many careers begin to separate. Some stall there. Others move forward.'],
        ['img','afx_audit','Financial institution, 2025. The future of design will favour judgment, trust and human intelligence as much as technical skill.'],
        ['p','Her comments on the future of design sharpened the discussion further. In a profession increasingly shaped by AI and fast-moving tools, she argued that the most valuable human capabilities will not be routine production tasks. They will be communication, emotional intelligence, judgment, orchestration, and the ability to ask better questions.'],
        ['p','Her framing was not defensive. It was demanding. Designers who want to remain relevant will need to think at a higher level and become more intentional about the human capabilities that technology cannot meaningfully replace. Technical skill will still matter, but it will not be enough on its own. The strongest practitioners will be those who can interpret complexity, build trust, and respond to human needs with clarity and precision.'],
        ['h3','Neurodiversity and human experience: designing for more than the eye'],
        ['p','That emphasis on the human dimension carried directly into the session’s second major theme: neurodiversity. Here, Sargent’s perspective was especially compelling because it was grounded not only in experience, but in years of research.'],
        ['p','She challenged the idea that neurodiversity is a niche issue relevant only to a small minority. Not everyone is neurodivergent, but everyone is affected by the sensory environment. Light, sound, density, movement, stimulation and control all shape how people function in a space, whether or not they have the language to explain what they are experiencing.'],
        ['img','dg_bar','FMCG, 2025. Neuroinclusive design considers how light, sound, density and control affect human experience.'],
        ['p','When asked about the challenge of introducing neurodiversity into mainstream design conversations, Sargent identified lack of awareness as the first barrier. Once the subject is properly explained, people’s understanding can shift very quickly. The gap is not always resistance. Often, people simply cannot value what they have never been taught to notice.'],
        ['p','She also made an important point about how discomfort becomes normalised. Many people have spent so long adapting to harsh lighting, excess noise, overstimulation and constant low-level sensory stress that they accept those conditions as inevitable. But the cost remains. These environments still affect patience, concentration, comfort, well-being and performance, even when the effects go unnamed.'],
        ['h3','JCI and well-being'],
        ['p','Sargent’s design principle was simple and strong: one size does not fit all. The goal is not to impose one universal condition on every user, but to build choice, variation and control into environments. Some people need calm. Others need stimulation. Some prefer enclosure. Others function better with openness. Better design does not flatten those differences. It plans for them.'],
        ['pull','Every space creates an effect. The real question is whether that effect is positive, whether the space is a “+1” in the lives of the people who enter it.'],
        ['p','For James Cubitt Interiors, the value of this session lies in more than documentation. It opens a broader conversation around evidence-led design, career visibility for women, and the need to keep advancing neuroinclusion within our own context.'],
        ['img','ks_wide','A James Cubitt Interiors mentorship session.'],
        ['h3','Why this conversation matters to JCI'],
        ['p','James Cubitt Interiors is committed to creating thoughtful, human-centred spaces that support well-being in practical, emotional and measurable ways. In the context of International Women’s Day, Kay Sargent’s reflections on women’s leadership, visibility and self-advocacy speak directly to the importance of equity, recognition and influence within the profession. Her insights on neuroinclusive design also align closely with JCI’s wider mission: to create environments that are not only beautiful but also beneficial.'],
        ['close','Design must go beyond aesthetics. It must help people thrive.'],
      ] },
    { id:'interior-architecture-is-a-business-decision', cats:['research'], series:'Incubitt', edition:'Thought Leadership', topic:'Workplace',
      title:'Interior Architecture Is a Business Decision',
      standfirst:'Who’s paying the price when buildings are designed without people in mind?',
      author:{ name:'Amaka Osadebay', role:'Team Lead / Design, James Cubitt Interiors', img:'art_ia_author', bio:[] },
      hero:'art_ia_hero', heroAlt:'Office interior designed by James Cubitt Interiors',
      body:[
        ['h3','The Problem No One Wants to Name'],
        ['p','Walk into the average corporate office in any cosmopolitan city and count the windows. Chances are there are few or they’re sealed. The lighting is fluorescent. The air is recycled. Every surface is the same shade of grey or beige. There’s barely anything natural in sight.'],
        ['img','art_ia_1','The average corporate office: sealed windows, fluorescent lighting, recycled air and grey surfaces everywhere.'],
        ['p','Then ask yourself: would anyone do their best thinking in that room?'],
        ['p','I’ve spent years walking into spaces like this, and I’m convinced of something most clients still find uncomfortable to hear: most buildings today are designed for function and aesthetics, not for the people who use them. That gap is costing us lower productivity and higher stress, in environments that quietly work against human wellbeing every day.'],
        ['p','The question is no longer whether interior architecture affects wellbeing. The evidence on that is settled.'],
        ['p','The question I keep coming back to is: <strong>who is paying the price when it doesn’t?</strong>'],
        ['callout','The cost is distributed','<strong>Developers</strong> lose rental yield and tenant retention. <strong>Organisations</strong> lose productivity and talent. <strong>Employees</strong> and clients end up in spaces that quietly undermine the very outcomes they paid to achieve.'],
        ['p','This is a business problem. It is an occupational health problem. And it is the opportunity that intentional interior architecture is uniquely positioned to solve.'],
        ['h3','What Space Actually Does to People'],
        ['p','Interior architecture has always shaped human behaviour through light, colour, greenery, acoustics and spatial perception. The variables are well documented. We just rarely act on them.'],
        ['img','art_ia_2','Well-designed workspaces integrate natural elements, living plants and abundant daylight to support human wellbeing.'],
        ['stats',[['15%','Increase in wellbeing with natural elements in workspaces'],['6%','Rise in productivity from green building integration']]],
        ['h3','Light: The Most Powerful Variable'],
        ['p','Light is the most powerful of them. Natural daylight regulates the body’s circadian rhythm, suppresses cortisol and lifts serotonin: the neurological baseline for alertness and mood.'],
        ['p','A Future Workplace study of more than 1,600 North American employees linked access to natural light to substantial gains in self-reported productivity and wellbeing.'],
        ['p','The Human Spaces Report on Green Buildings found a 15% increase in wellbeing and a 6% rise in productivity when natural elements are integrated into workspaces.'],
        ['quote','If your workplace has little to no access to natural light, you are taxing your team’s cognitive output every single day.',''],
        ['p','Higher absenteeism, lower engagement, faster burnout: these often begin with poor interior architecture long before they show up in HR reports.'],
        ['h3','Colour as Function, Not Decoration'],
        ['p','Colour is equally deliberate when used well. Warm, energetic tones in collaborative zones stimulate creativity and alertness. Cooler, softer palettes in rest areas reduce cortisol and invite reflection.'],
        ['img','art_ia_3','Intentional colour zoning: warm collaborative areas, cool focus zones.'],
        ['callout','The real problem','Most commercial spaces apply colour randomly, because they treat it as decoration rather than function.'],
        ['h3','Spatial Proportion: The Quiet Variable'],
        ['p','Spatial proportion is the quietest variable, but in my view the most underestimated. Ceiling height alone changes how people think.'],
        ['p','Research in environmental psychology shows that:'],
        ['ul',['High-ceilinged rooms promote abstract, expansive thinking, useful for strategy and creative work.','Lower ceilings encourage focused, detail-oriented tasks.','Overcrowded layouts without clear circulation increase interpersonal friction and cognitive load.','Poor acoustics in open offices destroy concentration and increase error rates.','Spaces without biophilic elements (plants, natural materials, views of greenery) show measurably higher stress markers in occupants.']],
        ['callout','The hidden cost','None of these show up as a line item on a project budget. All of them show up, eventually, in performance, retention and culture.'],
        ['h3','What Intentional Design Actually Looks Like'],
        ['p','Wellbeing-led design isn’t a style. It is a decision-making framework, applied from the first sketch to the last specification. It is always site-specific, user-specific and culturally grounded.'],
        ['img','art_ia_4','Victoria Island creative agency after redesign: strategic glazing, living plant wall, and clearly zoned focus and collaborative areas.'],
        ['callout','Case study: Victoria Island creative agency','A mid-sized creative agency was losing staff and battling chronic afternoon slumps. Their office had sealed windows, fluorescent lighting, no greenery, and an open plan with no acoustic zoning.<br><br><strong>James Cubitt Interiors</strong> redesigned with strategic glazing for natural light, a layered planting system along one full wall, and clear separation between focus zones and collaborative areas using colour and partitioning.<br><br><strong>Result:</strong> within two months, management reported fewer sick days and a noticeable lift in morale. The redesign cost a fraction of the annual cost of replacing a single experienced hire.'],
        ['pull','Wellbeing design isn’t a luxury line item. It is one of the cheapest retention strategies you will ever buy.'],
        ['h3','The Architect’s Responsibility'],
        ['p','Designing for wellbeing requires interior architects to ask one question at every stage of a project:'],
        ['quote','How does this make the user feel, and what does that feeling create for them?',''],
        ['p','It is the most rigorous question a designer can ask, because it demands <strong>evidence, empathy and accountability</strong> in equal measure. It forces us to design aesthetically, psychologically and economically: for the body and for the bottom line.'],
        ['h3','The Shift Is Already Underway'],
        ['p','As awareness around mental health, productivity and human performance grows, interior architecture is shifting from a service industry to a strategic one. The architects who understand this shift early will define what spaces look like for the next generation.'],
        ['ul',['<strong>Developers</strong> are commissioning post-occupancy studies to validate design decisions with hard data.','<strong>HR leaders</strong> are pulling architects into conversations that used to belong to facilities managers.','<strong>Founders</strong> are asking the right question: not “how does this look?” but “how will this make our people perform?”']],
        ['callout','The most important decision','If you’re planning a new space, a refit or a relocation, the most important decision isn’t your budget or your square footage. It’s whether wellbeing sits in the brief from day one, or gets retrofitted in at the end.<br><br>We’ve seen the difference. The first version pays for itself. The second one rarely does.'],
        ['h3','Three ways to start with us'],
        ['offers',[['Workplace Insight Sprint','Timeline: 2–3 weeks',['Decision-ready brief','Clear workplace scenarios','Concise leadership summary for alignment']],['Procurement Concierge','',['Curated sourcing options','Alignment to budget, timeline, durability and warranties','Streamlined coordination across trusted partners']],['Circularity Entry-Point Audit','Timeline: 10 working days',['Practical circularity opportunities for your project','Actionable recommendations','Specification guidance supporting ESG, accessibility and waste reduction']]]],
      ],
      cta:'If you’re rethinking a space, we’d be glad to talk through what intentional design could look like for your team.' },

    { id:'leadership-under-pressure', series:'Incubitt', edition:'Thought Leadership', topic:'Leadership',
      title:"Leadership Under Pressure: Lessons from Architecture, Business and Superbike Riding",
      standfirst:"What a fit-out on a fixed deadline, a tough Monday meeting and a superbike on Third Mainland Bridge teach about leading when the plan breaks.",
      author:{"name": "Femi Sotubo", "role": "Manager, Projects and Business Development, James Cubitt Interiors", "img": "art_fs_author", "bio": ["Femi Sotubo is Manager, Projects and Business Development at James Cubitt Interiors (JCI). With 14 years at JCI, he leads complex project delivery and commercial strategy, focused on disciplined execution in volatile market conditions."]},
      hero:'lup_hero', cta:"Planning a workplace refresh, a new site or a hospitality rollout? Let’s move from ambition to buildable reality.", heroAlt:"Femi Sotubo on his superbike against the Lagos skyline at sunset",
      body:[["p", "Leadership is tested when the plan breaks."], ["p", "I’ve learned this in three very different high-stakes places: on a complex construction project halfway between “approved” and “completed”; in a Monday morning management meeting when the numbers don’t behave; and on a superbike at 5:30 pm on Third Mainland Bridge, surrounded by the organised chaos Lagos traffic is famous for."], ["p", "Leadership in our industry isn’t very different. To lead a project through the noise of today’s market, you have to move beyond the rigid fantasy of the “perfect drawing” and master something far more valuable: the art of the pivot, without losing your intent, your standards or your calm."], ["pull", "Pressure tests composure."], ["h3", "1. When the Drawing Meets Reality"], ["p", "A few years ago, we were midway through a multi-million naira office fit-out. The kind of job that looks neat in early presentations: lovely renders, tidy schedules, confident milestones, until reality arrives with its usual toolkit of delayed deliveries, supplier surprises, cost spikes and shifting site conditions."], ["p", "Materials slipped. The programme was already tight. And the client’s move-in date wasn’t a “target”; it was a fixed point. The office had to open. People had to sit at desks. IT had to run. The business needed the space to function."], ["p", "This is the moment where leadership shows up, because the easy option presents itself immediately: blame procurement, blame delayed client payments, blame the contractor, blame the market, blame “circumstances”."], ["p", "But nobody cares who gets the blame when a move-in date is staring them in the face."], ["pull", "Blame is not a schedule strategy."], ["img", "lup_office", "Consulting Firm, 2026"], ["h3", "2. The Illusion of Control"], ["p", "Architectural drawings are seductive because they suggest certainty. Plans align. Elevations are clean. Visuals are curated. The building “exists” perfectly before a single block is laid. It’s useful, necessary even, but still an illusion."], ["p", "Then reality arrives: a supplier misses the lead time. A material becomes unavailable. A cost jumps. A neighbouring tenant complains. A ceiling void hides services that were never recorded. A “simple detail” becomes complicated the moment it’s scaled up and installed under pressure."], ["p", "If you lead as though you’re entitled to perfect conditions, you’ll constantly be offended by reality. And that offence becomes the seed of bad decisions."], ["p", "On a high-performance motorcycle, control is never absolute. You’re managing forces, speed, traction, balance, surface conditions and other road users, most of which are not fully predictable. You can’t bully physics. You can only cooperate with it."], ["p", "Overreact, and you meet instability. Hesitate, and you lose balance. Panic, and you create the very outcome you were trying to avoid."], ["h3", "3. Discipline Before Drama"], ["p", "There’s a misconception in high-pressure environments that leadership must be loud: dominate the room, speak the most, drive hard and appear fearless."], ["p", "But in real delivery, loud leadership often becomes noise. And noise is not directional."], ["p", "The truth is, leadership is discipline. In business development, charisma may open doors, but preparation keeps you in the room. You win by understanding systems, anticipating objections, knowing where risk hides and planning before risk shows up."], ["p", "On a motorcycle, discipline keeps you upright: checking mirrors, maintaining space, assuming you haven’t been seen, planning escape routes, staying alert to surface changes."], ["p", "You don’t ride safely by hoping other people behave. You ride safely by assuming unpredictability is normal."], ["p", "In architecture and project delivery, discipline is the same principle in a different outfit: documentation, governance, communication and structure."], ["pull", "Respond deliberately. Stabilise, then decide."], ["img", "lup_crew", "When one rider stops, everyone stops."], ["h3", "4. Teams, Brotherhood and Trust"], ["p", "The motorcycling community has a quiet rule: when one rider stops, everyone stops. It’s not sentimental; it’s practical. On the road, you’re vulnerable, and mutual support can be the difference between a small inconvenience and a serious situation."], ["p", "Architecture is no different. No project succeeds because of one brilliant individual. It succeeds because teams align: architects, engineers, contractors, suppliers, project managers and clients, each moving at different speeds under shared pressure."], ["p", "When things are smooth, anyone can look competent. When things get tight, the question becomes: do people protect their territory, or protect the project? Do they hoard information, or share it early? Do they point fingers, or solve problems?"], ["p", "Under tension, trust becomes currency. And trust isn’t built by speeches. It’s built by patterns: say what you’ll do, then do it; raise issues early; admit mistakes quickly; make decisions that are consistent and fair."], ["pull", "Trust is built by patterns, not speeches."], ["h3", "5. What This Means for Clients and Businesses"], ["p", "If there’s one thing clients should look for in a design partner, it isn’t just creativity. It’s composure."], ["p", "Creativity matters; nobody wants a lifeless space. But in today’s environment, beauty alone is not enough. When supply chains wobble and costs fluctuate, the question is: can your team protect the intent while adapting the method?"], ["p", "The practical questions to ask are simple. Can your team think clearly when the programme compresses? Can they protect the budget when the scope expands or prices shift? Can they advise honestly when decisions carry long-term operational consequences? Can they simplify complexity without dumbing it down? Can they lead the room when everyone is stressed?"], ["p", "Momentum is powerful. But direction matters more. You can move quickly and still crash, on a bike, on a project or in a business. The goal is controlled progress, not frantic motion."], ["p", "At James Cubitt Interiors (JCI), we start each project with a simple assumption: complexity will arise. Not because we’re pessimists, but because we’re realistic. The built environment rewards leaders who plan for friction, not leaders who act surprised when it shows up."], ["h3", "Final Thought"], ["p", "A superbike teaches you respect for power. Architecture teaches you respect for stability. Business teaches you respect for consequences."], ["close", "Leadership lives at the intersection of all three."]] },

    { id:'before-beauty-there-is-safety', series:'Incubitt', edition:'Thought Leadership', topic:'Residential',
      title:'Before Beauty, There Is Safety: The Hidden Blueprint of Nigerian Homes',
      standfirst:'Security is one of the most influential yet overlooked factors shaping residential architecture in Nigeria.',
      author:{ name:'Debola Ademola', role:'Interior Designer, James Cubitt Interiors', img:'art_db_author',
        bio:['Debola Ademola is an Interior Designer at James Cubitt Interiors (JCI), contributing to the design and delivery of functional, people-centred interior environments.','His work spans concept development, space planning, material selection, design visualisation and technical documentation. Working with senior designers and multidisciplinary teams, he develops creative, practical and detail-oriented solutions grounded in the needs of each project.','Debola brings a thoughtful and continually evolving approach to design, with a strong commitment to quality, wellbeing, functionality and industry best practice.'] },
      hero:'art_db_hero', heroAlt:'Residential living room designed by James Cubitt Interiors',
      body:[
        ['p','In many Nigerian homes, the first experience of architecture is not the living room, the material palette or the interior ambience; it is security. Gates, fences, surveillance systems, reinforced doors and burglar-proof windows have become defining features of residential design across urban Nigeria.'],
        ['p','These elements are often treated as practical necessities, responding to legitimate concerns about safety and privacy.'],
        ['p','Over time, however, security has evolved from a functional layer into something more influential: a primary design driver.'],
        ['p','Across residential developments in cities such as Lagos and Abuja, an increasing emphasis on protection has contributed to more inward-looking homes, reduced openness and a heavier dependence on artificial cooling and lighting systems.'],
        ['p','The result is a residential design culture in which safety does not simply shape the exterior of the home; it increasingly determines how the home feels, performs and supports everyday living.'],
        ['p','Security has quietly become one of the strongest determinants of residential design decisions in Nigeria.'],
        ['p','Long before conversations about aesthetics or spatial experience begin, design priorities are often organised around perimeter control, restricted access, visibility and defence.'],
        ['p','While understandable, these decisions have consequences that extend far beyond protection.'],
        ['p','One of the clearest examples is the treatment of openness within the home. In a tropical climate, residential interiors should ideally maximise airflow, natural light and visual connection to outdoor spaces. Yet many homes are designed in ways that intentionally reduce these qualities.'],
        ['img','art_db_2','Residential apartment designed by James Cubitt Interiors'],
        ['p','Windows become smaller or are permanently reinforced, balconies are enclosed, and layouts prioritise controlled access over permeability.'],
        ['p','The result is not only physical enclosure, but also environmental dependence. Homes with limited natural ventilation often rely heavily on air conditioning and artificial lighting to maintain comfort.'],
        ['p','In cities where the power supply remains inconsistent, this creates an important contradiction: residential environments are becoming increasingly dependent on mechanical systems that are not always reliable or sustainable.'],
        ['p','There is also a less visible consequence. In many cases, security measures designed to create peace of mind can unintentionally reduce the sense of comfort within the home itself. Spaces become visually guarded, emotionally closed off and disconnected from the outdoors.'],
        ['p','The architecture protects occupants physically, but does not always support openness, ease or psychological comfort once occupied.'],
        ['p','This tension is particularly significant within Nigerian culture, where homes traditionally function as spaces of hospitality, gathering and social interaction.'],
        ['p','Many residences are expected to welcome extended family, visitors and community life, yet the architecture surrounding these experiences is becoming increasingly defensive.'],
        ['p','The question is no longer whether Nigerian homes should be secure. That reality is already established. The more important question is whether security can be integrated in ways that do not compromise wellness, environmental responsiveness or the overall experience of living.'],
        ['pull','As Nigerian cities continue to urbanise and residential density increases, this conversation will become more important for both designers and clients. Security cannot remain isolated from broader discussions about comfort, sustainability and long-term liveability.'],
        ['p','This requires a shift away from treating security as purely defensive infrastructure.'],
        ['p','More integrated approaches, such as layered landscaping, passive surveillance, transitional spatial buffers, filtered boundaries and climate-responsive planning, can help create homes that feel protected without becoming excessively inward-looking.'],
        ['p','Natural ventilation and access to daylight should also remain central considerations, even within highly secured residential environments. In many cases, thoughtful planning can reduce dependence on artificial cooling systems while improving occupant comfort and spatial quality.'],
        ['p','More importantly, residential design may need to reconsider what safety actually means. A secure home should not only prevent intrusion; it should also support rest, openness, psychological ease and quality of life for the people living within it.'],
        ['img','art_db_1','Residential interior designed by James Cubitt Interiors'],
        ['p','At James Cubitt Interiors, residential environments are approached as systems of experience rather than purely visual compositions. Design decisions are considered not only for their aesthetic value but also for how they affect comfort, movement, well-being, environmental performance, and everyday living.'],
        ['p','In practice, this means balancing privacy and security requirements with equally important considerations such as natural airflow, daylight access, spatial openness, and emotional ease. Rather than treating security as a separate intervention, the focus is on integrating it in ways that strengthen the overall quality and functionality of the home environment.'],
        ['pull','Nigerian homes have always reflected the realities of the society around them. Today, one of those realities is security. As residential design continues to evolve, perhaps the challenge is no longer simply how to make homes safer, but how to ensure they remain liveable, breathable and emotionally restorative at the same time.'],
        ['close','Ultimately, the success of a home should not be measured only by how well it keeps danger out, but also by how well it supports life within it.'],
      ],
      cta:'If you’re rethinking a space, we’d be glad to talk through what intentional design could look like for you.' },

    { id:'life-beyond-the-drawing-board', series:'Incubitt', edition:'Outlook 2026', topic:'Careers in design',
      title:'Life Beyond the Drawing Board: Learn. Unlearn. Relearn.',
      standfirst:'On the quiet lessons that carry a graduate architect from school into practice, and keep shaping her still.',
      author:{ name:'Fikayo Moronkola', role:'Junior Interior Designer, James Cubitt Interiors', img:'art_fm_author',
        bio:['Fikayo Moronkola is a Junior Interior Designer at James Cubitt Interiors (JCI), contributing to the design and delivery of functional, people-centred interior environments. Her work spans concept development, space planning, material selection, design visualisation, and technical documentation.','Working alongside senior designers and multidisciplinary teams, she contributes to developing creative, practical, and detail-oriented design solutions responsive to the needs of each project. Fikayo brings a thoughtful and evolving approach to her work, with a growing commitment to quality, functionality, wellbeing, and industry best practice.'] },
      hero:'art_fm_1', heroAlt:'Afreximbank interior space designed by James Cubitt Interiors',
      body:[
        ['p','More than 25 pages of a drawing set, to complete in a day or few hours. This was one of my most memorable tasks as a graduate architect.'],
        ['p','As I stared vividly at the screen of drawings, my mind raced back to architecture school. From semester projects that took weeks and months to complete, to the all night sleepless moments, and critiques from several juries and presentations. I remembered all those moments and believed they were meant to prepare me to think like an architect: creatively, fast and critically, especially for a time like this.'],
        ['p','Yet this time it felt different. But deep down, all the reminders felt like an encouragement to keep going, to do something even if it is not perfect.'],
        ['p','Looking back, I did not complete the drawing set by the end of the day, and it was a reminder of how much I still had to learn. Now I see it from another perspective: that experience was a step to a new journey of growth, understanding, and embracing. Architecture school had done its job, building a foundation that practice can stand on.'],
        ['quote','They were like two sides of the same coin, but with two different meanings and purposes. So different, yet so similar in profound ways.','A.A. Gupte'],
        ['p','Architecture school and practice are two faces of a coin. One is a teacher that fosters imagination, explores big ideas, and stays ever curious as you design along the way. The other keeps you in check with reality; it teaches you how to be adaptable, collaborative and astute with your design choices. Between the two lies the middle ground: we, the architects. One is a builder on theory; the other reshapes, strengthens the structure, and refines on experience. You learn over time; you do not have to choose one over the other, but hold them together like a tool to shape your journey.'],
        ['p','Beyond the drawing board, what foundations have helped shape your own journey?'],
        ['pull','Perhaps the strongest foundation we build isn’t beneath a building, but within ourselves.'],
        ['p','From designing spaces, I have embraced three practices that continuously shape my career journey: to learn, unlearn, relearn.'],
        ['h3','1. Learn: Building the Foundation'],
        ['p','This phase was a subtle echo that learning does not stop at graduation; instead it marks a transition: learning can take place anytime and in any location. From the classroom to an open workplace, a lecturer’s critique to a supervisor’s feedback. The realisation hits big: the client is no longer from the design brief, the client is a real person, the project is real, so are the constraints and consequences.'],
        ['p','Learning can be found in the big moments and also in the small details. One of the big moments came from coordinating with other consultants on a project. My perspective of a ceiling became broader, from just another architectural element I put in my design, to a shared space that accommodates lighting, air conditioning systems and other building services together. Coordinating on the ceiling bulkhead came with lots of revisions, but also lessons on dimensional accuracy. Precision moved beyond producing detailed drawings to creating enough accommodation for other consultants to work with, seamlessly. And in the small: one day it is learning a new shortcut on Revit to work faster; another it is a new upgrade on Canva to improve your presentation style. With time, you learn to measure growth both in the completion of projects and in the small improvements you make every day.'],
        ['img','art_fm_2','From drawing board to site: where design learning continues.'],
        ['h3','2. Unlearn: Redrawing the Blueprint'],
        ['p','If learning was centred on gaining knowledge, unlearning teaches that it is okay to let go, and that there is not one way of designing. In most cases, lessons from this phase become apparent during client reviews and the construction phase. After working on several projects, I have experienced weeks of refining concepts, renders, specifications and detailed drawings take the project in a completely different direction, following a client’s or consultant’s meeting. This is a feeling designers know well, and it can feel like going backwards. Yet it is through these moments that unlearning begins.'],
        ['p','I have learned that the success of a project is not about defending the first idea that works, but in the courage to go back, review the design, until it becomes the right solution for the people it needs to serve. Unlearning is a teacher who reminds us that every decision we make in career or life is only as good as the understanding behind it. As we grow in understanding, in letting go, we create more room; that is where relearning begins.'],
        ['quote','Forgive yourself for not knowing earlier what only time could teach.',''],
        ['h3','3. Relearn: Shaping the Fundamentals'],
        ['p','Indeed, there are lessons that change, some that do not, and some that are reminders of the structures you carry through every level. Architecture school came with long nights, and also with managing time and working under pressure to meet deadlines. At the time, it felt like a hurdle to cross to graduate. Now those moments have become working principles that are effective in practice and appreciated. In work, some deadlines are feasible, some are not; either way, you are expected to deliver. If a drawing is delayed, it creates a ripple effect on the team’s progress, coordination and the project timeline. Time management extends beyond task completion, to setting your own goals, being accountable and reliable, and knowing when to take a break and recharge. At the end, it is all about balance: showing up in the best way you can.'],
        ['pull','Looking back on my journey beyond the drawing board, I begin to understand that growth is rarely linear or smooth. Whether we design spaces, create products, build businesses, solve problems, or are just graduating from school, there will always be a lesson to learn. In between the curve, we can embrace many phases with this rhythm: to learn, unlearn, and relearn.'],
        ['quote','Education is not preparation for life; education is life itself.','John Dewey'],
      ],
      cta:'Looking back, what and how has life beyond your own drawing board taught you? We’d love to hear your story.' },
  ];
  const IPA = 'Africa & Arabia Property Awards 2022–2023';
  const AWARDS = [
    { org:'International Property Awards', prog:IPA, cat:'Office Interior, Nigeria', proj:'Reckitt Benckiser, Lagos', id:'reckitt' },
    { org:'International Property Awards', prog:IPA, cat:'Office Interior, Nigeria', proj:'Head Office Building', id:'head-office-building' },
    { org:'International Property Awards', prog:IPA, cat:'Office Interior, Nigeria', proj:'IFF', id:'iff' },
    { org:'International Property Awards', prog:IPA, cat:'Mixed Use Architecture, Nigeria', proj:'Afreximbank African Trade Centre', id:'afreximbank' },
    { org:'International Property Awards', prog:IPA, cat:'Office Architecture, Nigeria', proj:'Dangote Group Head Office' },
    { org:'International Property Awards', prog:IPA, cat:'Commercial High Rise Architecture, Nigeria', proj:'Diamond Bank Head Office Annex' },
    { org:'MEA Markets', prog:'2024', cat:'Best Bespoke Commercial Interior Design Studio 2024 – Nigeria', url:'https://meamarkets.digital/winners/james-cubitt-interiors/' },
    { org:'MEA Markets', prog:'2024', cat:'Hospitality Construction Excellence Award 2024', url:'https://meamarkets.digital/winners/james-cubitt-interiors/' },
  ];
  const PRESS = [
    { src:'THISDAY', title:'James Cubitt Architects and James Cubitt Interiors host industry mixer', url:'https://www.thisdaylive.com/2025/06/16/james-cubitt-architects-and-james-cubitt-interiors-hosts-industry-mixer/' },
    { src:'BusinessDay', title:'The future of building: James Cubitt Architects on sustainability and innovations', url:'https://businessday.ng/bd-weekender/article/the-future-of-building-james-cubitts-architects-on-sustainabability-and-innovations/' },
    { src:'The Guardian Nigeria', title:'World Interiors Day: Aki urges govt support for Nigerian interior design industry', url:'https://share.google/gaTJwxTegw22yNWq5' },
    { src:'The Guardian Nigeria', title:'‘Why sustainability in building practices is vital’', url:'https://guardian.ng/business-services/why-sustainability-in-building-practices-is-vital/' },
    { src:'The Guardian Nigeria', title:'James Cubitt Interiors: all coverage', url:'https://share.google/sj4EGC3wq70fgfQN1' },
    { src:'The Guardian Nigeria', title:'James Cubitt Architects and James Cubitt Interiors: all coverage', url:'https://share.google/j4WsLYdznKXzdRpOe' },
  ];
  // Project write-ups (improving wellbeing through interior design)
  const WRITEUPS = {
    aeb: { loc:'Abuja, Nigeria', tag:'Designing for Leadership', client:'Africa Energy Bank', service:'Interior Design Consultancy', text:[
      'The Africa Energy Bank headquarters was envisioned as more than a workplace—it was designed as an environment that reflects leadership, inspires confidence, and supports meaningful collaboration. Guided by James Cubitt Interiors’ commitment to improving wellbeing through interior design, every space was carefully considered to enhance the experience of the people who use it.',
      'The design balances openness with privacy, creating environments that encourage focused work, strategic conversations, and seamless collaboration. Natural light, refined materiality, and a restrained palette work together to foster clarity, comfort, and a strong sense of place, while flexible planning ensures the workplace can evolve alongside the institution.',
      'Every detail was intentionally curated to reflect the Africa Energy Bank’s vision of driving sustainable growth and regional collaboration. The result is a timeless, high-performing workplace that not only represents the institution’s identity but also empowers the people shaping Africa’s energy future.' ] },
    sterling: { loc:'Lagos, Nigeria', tag:'The Future of Work', client:'Sterling Bank', service:'Interior Design Consultancy', text:[
      'Designed to support a progressive way of working, the Sterling Bank workplace reimagines the corporate environment as a destination for collaboration, focus, and innovation. The design responds to the evolving nature of banking by creating flexible spaces that encourage connection while supporting individual productivity.',
      'Guided by James Cubitt Interiors’ ethos of improving wellbeing through interior design, the workplace integrates natural light, purposeful planning, and a refined material palette to foster comfort, clarity, and performance. Open collaboration zones, focused work areas, and thoughtfully curated breakout spaces create a balanced environment that adapts to the diverse needs of its users.',
      'More than a workplace, Sterling Bank is an environment designed to strengthen culture, inspire confidence, and empower people to perform at their best—reflecting an institution that continues to embrace innovation while placing people at the centre of its future.' ] },
    'project-oasis': { tag:'A Campus for Learning', text:[
      'Project Oasis is a place where people come to learn, connect and grow. From the moment you arrive, a warm reception of timber slats and a calm signature blue sets a confident, welcoming tone.',
      'Learning continues beyond the classroom. A shaded rooftop terrace, a bright café under playful circular lights, and well-equipped boardrooms give every kind of conversation the right setting, from a quiet one-to-one to a full leadership session.',
      'Daylight, greenery and comfortable, flexible furniture support focus and energy across long training days, reflecting our belief that environments designed around people help them do their best thinking.' ] },
    'mtn-ci': { tag:'Connected by Design', text:[
      'MTN Côte d’Ivoire’s workplace is designed for a business that thrives on connection. An open, light-filled ground floor brings people together around casual seating and planting, creating a natural meeting point for colleagues and visitors alike.',
      'A sculpted training auditorium with a faceted acoustic ceiling and a flexible learning room let teams gather in numbers, share ideas and develop new skills in comfort.',
      'Throughout, generous light, greenery and clear, simple planning help people move easily between focused work and collaboration, supporting wellbeing and performance every day.' ] },
    'project-gold': { tag:'Quiet Confidence', text:[
      'Project Gold is a study in understated executive design. Rich timber joinery, soft leather seating and carefully layered lighting create offices and meeting rooms that feel calm, assured and quietly luxurious.',
      'Integrated wall units conceal technology and storage, keeping every surface clear for the work at hand, while large windows and a sculpted timber ceiling bring warmth and daylight deep into the space.',
      'The result is a refined setting for important decisions, designed to put people at ease and keep them focused.' ] },
    'sony-music': { tag:'Rhythm and Colour', text:[
      'For Sony Music, the workplace had to sound like the brand. Bold colour, graphic murals and a vivid red-and-white entrance capture the energy of the music industry from the very first step.',
      'Lounges in warm leather and timber offer relaxed spaces to listen, meet and create, while a striking geometric feature wall turns a simple work point into a destination.',
      'Every space is designed to spark creativity and make people feel at home, proving that a workplace can be as expressive as the artists it supports.' ] },
    paramount: { tag:'Stories on Every Wall', text:[
      'Paramount’s offices bring the world of entertainment into everyday work. A backlit logo framed in timber welcomes guests, while bold colour-blocked walls and screens celebrate the network’s family of brands.',
      'A custom Lagos skyline mural gives a breakout lounge a strong sense of place, pairing playful seating with practical space to pause and recharge between deadlines.',
      'Lively but well-ordered, the design gives creative teams an environment that reflects their output and supports their wellbeing.' ] },
    afd: { tag:'Calm Efficiency', text:[
      'For the Agence Française de Développement, we created a workplace defined by clarity and calm. Soft blue walls, warm timber and gentle lighting set a composed tone for an organisation focused on long-term impact.',
      'Glazed corridors draw daylight through the floor, while a sculptural lounge, a well-appointed boardroom and bright private offices give teams the right setting for every task.',
      'The understated palette and thoughtful planning reduce visual noise, helping people concentrate, collaborate and feel at ease throughout the working day.' ] },
    promasidor: { tag:'Spaces to Gather', text:[
      'Promasidor’s workplace is built around togetherness. A generous café-style hub with timber ceiling slats, colourful seating and planting invites colleagues to share meals, ideas and conversations.',
      'House-shaped booths in teal and orange offer cosy, semi-private spots for focused work or quiet catch-ups, while open lounges keep the floor sociable and relaxed.',
      'Combined with clear planning and plenty of daylight, the design gives people choice in how and where they work, supporting both wellbeing and productivity.' ] },
    nmrc: { tag:'Clarity and Purpose', text:[
      'For the Nigeria Mortgage Refinance Company, the brief called for a workplace that is professional, efficient and welcoming. Crisp white surfaces, touches of green and comfortable task seating create bright, uncluttered rooms that support clear thinking.',
      'A formal boardroom with a timber-trimmed ceiling and a long conference table provides a dignified setting for key decisions, while smaller meeting rooms keep everyday collaboration simple.',
      'The result is a calm, well-ordered environment that reflects the organisation’s purpose and helps its people work with confidence.' ] },
    clickatell: { tag:'Open and Energised', text:[
      'Clickatell’s Wings Tower office is designed for a fast-moving technology team. Long benching desks keep colleagues connected, while large-scale graphics bring the company’s people and story onto the walls.',
      'Bright colour accents, informal lounge corners and clear sightlines make the space feel open and energetic, encouraging quick conversations and shared problem-solving.',
      'With daylight and a simple, flexible layout, the workplace adapts as the team grows and keeps people comfortable through busy days.' ] },
    nlng: { tag:'Nature at Work', text:[
      'At the NLNG campus in Port Harcourt, space optimisation and biophilic design come together. A living green wall, timber accents and planting bring nature indoors, creating a calmer, healthier environment for staff.',
      'Executive meeting rooms with soft drapery and blue carpet feel composed and focused, while bright breakout areas offer relaxed places to pause, eat and reconnect.',
      'Smart planning makes better use of every square metre without compromising comfort, showing how thoughtful design can improve both efficiency and wellbeing.' ] },
    guinness: { tag:'Bold Spirit', text:[
      'The Guinness headquarters celebrates a brand with personality. A dramatic bar wrapped in dark marble and warm light welcomes guests, setting the tone for a workplace full of character.',
      'Across the floors, red booths on artificial turf, herringbone timber walls and colourful collaboration zones give teams lively places to meet, while glass-fronted meeting rooms stay connected to the energy of the office.',
      'Balancing hospitality and performance, the design gives people a workplace they are proud to bring visitors to and enjoy working in every day.' ] },
    'access-bank': { tag:'Built for Scale', text:[
      'The Diamond Bank (now Access Bank) headquarters needed to support a large, growing team without losing comfort. Open-plan floors with ergonomic seating and clear circulation create bright, efficient work settings.',
      'Glass-walled meeting rooms and soft lounge seating with tablet tables give people a choice of spaces for focus, collaboration and informal conversation.',
      'A calm grey palette, generous daylight and consistent detailing keep the environment ordered and easy to navigate, supporting productivity and wellbeing at scale.' ] },
    reckitt: { tag:'Colour with Purpose', text:[
      'Reckitt’s Heritage Place office uses colour to bring energy and wayfinding to the workplace. Bright blue, orange and pink accents mark out meeting points and quiet corners against a clean, light backdrop.',
      'Planter-topped storage, a green feature wall and a variety of tables and lounge chairs give teams flexible places to work, meet and recharge.',
      'Simple, open and full of daylight, the design keeps people comfortable and inspired, in line with a brand dedicated to healthier lives.' ] },
    'continental-re': { tag:'Confident Calm', text:[
      'Continental Reinsurance’s offices balance professionalism with warmth. A timber-panelled reception with the company’s identity sets a confident first impression, while light flooring keeps the floor bright and airy.',
      'A boardroom with bold red chairs, open workstations and a lounge screened by slender black fins give each activity its own setting, enlivened by vibrant African artwork.',
      'The design creates a composed, welcoming environment where clients feel reassured and staff can work comfortably and well.' ] },
    ifc: { tag:'Warm Professionalism', text:[
      'At Alliance Place, the IFC office combines international standards with a sense of place. Glazed offices line a carpeted corridor, softened by comfortable seating and striking African art.',
      'A formal boardroom provides space for key meetings, while a bright pantry with high tables and city views offers a relaxed spot to recharge and connect.',
      'Daylight, warm materials and clear planning make the workplace easy to use and pleasant to spend time in, supporting the wellbeing of a busy team.' ] },
    airtel: { tag:'Experience First', text:[
      'The Airtel store reimagines retail as an experience. Sweeping curves, red ceiling features and bold branded displays draw customers in and guide them naturally through the space.',
      'Comfortable red lounge seating, bright service counters and an interactive bar area make waiting easy and exploring products enjoyable.',
      'Clean white finishes and generous light keep the store open and inviting, creating a welcoming environment for customers and staff alike.' ] },
    'ericsson-ghana': { tag:'Fresh Perspective', text:[
      'Ericsson’s Accra office centres on a bright, sociable café that brings teams together. Suspended planting, warm timber floors and orange accents create a fresh, inviting atmosphere.',
      'A mix of dining tables, high counters and banquette seating suits everything from a quick coffee to an informal team meeting.',
      'Natural textures, greenery and good light make the space a place people want to spend time in, supporting connection and wellbeing at work.' ] },
    'mtn-accra': { tag:'Flow and Movement', text:[
      'The MTN headquarters in Accra is shaped by flowing forms. Sculpted ceilings with soft lighting and curved seating guide people through the floor, creating a sense of movement and openness.',
      'A lively staff restaurant with colourful suspended discs and views across the city provides a welcoming place to eat and connect, while vibrant lounges in yellow and teal offer relaxed breakout space.',
      'Bold yet comfortable, the design reflects MTN’s energy and gives people environments that lift their mood and support their day.' ] },
    'mtn-graphic': { tag:'Light and Balance', text:[
      'At MTN Graphic Road, natural materials and bright colour create a workplace that feels both energetic and calm. A glazed meeting room in vivid yellow and green anchors an open, sociable floor.',
      'A spacious auditorium with timber-lined walls hosts presentations and training, while a reception lounge with a moss and white tile feature wall brings a touch of nature to every arrival.',
      'Balanced, light and welcoming, the design supports wellbeing and gives teams the variety of spaces they need to work well together.' ] },
    'onomo-hotel': { tag:'African Warmth', text:[
      'The Onomo Hotel rooms celebrate contemporary African hospitality. Rich timber slatted walls, patterned textiles and warm lighting create rooms that feel both stylish and restful.',
      'Thoughtful details, from a hanging rattan chair by the window to a well-planned desk and lounge area, make each room work equally well for rest, work and relaxation.',
      'Corridors with sculpted lighting and bold room numbers guide guests with ease, completing a calm, welcoming experience designed around comfort and wellbeing.' ] },
  };
  PROJECTS.forEach(p => { const w = WRITEUPS[p.id]; if (!w) return; if (!(p.text || []).length) p.text = w.text; ['tag', 'loc', 'client', 'service'].forEach(k => { if (w[k] && (!p[k] || ['aeb', 'sterling'].includes(p.id))) p[k] = w[k]; }); if (w.tag && (p.tag === p.service || !p.tag || ['aeb', 'sterling'].includes(p.id))) p.tag = w.tag; });
  // Client-approved write-ups (replace anything above)
  const APPROVED = {"reckitt": {"name": "Reckitt Benckiser", "loc": "Lagos, Nigeria", "tag": "Workplace Designed for Performance", "client": "Reckitt Benckiser", "text": ["Designed to reflect a culture of innovation and high performance, the Reckitt Benckiser workplace brings together people, purpose, and place in a cohesive environment that supports the way modern teams work. Every design decision was guided by the belief that the workplace should not only enable productivity but also enhance wellbeing and foster meaningful collaboration—an approach central to James Cubitt Interiors’ philosophy.", "The interiors balance focused work with shared experiences through carefully planned layouts, abundant natural light, and a refined palette of materials that create a calm, engaging atmosphere. Flexible collaboration spaces, thoughtfully integrated amenities, and purposeful detailing encourage interaction, creativity, and moments of pause throughout the workday.", "The result is a contemporary workplace that strengthens organisational culture, supports business performance, and creates an environment where people can do their best work—reflecting our commitment to improving wellbeing through interior design."], "service": "Interior Design Consultancy"}, "project-gold": {"loc": "Lagos, Nigeria", "tag": "Purpose in Every Detail", "client": "Confidential", "text": ["Project Gold was conceived as a workplace where design supports both performance and wellbeing. Every space was intentionally planned to encourage collaboration, focused work, and meaningful interaction, creating an environment that responds to the evolving needs of its people.", "Guided by James Cubitt Interiors’ philosophy of improving wellbeing through interior design, the project brings together natural light, refined materiality, and thoughtful spatial planning to create a calm, intuitive, and high-performing workplace. Every design decision contributes to a seamless experience—balancing functionality, flexibility, and a strong sense of identity.", "The result is a contemporary workplace that goes beyond aesthetics, creating an environment where people feel connected, inspired, and empowered to do their best work while supporting the client’s long-term vision and organisational culture."], "service": "Interior Design Consultancy"}, "sony-music": {"loc": "Lagos, Nigeria", "tag": "Creativity in Motion", "client": "Sony Music", "text": ["Designed for a global creative brand, the Sony Music workplace brings together culture, collaboration, and performance in an environment that reflects the energy of the creative industry. The design encourages fluid movement between focused work, collaboration, and moments of inspiration, creating a workplace that adapts to the evolving nature of creative production.", "Guided by James Cubitt Interiors’ philosophy of improving wellbeing through interior design, the workplace balances openness with privacy through thoughtful planning, natural light, and carefully curated materiality. Every space is designed to support creativity, foster collaboration, and provide an environment where ideas can develop naturally.", "The result is a contemporary workplace that expresses the client’s identity while creating a human-centred experience; one that empowers people, strengthens culture, and inspires innovation every day."], "service": "Interior Design Consultancy"}, "afd": {"loc": "Lagos, Nigeria", "tag": "Designing for Impact", "client": "Agence Française de Développement (AFD)", "text": ["The AFD workplace was designed to foster collaboration, transparency, and wellbeing, creating an environment that supports purposeful work and meaningful engagement. Rooted in a people-centred approach, the design balances openness with privacy, providing spaces for focused work, collaboration, and moments of reflection.", "Guided by James Cubitt Interiors’ ethos of improving wellbeing through interior design, the workplace integrates natural light, refined materiality, and thoughtful spatial planning to create an environment that is calm, adaptable, and enduring. Every element was intentionally considered to enhance the user experience while reflecting AFD’s commitment to sustainable development and long-term impact.", "The result is a contemporary workplace that strengthens organisational culture, inspires confidence, and enables people to perform at their best in a space designed for both purpose and progress."], "service": "Interior Design Consultancy"}, "promasidor": {"loc": "Lagos, Nigeria", "tag": "Designing for Connection", "client": "Promasidor", "text": ["The Promasidor workplace was designed to strengthen the connection between people, culture, and performance. Recognising that the workplace is an extension of organisational identity, the design creates an environment that encourages collaboration, supports focused work, and promotes employee wellbeing.", "Guided by James Cubitt Interiors’ philosophy of improving wellbeing through interior design, the workplace integrates intuitive space planning, natural light, and a refined material palette to create a balanced and engaging experience. Flexible work settings, collaborative zones, and quiet spaces work together to support the diverse ways people interact, create, and perform.", "The result is a contemporary workplace that reflects Promasidor’s commitment to excellence; an environment where thoughtful design enhances productivity, nurtures collaboration, and empowers people to thrive."], "service": "Interior Design Consultancy"}, "nmrc": {"loc": "Lagos, Nigeria", "tag": "Building Confidence Through Design", "client": "Nigeria Mortgage Refinance Company (NMRC)", "text": ["Designed to reflect trust, transparency, and innovation, the NMRC workplace creates an environment where people can collaborate, make informed decisions, and deliver meaningful impact. The design responds to the evolving needs of a modern financial institution, balancing functionality with a calm and welcoming atmosphere.", "Guided by James Cubitt Interiors’ ethos of improving wellbeing through interior design, the workplace integrates intuitive planning, natural light, and carefully selected materials to support productivity, wellbeing, and meaningful interactions. Flexible workspaces, collaborative settings, and quiet zones work together to enhance both individual focus and team engagement.", "The result is a timeless workplace that strengthens organisational culture, reinforces confidence, and supports NMRC’s mission of advancing sustainable housing finance through environments designed for people and performance."], "service": "Interior Design Consultancy"}, "nlng": {"loc": "Nigeria", "tag": "A Campus Designed for Community", "client": "Nigeria LNG (NLNG)", "text": ["The NLNG Campus was conceived as more than a workplace—it was designed as a connected environment that fosters collaboration, learning, and wellbeing. Every space was intentionally planned to support the diverse ways people interact, innovate, and grow, creating a campus that strengthens both organisational culture and the employee experience.", "Guided by James Cubitt Interiors’ ethos of improving wellbeing through interior design, the design integrates intuitive planning, abundant natural light, and a carefully curated material palette to create environments that are functional, adaptable, and inspiring. From collaborative workspaces to shared social areas, each setting is designed to encourage connection while supporting focused work and individual wellbeing.", "The result is a contemporary campus that reflects NLNG’s commitment to excellence, innovation, and people; creating an environment where design enhances performance, nurtures community, and delivers lasting value."], "service": "Interior Design Consultancy"}, "clickatell": {"loc": "Lagos, Nigeria", "tag": "Connected by Design", "client": "Clickatell", "text": ["Designed for a global technology company, the Clickatell workplace reflects the pace, agility, and collaborative culture of digital innovation. The environment was carefully planned to support seamless interaction, focused work, and the exchange of ideas, creating a workplace that adapts to the dynamic nature of the technology industry.", "Guided by James Cubitt Interiors’ ethos of improving wellbeing through interior design, the workspace integrates flexible planning, natural light, and refined materiality to create an environment that is both high-performing and people-centred. Collaborative hubs, quiet focus areas, and informal meeting spaces work together to encourage creativity, productivity, and wellbeing.", "The result is a contemporary workplace where technology and design converge; empowering people to innovate, connect, and perform at their best while expressing Clickatell’s forward-thinking identity."], "service": "Interior Design Consultancy"}, "guinness": {"loc": "Lagos, Nigeria", "tag": "A Workplace with Purpose", "client": "Guinness Nigeria", "text": ["Guinness HQ was designed to reflect the strength of a globally recognised brand while creating a workplace that places people at the centre of the experience. The design reimagines the office as a dynamic environment where collaboration, wellbeing, and performance coexist, supporting the evolving needs of a modern workforce.", "Guided by James Cubitt Interiors’ ethos of improving wellbeing through interior design, the workplace integrates thoughtful planning, natural light, and a refined material palette to create spaces that encourage connection, focus, and innovation. Flexible work settings, collaborative hubs, and restorative breakout areas provide employees with the freedom to work in ways that best support their wellbeing and productivity.", "The result is a contemporary headquarters that expresses the Guinness brand through purposeful design; an environment that strengthens organisational culture, inspires creativity, and delivers a workplace experience built for today and the future."], "service": "Interior Design Consultancy"}, "access-bank": {"name": "Diamond Bank / Access Bank HQ", "loc": "Lagos, Nigeria", "tag": "A Workplace for Progress", "client": "Access Bank", "text": ["The Access Bank Headquarters was designed to support the pace, scale, and ambition of one of Africa’s leading financial institutions. Conceived as a people-centred workplace, the design creates an environment where collaboration, innovation, and wellbeing come together to drive organisational performance.", "Guided by James Cubitt Interiors’ ethos of improving wellbeing through interior design, the workplace balances openness with privacy through thoughtful spatial planning, abundant natural light, and a refined material palette. Flexible work settings, collaborative hubs, and focused workspaces are carefully integrated to support productivity while enhancing the daily experience of employees and visitors alike.", "The result is a contemporary headquarters that reflects Access Bank’s vision of innovation and excellence, an environment where purposeful design strengthens culture, inspires confidence, and empowers people to perform at their best."], "service": "Interior Design Consultancy"}, "continental-re": {"loc": "Lagos, Nigeria", "tag": "Designing for Confidence", "client": "Continental Reinsurance", "text": ["The Continental Reinsurance workplace was designed to embody confidence, resilience, and trust—qualities that define the organisation and the industry it serves. The design creates an environment that supports strategic thinking, seamless collaboration, and everyday wellbeing, enabling people to perform at their best.", "Guided by James Cubitt Interiors’ ethos of improving wellbeing through interior design, the workplace combines thoughtful spatial planning, natural light, and refined materiality to create a balanced and intuitive environment. Collaborative settings, focused workspaces, and welcoming client areas are carefully integrated to enhance productivity while reinforcing a strong sense of professionalism.", "The result is a contemporary workplace that reflects Continental Reinsurance’s commitment to excellence, creating a timeless environment where people, purpose, and performance come together through intentional design."], "service": "Interior Design Consultancy"}, "ifc": {"loc": "Lagos, Nigeria", "tag": "Spaces That Enable Impact", "client": "International Finance Corporation (IFC)", "text": ["Designed to support collaboration, innovation, and informed decision-making, the IFC workplace reflects an environment where people and purpose come together. The design creates a balanced workplace that encourages engagement while providing spaces for focus, dialogue, and meaningful interaction.", "Guided by James Cubitt Interiors’ ethos of improving wellbeing through interior design, the workplace integrates thoughtful planning, natural light, and a refined material palette to create an environment that is calm, adaptable, and enduring. Flexible workspaces, collaborative hubs, and welcoming client areas work together to enhance productivity while supporting the wellbeing of employees and visitors alike.", "The result is a contemporary workplace that reflects IFC’s commitment to sustainable development and long-term impact; creating an environment where thoughtful design empowers people, strengthens collaboration, and supports lasting progress."], "service": "Interior Design Consultancy"}, "ericsson-ghana": {"loc": "Accra, Ghana", "tag": "Connected by Design", "client": "Ericsson Ghana", "text": ["Designed to support a global leader in connectivity, the Ericsson Ghana workplace creates an environment where collaboration, innovation, and wellbeing converge. The design responds to the evolving nature of work by providing flexible spaces that encourage knowledge sharing, focused work, and meaningful interaction.", "Guided by James Cubitt Interiors’ ethos of improving wellbeing through interior design, the workplace integrates thoughtful planning, natural light, and a refined material palette to create a calm, adaptable, and high-performing environment. Collaborative hubs, quiet work areas, and informal meeting spaces are seamlessly connected to support productivity while enhancing the daily experience of employees.", "The result is a contemporary workplace that reflects Ericsson’s commitment to innovation and technological excellence; an environment where design enables people to connect, create, and perform at their best."], "service": "Interior Design Consultancy"}, "mtn-accra": {"name": "MTN Accra", "loc": "Accra, Ghana", "tag": "Enabling the Future of Work", "client": "MTN Ghana", "text": ["The MTN Accra workplace was designed to reflect a culture of innovation, agility, and connection. As a leading telecommunications provider, the workplace needed to support dynamic ways of working while creating an environment that enhances collaboration, productivity, and employee wellbeing.", "Guided by James Cubitt Interiors’ ethos of improving wellbeing through interior design, the design integrates flexible planning, abundant natural light, and a refined material palette to create spaces that are intuitive, adaptable, and people-centred. Collaborative hubs, focused work areas, and informal social spaces come together to encourage creativity, knowledge sharing, and meaningful interaction.", "The result is a contemporary workplace that embodies MTN’s commitment to connecting people and enabling progress; creating an environment where design empowers individuals, strengthens culture, and supports high performance."], "service": "Interior Design Consultancy"}, "mtn-graphic": {"loc": "Accra, Ghana", "tag": "Connected by Design", "client": "MTN Ghana", "text": ["The MTN Graphic Road workplace was designed to embody the spirit of connectivity, collaboration, and innovation. Conceived as a people-centred environment, the design supports the dynamic nature of a leading telecommunications company by creating spaces that encourage agility, teamwork, and focused work.", "Guided by James Cubitt Interiors’ ethos of improving wellbeing through interior design, the workplace integrates intuitive planning, natural light, and a refined material palette to create an environment that is both functional and inspiring. Flexible work settings, collaborative zones, and restorative spaces are carefully composed to enhance productivity while promoting a healthy and engaging workplace experience.", "The result is a contemporary workplace that reflects MTN’s commitment to connecting people and driving progress; an environment where thoughtful interior architecture empowers people, strengthens culture, and enables high performance."], "service": "Interior Design Consultancy"}};
  PROJECTS.forEach(p => { const w = APPROVED[p.id]; if (w) Object.assign(p, w); });
  // Privacy: these projects are shown without the client's name
  const PRIVATE = {"mtn-accra": {"name": "Head Office Building, Accra", "client": "Confidential", "text": ["This head office building in Accra was designed to reflect a culture of innovation, agility, and connection. As the home of a leading telecommunications provider, the workplace needed to support dynamic ways of working while creating an environment that enhances collaboration, productivity, and employee wellbeing.", "Guided by James Cubitt Interiors’ ethos of improving wellbeing through interior design, the design integrates flexible planning, abundant natural light, and a refined material palette to create spaces that are intuitive, adaptable, and people-centred. Collaborative hubs, focused work areas, and informal social spaces come together to encourage creativity, knowledge sharing, and meaningful interaction.", "The result is a contemporary workplace that embodies the client’s commitment to connecting people and enabling progress; creating an environment where design empowers individuals, strengthens culture, and supports high performance."]}, "guinness": {"name": "Head Office Building", "client": "Confidential", "text": ["This head office building was designed to reflect the strength of a globally recognised brand while creating a workplace that places people at the centre of the experience. The design reimagines the office as a dynamic environment where collaboration, wellbeing, and performance coexist, supporting the evolving needs of a modern workforce.", "Guided by James Cubitt Interiors’ ethos of improving wellbeing through interior design, the workplace integrates thoughtful planning, natural light, and a refined material palette to create spaces that encourage connection, focus, and innovation. Flexible work settings, collaborative hubs, and restorative breakout areas provide employees with the freedom to work in ways that best support their wellbeing and productivity.", "The result is a contemporary headquarters that expresses the client’s brand through purposeful design; an environment that strengthens organisational culture, inspires creativity, and delivers a workplace experience built for today and the future."]}, "sterling": {"name": "Head Office Extension", "client": "Confidential", "text": ["Designed to support a progressive way of working, this head office extension reimagines the corporate environment as a destination for collaboration, focus, and innovation. The design responds to the evolving nature of banking by creating flexible spaces that encourage connection while supporting individual productivity.", "Guided by James Cubitt Interiors’ ethos of improving wellbeing through interior design, the workplace integrates natural light, purposeful planning, and a refined material palette to foster comfort, clarity, and performance. Open collaboration zones, focused work areas, and thoughtfully curated breakout spaces create a balanced environment that adapts to the diverse needs of its users.", "More than a workplace, the head office extension is an environment designed to strengthen culture, inspire confidence, and empower people to perform at their best—reflecting an institution that continues to embrace innovation while placing people at the centre of its future."]}, "ifc": {"name": "Private Financial Institution", "client": "Confidential", "text": ["Designed to support collaboration, innovation, and informed decision-making, this workplace for a private financial institution reflects an environment where people and purpose come together. The design creates a balanced workplace that encourages engagement while providing spaces for focus, dialogue, and meaningful interaction.", "Guided by James Cubitt Interiors’ ethos of improving wellbeing through interior design, the workplace integrates thoughtful planning, natural light, and a refined material palette to create an environment that is calm, adaptable, and enduring. Flexible workspaces, collaborative hubs, and welcoming client areas work together to enhance productivity while supporting the wellbeing of employees and visitors alike.", "The result is a contemporary workplace that reflects the client’s commitment to sustainable development and long-term impact; creating an environment where thoughtful design empowers people, strengthens collaboration, and supports lasting progress."]}};
  const PRIVATE_IDS = {"guinness": "head-office-building", "sterling": "head-office-extension", "ifc": "private-financial-institution", "mtn-accra": "head-office-accra"};
  PROJECTS.forEach(p => { const w = PRIVATE[p.id]; if (w) Object.assign(p, w, { id: PRIVATE_IDS[p.id] }); });
  // old addresses still work
  const OLD_IDS = Object.assign(Object.fromEntries(Object.entries(PRIVATE_IDS).map(([a, b]) => [a, b])), { 'head-office-ikeja': 'head-office-building', 'head-office-extension-marina': 'head-office-extension' });
  Object.assign(PROJECTS.find(p => p.id === 'afreximbank') || {}, {"tag": "Designing a Workplace That Connects People, Culture and Performance", "loc": "Abuja, Nigeria", "service": "Workplace Strategy, Interior Architecture, Space Planning, Furniture Specification, Procurement Support", "text": ["## The Challenge", "As Afreximbank expanded its headquarters, the workplace needed to reflect the institution’s vision as a leading pan-African financial organisation. The brief called for more than a premium office. It required a workplace that fostered collaboration, supported employee wellbeing and reinforced the Bank’s identity, while accommodating the evolving needs of a modern workforce.", "## Our Approach", "We approached the project by balancing functionality with human experience, creating spaces that encourage interaction, focus and wellbeing.", "Our scope included:\n• Workplace Strategy\n• Interior Architecture\n• Space Planning\n• Material and Finish Selection\n• Furniture Specification\n• Procurement and Installation Coordination\n• Project Delivery Support", "Every design decision was guided by how people would experience and use the space every day.", "## The Impact", "✓ Created collaborative environments that encourage interaction and knowledge sharing.\n✓ Introduced dedicated wellbeing spaces that support employee comfort and productivity.\n✓ Strengthened the organisation’s identity through a refined, contemporary workplace.\n✓ Delivered an environment that balances functionality, flexibility and long-term value.", "## Why This Matters", "The best workplaces do more than accommodate people. They empower them. By designing environments that support wellbeing, collaboration and performance, organisations create lasting value for both their people and their business.", "## Project Snapshot", "Sector: Financial Services\nLocation: Abuja, Nigeria\nServices: Workplace Strategy • Interior Architecture • Space Planning • Furniture Specification • Procurement Support\nFocus: Wellbeing • Collaboration • Workplace Performance"]});
  Object.assign(PROJECTS.find(p => p.id === 'diageo') || {}, {"tag": "Designing a Workplace That Brings Global Brand Culture to Life", "loc": "Lagos, Nigeria", "service": "Workplace Strategy, Interior Architecture, Space Planning, Brand Integration, Furniture Specification, Procurement", "text": ["> A headquarters designed to reflect a global brand while celebrating the people and culture that bring it to life.", "## The Challenge", "Diageo required a new headquarters in Lagos that would embody its global workplace standards while embracing the local context. The objective was to create more than a corporate office. The new workplace needed to reflect Diageo’s people-first culture, strengthen collaboration and provide an environment that expressed the company’s global identity and values.", "## Our Approach", "James Cubitt Interiors was entrusted with translating Diageo’s global workplace guidelines into a distinctly Nigerian headquarters. Drawing on the company’s workplace benchmarks around the world, we interpreted its workplace philosophy through the lens of local culture, user needs and operational requirements.", "Our scope included:\n• Workplace Strategy\n• Interior Architecture\n• Space Planning\n• Brand Integration\n• Furniture Specification\n• Material and Finish Selection\n• Procurement and Installation", "## The Impact", "✓ Delivered a workplace aligned with Diageo’s global design standards.\n✓ Created collaborative spaces that encourage connection and knowledge sharing.\n✓ Reinforced Diageo’s organisational culture through a people-centred workplace experience.\n✓ Developed a headquarters that reflects both a global brand identity and the local business environment.", "## Why This Matters", "A workplace is one of the strongest expressions of an organisation’s culture. By translating global design principles into a locally meaningful experience, we created a headquarters that enables people to connect, collaborate and perform at their best.", "## Project Snapshot", "Sector: Consumer Goods\nLocation: Lagos, Nigeria\nServices: Workplace Strategy • Interior Architecture • Space Planning • Furniture Specification • Procurement\nFocus: Brand Experience • Workplace Culture • Collaboration • Wellbeing"]});
  PROJECTS.forEach(p => { p.awards = []; });
  PROJECTS.find(p => p.id === 'afreximbank').leed = true;
  const LEAF = '<svg class="leaf" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19c9 0 14-6 14-15-9 0-14 5-14 15z"/><path d="M5 19c3-4 6-7 10-10"/></svg>';
  const LAUREL = '<svg class="laurel" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path pathLength="1" d="M17 40c-6-4-9-11-8-19M31 40c6-4 9-11 8-19"/><path pathLength="1" d="M11 30c-3 0-5-2-6-4 3-1 5 0 6 2M10 23c-3-1-4-3-4-6 3 0 5 2 5 4M11 16c-2-2-2-4-1-7 2 1 3 3 3 6M37 30c3 0 5-2 6-4-3-1-5 0-6 2M38 23c3-1 4-3 4-6-3 0-5 2-5 4M37 16c2-2 2-4 1-7-2 1-3 3-3 6"/><circle pathLength="1" cx="24" cy="22" r="6"/><path pathLength="1" d="M21 27l-2 9 5-3 5 3-2-9"/></svg>';
  const JOBS = [
    { id:'key-account-manager', title:'Key Account Manager', dept:'Commercial / Sales', reports:'Managing Director', loc:'Lagos, Nigeria', type:'Full time',
      summary:'Convert qualified opportunities into revenue and manage client relationships to drive repeat business and account growth.',
      sections:[
        ['Role purpose', ['The Key Account Manager (KAM) is responsible for converting qualified opportunities into revenue and managing client relationships to drive repeat business and account growth.', 'The role focuses on revenue realisation from qualified leads and strategic opportunities generated through Business Development efforts. It does not define corporate growth strategy or lead market expansion initiatives.'], ['Sales execution','Proposal development','Negotiation and deal closure','Account retention and expansion']],
        ['Sales execution & deal conversion', [], ['Own the full sales cycle for qualified opportunities.','Convert leads generated by the Business Development team into signed contracts.','Prepare proposals, quotations, commercial offers and presentations.','Negotiate pricing and contract terms within approved commercial frameworks.','Drive timely follow-up to accelerate deal closure.']],
        ['Account ownership & growth', [], ['Serve as the primary commercial contact for assigned clients.','Manage relationships with key accounts to ensure satisfaction and retention.','Identify upselling and cross-selling opportunities.','Conduct regular client reviews and relationship-building engagements.']],
        ['Revenue delivery', [], ['Achieve monthly and quarterly revenue targets.','Maintain accurate pipeline records and sales forecasts.','Monitor conversion rates and time-to-close metrics.','Ensure smooth commercial handover to project delivery teams after contract signing.']],
        ['Cross-functional coordination', [], ['Work closely with Design, Projects, Procurement and Finance teams to ensure commercial feasibility.','Escalate strategic or executive-level matters to the Associate Director or Managing Director when required.','Ensure alignment between client expectations and operational capabilities.']],
        ['Outside the scope of this role', ['These areas are led primarily by the Associate Director, Business Development:'], ['Market expansion strategy','Sector penetration strategy','Corporate pricing policy','Strategic partnership development','Origination of executive-level market positioning initiatives']],
        ['Key performance indicators', [], ['Revenue achieved (monthly/quarterly)','Conversion rate from qualified opportunities','Time-to-close per deal','Client retention rate','Upselling and cross-selling revenue','Client satisfaction scores','Forecast accuracy']],
        ['Qualifications & experience', [], ['Bachelor’s degree in Business Administration, Marketing, Architecture, Interior Design or a related field.','4–6+ years’ leadership experience in sales, key account management or commercial roles.','Demonstrated ability to close high-value deals.','Strong negotiation, presentation and relationship management skills.']],
      ] },
    { id:'internships', title:'Internships', dept:'Students & graduates', reports:'', loc:'Lagos, Nigeria', type:'Internship',
      summary:'We want to get to know our future peers and colleagues.',
      sections:[
        ['About our internships', ['We want to get to know our future peers and colleagues. We work with many schools on an ongoing basis, and candidates from all qualified institutions are considered.'], []],
        ['How to apply', ['Send your CV, a portfolio or sample of your work, and a short note about your interests and availability.'], []],
      ] },
    { id:'3d-visualiser', title:'3D Visualiser', dept:'Design intelligence', reports:'', loc:'Lagos, Nigeria', type:'Full time', closed:true,
      summary:'Bring our interior designs to life through photorealistic 3D visualisations and walkthroughs.',
      sections:[['About the role', ['Working with our design team, the 3D Visualiser turns concepts into photorealistic images and walkthroughs that help clients see and decide on their spaces before they are built.'], []],
                ['Status', ['Applications for this role are now closed. Thank you to everyone who applied. You are welcome to send your CV for future opportunities.'], []]] },
    { id:'vfx-artist', title:'VFX Artist', dept:'Design intelligence', reports:'', loc:'Lagos, Nigeria', type:'Full time', closed:true,
      summary:'Create animations, motion graphics and visual effects for our project films and presentations.',
      sections:[['About the role', ['The VFX Artist creates animations, motion graphics and visual effects that showcase our projects in films, presentations and virtual reality experiences.'], []],
                ['Status', ['Applications for this role are now closed. Thank you to everyone who applied. You are welcome to send your CV for future opportunities.'], []]] },
  ];
  let HOME_STACK = ['afreximbank', 'diageo', 'aeb', 'head-office-building', 'head-office-extension', 'takum'];
  const TESTI = [
    { q:'James Cubitt Interiors delivered excellent design, procurement and construction supervision services for our office space in Ikoyi, Lagos. Recommended for their responsiveness, commitment, and adherence to schedule and budget.', n:'Xavier Muron', c:'AFD' },
    { q:'We confidently recommend James Cubitt Interiors (JCI) for full interior design service and implementation. They successfully completed our project in 2021, meeting specifications. Our continued positive relationship reflects their commitment to quality service.', n:'Tunde Wale-Temowo', c:'NMRC' },
    { q:'They have become part of the “dream” for substantial high-profile building projects in Nigeria and, as far as we are aware, they have delivered as promised, with innovation, adding value and saving costs. Through their project management they kept so many projects on track and within or below budget, which is a major achievement in the construction industry worldwide.', n:'JD Investment', c:'' },
    { q:'James Cubitt has an outstanding reputation as a company that provides excellent services and personal attention to clients’ needs. I have truly enjoyed working with them.', n:'Thomas S.', c:'' },
  ];
  const CLIENT_LOGOS = [{"k": "cl_affrexim", "n": "Afreximbank"}, {"k": "cl_access_bank", "n": "Access Bank"}, {"k": "cl_mtn", "n": "MTN"}, {"k": "cl_diageo", "n": "Diageo"}, {"k": "cl_sterling", "n": "Sterling Bank"}, {"k": "cl_cocacola", "n": "Coca-Cola"}, {"k": "cl_jpmorgan", "n": "J.P. Morgan"}, {"k": "cl_dangote", "n": "Dangote"}, {"k": "cl_huawei", "n": "Huawei"}, {"k": "cl_ifc", "n": "IFC"}, {"k": "cl_nestle", "n": "Nestlé"}, {"k": "cl_pfizer", "n": "Pfizer"}, {"k": "cl_airtel", "n": "Airtel"}, {"k": "cl_nlng", "n": "NLNG"}, {"k": "cl_novartis", "n": "Novartis"}, {"k": "cl_reckitt", "n": "Reckitt"}, {"k": "cl_sony_music", "n": "Sony Music"}, {"k": "cl_interswitch", "n": "Interswitch"}, {"k": "cl_nbc", "n": "Nigerian Bottling Company"}, {"k": "cl_promasidor", "n": "Promasidor"}, {"k": "cl_iff", "n": "IFF"}, {"k": "cl_clickatell", "n": "Clickatell"}];
  const CLIENTS = ['Access','British Airways','Onomo','Diageo','Afreximbank','Airtel','Huawei','IFF','Novartis','Dangote','MTN','Nestlé','Pfizer','Promasidor','Coca-Cola','Reckitt','Sony Music','BAT','NBC','Stanbic Bank','NSML','IFC','Interswitch','Accor'];

  /* ---------- SMOOTH SCROLL ---------- */
  const lenis = (!reduce && window.Lenis) ? new Lenis({ lerp: .085, smoothWheel: true }) : null;
  const toTop = (immediate) => lenis ? lenis.scrollTo(0, immediate ? { immediate: true, force: true } : { duration: 1.6 }) : window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' });

  const burger = $('#burger'), links = $('#links');
  burger.setAttribute('aria-expanded', 'false');
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && links.classList.contains('open')) burger.click(); });
  burger.addEventListener('click', () => { const o = links.classList.toggle('open'); $('#nav').classList.toggle('menu', o); burger.classList.toggle('x', o); burger.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; if (lenis) o ? lenis.stop() : lenis.start(); });


  /* ---------- header menu: rolling labels, sliding highlight, mobile menu footer ---------- */
  (function navFx(){
    const links = $('#links'); if (!links) return;
    const desk = () => matchMedia('(min-width:901px)').matches;
    const pill = document.createElement('i'); pill.className = 'nav-pill no-anim'; pill.setAttribute('aria-hidden', 'true'); links.prepend(pill);
    const nesc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    let busy = false;
    function decorate(){
      if (busy) return; busy = true;
      $$(':scope > a', links).forEach((a, i) => {
        a.style.setProperty('--n', i);
        if (a.classList.contains('btn-red')) return;
        const first = a.querySelector('.lt > span'), txt = (first ? first.textContent : a.textContent).trim();
        const dec = a.querySelector('.lt'), twin = dec && dec.children[1];
        if (dec && twin && twin.textContent === txt) return;
        a.innerHTML = `<span class="lt"><span>${nesc(txt)}</span><span aria-hidden="true">${nesc(txt)}</span></span>${a.dataset.r === 'events' && (() => { try { return !evPast(); } catch (x) { return false; } })() ? '<i class="ev-dot" aria-hidden="true"></i>' : ''}`;
      });
      if (!$('.menu-foot', links)) {
        const f = document.createElement('div'); f.className = 'menu-foot';
        let ev = false; try { ev = !evPast(); } catch (x) {}
        f.innerHTML = `<div class="mf-c"><small>Say hello</small><a href="mailto:info@jamescubittinteriors.com">info@jamescubittinteriors.com</a><a href="tel:+2347045771218">+234 704 577 1218</a></div>${ev ? `<a class="mf-evt" href="#/events/${EVENT.id}"><span class="evt-badge" aria-hidden="true">dx</span><span><small>Coming in 2027</small><b>The Design Exchange</b><span>Help shape the conversation</span></span></a>` : ''}`;
        f.style.setProperty('--n', $$(':scope > a', links).length);
        links.appendChild(f);
      }
      busy = false; place();
    }
    function moveTo(a, instant){
      if (!desk() || !a) { pill.style.opacity = 0; return; }
      const r = a.getBoundingClientRect(), L = links.getBoundingClientRect();
      if (instant) pill.classList.add('no-anim');
      pill.style.width = r.width + 'px'; pill.style.transform = `translateX(${r.left - L.left}px)`; pill.style.opacity = 1;
      if (instant) requestAnimationFrame(() => requestAnimationFrame(() => pill.classList.remove('no-anim')));
    }
    const active = () => links.querySelector('a.active:not(.btn-red)');
    function place(){ moveTo(active(), pill.style.opacity !== '1'); }
    links.addEventListener('mouseover', e => { const a = e.target.closest('a:not(.btn-red)'); if (a && a.parentElement === links) moveTo(a); });
    links.addEventListener('mouseleave', () => { const a = active(); a ? moveTo(a) : (pill.style.opacity = 0); });
    new MutationObserver(muts => { if (busy) return; if (muts.some(m => m.type === 'childList' || m.type === 'characterData')) decorate(); else place(); })
      .observe(links, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class'] });
    addEventListener('resize', () => place());
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
    setTimeout(() => { decorate(); setTimeout(place, 400); }, 0);
  })();

  /* ---------- PAGE STATE ---------- */
  let P = {}, MQ = [], lastT = performance.now(), mqY = 0;
  const app = $('#app'), end = $('#end'), curtain = $('#curtain');

  const splitWords = r => $$('.fill p', r).forEach(p => p.innerHTML = p.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(' '));

  const ssImgs = (keys, alt) => { const k = [...new Set(keys.filter(Boolean))].slice(0, 5); return k.length < 2 ? `<img class="ph" data-img="${k[0]}" alt="${alt || ''}">`
    : `<div class="ph ssw" data-ss role="img" aria-label="${alt || ''}">${k.map((x, i) => `<img data-img="${x}" alt=""${i ? '' : ' class="on"'}>`).join('')}</div>`; };
  const artImgs = a => [a.hero, ...a.body.filter(b => b[0] === 'img').map(b => b[1])];
  const stackCard = (p, i) => `<a class="proj" href="#/work/${p.id}" style="--i:${i}">${ssImgs([p.hero, ...p.gallery], p.name)}<div class="t"><h3>${p.name}</h3><p>${p.tag}</p></div><small>${p.loc} · ${p.year}<br>${p.service}</small><div class="dim"></div></a>`;
  // Project films as live thumbnails. Only on jamescubittinteriors.com: the claude.ai preview blocks outside videos.
  const ytThumb = id => vidOK() ? `<div class="ytthumb" aria-hidden="true"><iframe src="https://www.youtube-nocookie.com/embed/${String(id).replace(/[^\w-]/g, '')}?autoplay=1&mute=1&loop=1&playlist=${String(id).replace(/[^\w-]/g, '')}&controls=0&playsinline=1&modestbranding=1&rel=0&disablekb=1&iv_load_policy=3" title="" tabindex="-1" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin"></iframe></div>` : '';
  document.addEventListener('load', e => { const f = e.target; if (f && f.tagName === 'IFRAME' && f.closest('.ytthumb')) f.parentElement.classList.add('on'); }, true);
  const gridCard = p => `<a class="card" href="#/work/${p.id}" data-sector="${p.sector}"><div class="img">${ssImgs([p.hero, ...p.gallery], p.name)}${p.youtube ? ytThumb(p.youtube) : ''}<span>${p.sector}</span>${p.video || p.youtube ? '<span class="vid-badge">▶ Film</span>' : ''}${p.awards && p.awards.length ? '<span class="aw-badge">Award winner</span>' : ''}${p.leed ? '<span class="leed-badge">LEED Platinum</span>' : ''}</div><h3>${p.name}</h3><p>${p.tag}${p.year ? ' · ' + p.year : ''}</p></a>`;

  function build(route){
    const [page, id] = route;
    let tpl = $('#p-' + (page || 'home'));
    let project = null;
    if (page === 'work' && id) { project = PROJECTS.find(p => p.id === (OLD_IDS[id] || id)); tpl = project ? $('#p-project') : $('#p-404'); }
    let article = null, job = null;
    if (page === 'careers' && id) { job = JOBS.find(j => j.id === id); tpl = job ? $('#p-job') : $('#p-404'); }
    if (page === 'insights' && id && !['blog','videos','webinars','research','press'].includes(id)) { article = ARTICLES.find(a => a.id === id && !a.external); tpl = article ? $('#p-article') : $('#p-404'); }
    if (!tpl) tpl = $('#p-404');
    app.innerHTML = ''; app.appendChild(tpl.content.cloneNode(true));
    try { renderEvent(app); } catch (e) { console.error(e); }
    try { renderFeedback(app); } catch (e) { console.error(e); }
    try { renderNotFound(app); } catch (e) { console.error(e); }
    cleanLinks(document); { const pr = document.getElementById('prerender'); if (pr) pr.remove(); }
    setTimeout(applySeoPage, 0); setTimeout(applySeoPage, 400);

    // fill dynamic bits
    MQ = $$('[data-marquee]', app).map(m => {
      const off = +(m.dataset.offset || 0) % CLIENT_LOGOS.length, list = [...CLIENT_LOGOS.slice(off), ...CLIENT_LOGOS.slice(0, off)];
      m.innerHTML = [...list, ...list].map(c => `<span class="lg-tile" title="${c.n}"><img src="${IMG[c.k]}" alt="${c.n}" loading="eager" decoding="async"></span>`).join('');
      const o = { el: m, x: 0, speed: 55, target: 55, dir: +(m.dataset.dir || 1), half: 0 };
      m.addEventListener('mouseenter', () => o.target = 8);
      m.addEventListener('mouseleave', () => o.target = 55);
      return o; });
    $$('[data-clients]', app).forEach(m => m.innerHTML = CLIENT_LOGOS.map(c => `<span class="lg-tile"><img src="${IMG[c.k]}" alt="${c.n}"></span>`).join(''));
    $$('[data-stack]', app).forEach(s => s.innerHTML = HOME_STACK.map(id => PROJECTS.find(p => p.id === (OLD_IDS[id] || id))).filter(Boolean).map(stackCard).join(''));
    $$('[data-svc-cards]', app).forEach(s => s.innerHTML = SERVICES.slice(0, 4).map(v => `<a class="svc" href="#/services"><img class="ph" data-img="${v.img}" alt=""><span>${v.name}</span></a>`).join(''));
    $$('[data-services]', app).forEach(s => s.innerHTML = SERVICES.map(v => `<div class="svc-row"><div class="img"><img class="ph" data-img="${v.img}" alt=""></div><div><h3>${v.name}</h3><p>${v.text}</p>${v.items.length ? `<ul>${v.items.map(i => `<li>${i}</li>`).join('')}</ul>` : ''}</div></div>`).join(''));
    const readMins = a => Math.max(3, Math.round(a.body.map(b => typeof b[1] === 'string' ? b[1] + ' ' + (typeof b[2] === 'string' ? b[2] : '') : JSON.stringify(b[1])).join(' ').split(/\s+/).length / 220));
    const postCard = a => a.external ? `<a class="post" href="${a.external}" target="_blank" rel="noopener"><div class="img"><img class="ph" data-img="${a.hero}" alt=""><span class="ext">LinkedIn ↗</span></div><span class="tag">${a.series.toUpperCase()}</span><h3>${a.title}</h3><p>${a.standfirst}</p><div class="byline">Read on LinkedIn ↗</div></a>`
      : `<a class="post" href="#/insights/${a.id}"><div class="img">${ssImgs(artImgs(a), a.title)}</div><span class="tag">${a.series.toUpperCase()}</span><h3>${a.title}</h3><p>${a.standfirst}</p><div class="byline"><img data-img="${a.author.img}" alt="">${a.author.name} · ${readMins(a)} min read</div></a>`;
    $$('[data-posts]', app).forEach(s => s.innerHTML = ARTICLES.slice(0,3).map(postCard).join(''));
    const fe = $('[data-feat]', app);
    if (fe) { const a = ARTICLES[0];
      fe.innerHTML = `<a class="feat" href="#/insights/${a.id}"><div class="img">${ssImgs(artImgs(a), a.title)}</div><div><span class="tag">FEATURED</span><h3>${a.title}</h3><p>${a.standfirst}</p><div class="byline"><img data-img="${a.author.img}" alt="">${a.author.name} · ${a.edition} · ${readMins(a)} min read</div></div></a>`;
      $('[data-posts-all]', app).innerHTML = ARTICLES.slice(1).map(postCard).join(''); }
    const tabs = $('[data-ins-tabs]', app);
    if (tabs) {
      const VIDS = [
        { t:'James Cubitt Interiors showreel', d:'Our people, our process and the spaces we create.', poster:'reel_poster', src:() => REEL, dur:'2:15' },
        { t:'IFF, Wings Tower, Lagos', d:'A walk through IFF’s office, with insights from the client.', poster:'iff_poster', src:() => window.IFFV, dur:'1:12' },
        { t:'More films on YouTube', d:'Watch project films and updates on our YouTube channel.', poster:'afx_atrium', url:'https://www.youtube.com/@jamescubittinteriors' },
      ];
      const PLAY = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 5l12 7-12 7z"/></svg>';
      $('[data-vids]', app).innerHTML = VIDS.map((v, i) => v.url
        ? `<a class="post vid-card" href="${v.url}" target="_blank" rel="noopener"><div class="img"><img class="ph" data-img="${v.poster}" alt=""><span class="play">${PLAY}</span></div><span class="tag">YOUTUBE</span><h3>${v.t}</h3><p>${v.d}</p><div class="byline">Open YouTube ↗</div></a>`
        : `<button class="post vid-card" data-vid="${i}"><div class="img"><img class="ph" data-img="${v.poster}" alt=""><span class="play">${PLAY}</span><span class="dur">${v.dur}</span></div><span class="tag">VIDEO</span><h3>${v.t}</h3><p>${v.d}</p><div class="byline">Watch now</div></button>`).join('');
      $$('[data-vid]', app).forEach(b => b.addEventListener('click', () => openVideo(VIDS[+b.dataset.vid])));
      const research = ARTICLES.filter(a => (a.cats || []).includes('research'));
      $('[data-research]', app).innerHTML = research.map(postCard).join('');
      const CATS = [['blog', 'Blog', ARTICLES.length], ['videos', 'Videos', VIDS.length], ['webinars', 'Webinars', 0], ['research', 'Research', research.length], ['press', 'Press', PRESS.length]];
      tabs.innerHTML = CATS.map(([k, n, c]) => `<button role="tab" data-cat="${k}">${n}</button>`).join('');
      const show = k => { $$('button', tabs).forEach(b => { const on = b.dataset.cat === k; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
        $$('[data-ins-panel]', app).forEach(p => p.hidden = p.dataset.insPanel !== k); setImgs(app); initSS(app); lenis && lenis.resize(); };
      $$('button', tabs).forEach(b => b.addEventListener('click', () => show(b.dataset.cat)));
      show(CATS.some(c => c[0] === id) ? id : 'blog');
    }
    if (article) {
      const a = article, set = (k, v) => { const e = $(`[data-a="${k}"]`, app); if (e) e.innerHTML = v; };
      set('series', a.series.toUpperCase()); set('title', a.title); set('standfirst', a.standfirst);
      set('byline', `<img data-img="${a.author.img}" alt="">By ${a.author.name} · ${a.edition} · ${readMins(a)} min read`);
      const h = $('[data-a="hero"]', app); h.dataset.img = a.hero; h.alt = a.heroAlt;
      const blocks = a.body.map(([t, x, y]) => t === 'p' ? `<p>${x}</p>` : t === 'h3' ? `<h3>${x}</h3>` : t === 'pull' ? `<div class="pull">${x}</div>` : t === 'close' ? `<p class="closing">${x}</p>` : t === 'callout' ? `<div class="callout"><b>${x}</b>${y}</div>` : t === 'ul' ? `<ul>${x.map(i => `<li>${i}</li>`).join('')}</ul>`
        : t === 'stats' ? `<div class="stats2">${x.map(([n, l]) => `<div><b>${n}</b><span>${l}</span></div>`).join('')}</div>`
        : t === 'offers' ? `<div class="offers">${x.map(([n, tl, li]) => `<div><h5>${n}</h5>${tl ? `<small>${tl}</small>` : '<small>&nbsp;</small>'}<ul>${li.map(i => `<li>${i}</li>`).join('')}</ul></div>`).join('')}</div>`
        : t === 'quote' ? `<blockquote>“${x}”${y ? `<cite>${y}</cite>` : ''}</blockquote>` : `<figure><div><img class="ph" data-img="${x}" alt="${y}"></div><figcaption>${y}</figcaption></figure>`).join('');
      set('body', blocks + `<div class="art-cta"><p>${a.ctaText || a.cta}</p><a href="${a.ctaHref || '#/contact'}">${a.ctaLabel || 'Talk to us ↗'}</a></div>
        <div class="share">Share <button data-copy>Copy link</button><button data-li>LinkedIn</button></div>
        ${(a.authors || [a.author]).map((au, i, arr) => `<div class="author"${i ? ' style="margin-top:0;border-top:0;padding-top:10px"' : ''}><img data-img="${au.img}" alt="${au.name}"><div><small>${arr.length > 1 ? 'ABOUT THE AUTHORS' : 'ABOUT THE AUTHOR'}</small><h4>${au.name}</h4><div class="role">${au.role}</div>${au.bio.map(b => `<p>${b}</p>`).join('')}</div></div>`).join('')}`);
      set('more', ARTICLES.filter(x => x !== a).map(postCard).join(''));
      $('[data-copy]', app).addEventListener('click', e => { const u = location.href; (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(() => e.target.textContent = 'Link copied', () => e.target.textContent = 'Copy failed'); });
      $('[data-li]', app).addEventListener('click', () => window.open('https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(location.href), '_blank', 'noopener'));
      document.title = a.title + ' — James Cubitt Interiors'; setMeta(a.standfirst);
    }
    $$('[data-awards]', app).forEach(el => el.innerHTML = AWARDS.map(a => { const href = a.id ? `#/work/${a.id}` : a.url; const tag = href ? 'a' : 'div';
      return `<${tag} class="aw"${href ? ` href="${href}"${a.url && !a.id ? ' target="_blank" rel="noopener"' : ''}` : ''}>${LAUREL}<small>${a.org}${a.prog !== '2024' ? ' · ' + a.prog : ''}</small><h3>${a.cat}</h3>${a.proj ? `<p>${a.proj}</p>` : ''}${href ? `<span class="go">${a.id ? 'View project →' : 'View award ↗'}</span>` : ''}</${tag}>`; }).join(''));
    $$('[data-press]', app).forEach(el => el.innerHTML = PRESS.map(p => `<a href="${p.url}" target="_blank" rel="noopener"><small>${p.src}</small><h3>${p.title}</h3><span>Read on ${p.src} ↗</span></a>`).join(''));
    const jl = $('[data-jobs]', app);
    const jobCard = j => `<a class="job${j.closed ? ' closed' : ''}" href="#/careers/${j.id}"><div><h3>${j.title}</h3><p>${j.summary}</p></div><div class="jm">${j.closed ? '<span class="cl">Closed</span>' : ''}<span>${j.dept}</span><span>${j.loc}</span><span>${j.type}</span></div><span class="go">${j.closed ? 'View role' : 'View role →'}</span></a>`;
    if (jl) { const openJ = JOBS.filter(j => !j.closed), closedJ = JOBS.filter(j => j.closed); jl.innerHTML = openJ.map(jobCard).join('') + (closedJ.length ? `</div><div class="jobs jobs-closed"><h3 class="lbl">Closed roles</h3>${closedJ.map(jobCard).join('')}` : '');
      const _unused = JOBS.map(j => `<a class="job" href="#/careers/${j.id}"><div><h3>${j.title}</h3><p>${j.summary}</p></div><div class="jm"><span>${j.dept}</span><span>${j.loc}</span><span>${j.type}</span></div><span class="go">View role →</span></a>`).join('');
      const oc = JOBS.filter(j => !j.closed).length; $('[data-jobcount]', app).textContent = oc === 1 ? '1 open position' : oc + ' open positions'; }
    if (job) {
      const mail = `mailto:vacancies@jamescubittinteriors.com?subject=${encodeURIComponent('Application: ' + job.title)}`;
      $('[data-j="title"]', app).textContent = job.title; if (job.closed) { const tg = $('.hero .tag', app); if (tg) tg.textContent = 'Closed'; } $('[data-j="summary"]', app).textContent = job.summary;
      $('[data-j="body"]', app).innerHTML = job.sections.map(([h, ps, li]) => `<h3>${h}</h3>${ps.map(p => `<p>${p}</p>`).join('')}${li.length ? `<ul>${li.map(i => `<li>${i}</li>`).join('')}</ul>` : ''}`).join('');
      $('[data-j="meta"]', app).innerHTML = `<dl><div><dt>Department</dt><dd>${job.dept}</dd></div>${job.reports ? `<div><dt>Reports to</dt><dd>${job.reports}</dd></div>` : ''}<div><dt>Location</dt><dd>${job.loc}</dd></div><div><dt>Employment type</dt><dd>${job.type}</dd></div></dl>${job.closed ? `<div class="job-closed-note">Applications closed</div><a class="btn-ghost dk" style="display:flex;justify-content:center;width:100%;padding:12px 0" href="mailto:vacancies@jamescubittinteriors.com?subject=${encodeURIComponent('CV for future roles')}">Send your CV for future roles ↗</a>` : `<a class="btn-red" href="${mail}">Apply now ↗</a><small>Send your CV to vacancies@jamescubittinteriors.com</small>`}`;
      document.title = job.title + ' — Careers at James Cubitt Interiors'; setMeta(job.title + ', ' + job.loc + ' (' + job.type.toLowerCase() + '). ' + job.summary);
    }
    // awards animation
    const awIO = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; e.target.classList.add('in'); awIO.unobserve(e.target);
        $$('[data-count]', e.target).forEach(el => { const end = +el.dataset.count, t0 = performance.now(), d = reduce ? 0 : 1400;
          const st = n => { const k = d ? Math.min(1, (n - t0) / d) : 1; el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(st); }; requestAnimationFrame(st); });
      }), { threshold: .2 });
    $$('.aw-band, .rec-logos', app).forEach(el => awIO.observe(el));
    $$('.aw', app).forEach((el, i) => { el.style.transitionDelay = (i % 4) * .08 + 's'; awIO.observe(el); });
    const ptf = $('#ptForm', app);
    $$('[data-goform]', app).forEach(b => b.addEventListener('click', e => { e.preventDefault(); const t = $('#ptFormWrap', app); if (lenis) lenis.scrollTo(t, { offset: -80, duration: 1.4 }); else t.scrollIntoView({ behavior: 'smooth' }); }));
    if (ptf) ptf.addEventListener('submit', async e => { e.preventDefault(); ptf.classList.add('tried'); const d = new FormData(ptf), cats = d.getAll('cat');
      let err = $('.err-msg', ptf); if (!err) { err = document.createElement('p'); err.className = 'err-msg'; err.setAttribute('role', 'alert'); ptf.querySelector('button').before(err); }
      const miss = ['company', 'address', 'name', 'email', 'phone'].filter(k => !String(d.get(k) || '').trim());
      if (miss.length || !ptf.email.checkValidity()) { err.textContent = 'Please complete all required fields with a valid email address.'; (ptf[miss[0]] || ptf.email).focus(); return; }
      if (!cats.length) { err.textContent = 'Please choose at least one category that describes what you offer.'; return; }
      if (!d.get('consent')) { err.textContent = 'Please tick the confirmation box to continue.'; return; }
      err.textContent = '';
      const L = (k, v) => v ? k + ': ' + v + '\n' : '';
      const body = 'VENDOR REGISTRATION\n\n' + L('Company', d.get('company')) + L('Registration number', d.get('reg')) + L('Address', d.get('address')) + L('Website', d.get('website')) + L('Years in business', d.get('years'))
        + '\nCONTACT\n' + L('Name', d.get('name')) + L('Job title', d.get('title')) + L('Email', d.get('email')) + L('Phone', d.get('phone'))
        + '\nCATEGORIES\n' + cats.map(c => '- ' + c).join('\n') + '\n' + (d.get('offer') ? '\nPRODUCTS / SERVICES\n' + d.get('offer') + '\n' : '') + (d.get('refs') ? '\nREFERENCES\n' + d.get('refs') + '\n' : '')
        + '\n(Company profile and certificates attached)';
      let online = await sendEnquiry({ kind: 'vendor', name: String(d.get('name') || ''), company: String(d.get('company') || ''), email: String(d.get('email') || ''), phone: String(d.get('phone') || ''), subject: 'Vendor registration: ' + d.get('company'), message: String(d.get('offer') || ''), details: { 'Registration number': d.get('reg') || '', 'Address': d.get('address') || '', 'Website': d.get('website') || '', 'Years in business': d.get('years') || '', 'Job title': d.get('title') || '', 'Categories': cats, 'References': d.get('refs') || '' } });
      const vMail = `mailto:info@jamescubittinteriors.com?subject=${encodeURIComponent('Vendor registration: ' + d.get('company'))}&body=${encodeURIComponent(body)}`;
      if (!online && FORM_DEMO()) online = true;
      const w = $('#ptFormWrap', app); w.querySelector('form').insertAdjacentHTML('beforebegin', `<div class="pt-done" role="status"><h3>Thank you, ${String(d.get('name')).split(' ')[0].replace(/[<>&"]/g, '')}.</h3><p>${online ? 'Your registration has been sent to our procurement team. We’ll review it and contact you when a project fits your offer. We may ask for your company profile and certificates.' : `We couldn’t send your registration just now. ${mailLink(vMail, 'Send it to us by email instead')}; your details are already filled in.`}</p></div>`); ptf.reset(); ptf.classList.remove('tried'); });
    const ts = $('[data-testi]', app);
    if (ts) { const st = $('.testi-stage', ts), dots = $('.testi-dots', ts); let ti = 0, tt;
      st.innerHTML = TESTI.map((t, i) => `<figure class="tq${i ? '' : ' on'}"><span class="mk" aria-hidden="true">“</span><div><blockquote>${t.q}</blockquote><cite>${t.n}${t.c ? ` <span>· ${t.c}</span>` : ''}</cite></div></figure>`).join('');
      dots.innerHTML = TESTI.map((t, i) => `<button aria-label="Testimonial ${i + 1}"${i ? '' : ' class="on"'}></button>`).join('');
      const go = n => { const qs = $$('.tq', st), ds = $$('button', dots); const c = qs[ti]; ti = (n + qs.length) % qs.length;
        c.classList.remove('on'); c.classList.add('out'); setTimeout(() => c.classList.remove('out'), 900); qs[ti].classList.add('on'); ds.forEach((d, i) => d.classList.toggle('on', i === ti)); restart(); };
      const restart = () => { clearInterval(tt); if (!reduce) tt = setInterval(() => { if (!document.hidden) go(ti + 1); }, 7000); };
      $('[data-tprev]', ts).addEventListener('click', () => go(ti - 1)); $('[data-tnext]', ts).addEventListener('click', () => go(ti + 1));
      $$('button', dots).forEach((d, i) => d.addEventListener('click', () => go(i)));
      let sx = null; st.addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true }); st.addEventListener('touchend', e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) go(ti + (dx < 0 ? 1 : -1)); sx = null; });
      window.__testiT && clearInterval(window.__testiT); restart(); window.__testiT = tt; }
    const grid = $('[data-grid]', app);
    if (grid) {
      grid.innerHTML = PROJECTS.map(gridCard).join('');
      const sectors = ['All', 'Workplace', 'Hospitality', 'Residential', 'Retail'];
      const f = $('[data-filters]', app);
      f.innerHTML = sectors.map((s,i) => `<button class="${i ? '' : 'on'}" data-s="${s}">${s}</button>`).join('');
      f.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
        $$('button', f).forEach(x => x.classList.toggle('on', x === b));
        $$('.card', grid).forEach(c => c.classList.toggle('off', b.dataset.s !== 'All' && c.dataset.sector !== b.dataset.s));
        lenis && lenis.resize(); });
    }
    if (project) {
      $$('[data-f="name"]', app).forEach(e => e.textContent = project.name);
      ['tag','client','service','loc','year','duration'].forEach(k => $$(`[data-f="${k}"]`, app).forEach(e => e.textContent = project[k]));
      const h = $('[data-f="hero"]', app); h.dataset.img = project.hero; h.alt = project.name;
      const keys = [project.hero, ...project.gallery].slice(0, 5); if (keys.length > 1) { h.outerHTML = ssImgs(keys, project.name); $('.bleed', app).insertAdjacentHTML('beforeend', `<div class="ss-dots" aria-hidden="true">${keys.map((k, i) => `<i${i ? '' : ' class="on"'}></i>`).join('')}</div>`); }
      if (!project.duration) $('[data-dur]', app).remove();
      if (project.leed) { const lb = document.createElement('div'); lb.className = 'proj-award leed'; lb.innerHTML = LEAF + `<div><b>LEED Platinum certified</b><span>First in Nigeria · Second in West Africa · 19th in Africa (USGBC, 2025)</span></div>`; $('.meta', app).after(lb); }
      if (project.awards.length) { const b = document.createElement('div'); b.className = 'proj-award'; b.innerHTML = LAUREL + `<div><b>Award winner</b><span>${project.awards.map(a => a.cat + ', ' + a.prog).join(' · ')}</span></div>`; $('.meta', app).after(b); }
      $$('.meta > div', app).forEach(d => { const v = d.querySelector('span'); if (v && !v.textContent.trim()) d.remove(); });
      renderStory($('[data-f="text"]', app), project.text);
      if (project.youtube) { const yid = String(project.youtube).replace(/[^\w-]/g, ''); $('[data-f="gallery"]', app).insertAdjacentHTML('beforebegin', `<section class="yt-film"><div class="yt-copy"><small>Project film</small><h3>See ${project.name} come to life</h3><p>A short film of the finished space.</p><a class="btn-red" href="https://youtube.com/shorts/${yid}" target="_blank" rel="noopener">Watch on YouTube ↗</a></div><div class="yt-frame">${vidOK() ? `<iframe src="https://www.youtube-nocookie.com/embed/${yid}?rel=0&playsinline=1&modestbranding=1" title="${project.name} project film" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>` : `<a class="yt-poster" href="https://youtube.com/shorts/${yid}" target="_blank" rel="noopener" aria-label="Play the ${project.name} film on YouTube"><img data-img="${project.hero}" alt=""><span class="yt-play" aria-hidden="true"><svg viewBox="0 0 24 24" width="30" height="30"><path d="M8 5v14l11-7z"/></svg></span></a>`}</div></section>`); }
      { const ci = $('img[data-img="' + project.hero + '"]', app); if (ci && ci.parentElement && ci.parentElement.classList.contains('bleed') && ['tg_cover'].includes(project.hero)) ci.parentElement.classList.add('portrait-cover'); }
      $('[data-f="gallery"]', app).innerHTML = project.gallery.map(g => `<div><img class="ph" data-img="${g}" alt="${project.name}"></div>`).join('');
      const nx = PROJECTS[(PROJECTS.indexOf(project) + 1) % PROJECTS.length], n = $('[data-f="next"]', app);
      const i0 = PROJECTS.indexOf(project), pv = PROJECTS[(i0 - 1 + PROJECTS.length) % PROJECTS.length], num = String((i0 + 1) % PROJECTS.length + 1).padStart(2, '0');
      n.innerHTML = `<div class="next-top"><span>Next project</span><a href="#/work">All projects →</a></div>
        <a class="next-card" href="#/work/${nx.id}">
          <div class="nc-text"><small>${nx.sector}</small><h2>${nx.name}</h2><p>${nx.tag}</p><p class="nc-meta">${nx.loc} · ${nx.year}</p><span class="nc-btn">View project <i>→</i></span></div>
          <div class="nc-media"><div class="nc-img">${ssImgs([nx.hero, ...nx.gallery], nx.name)}</div>
            <div class="nc-thumbs" style="grid-template-columns:repeat(${Math.min(3, nx.gallery.length)},1fr)">${nx.gallery.slice(0, 3).map(g => `<div><img class="ph" data-img="${g}" alt=""></div>`).join('')}</div></div>
        </a>
        <div class="next-foot"><a href="#/work/${pv.id}">← Previous: ${pv.name}</a><a href="#/work/${nx.id}">Next: ${nx.name} →</a></div>`;
      if (project.video && window[project.video]) {
        const sec = $('.bleed', app);
        sec.innerHTML = `<video class="ph" autoplay muted loop playsinline preload="auto" disablepictureinpicture></video>
          <div class="reel-ui"><button data-sound aria-label="Turn sound on"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 9h4l5-4v14l-5-4H4z"/><path class="w1" d="M17 9l4 6M21 9l-4 6"/></svg><span>Sound on</span></button>
          <button data-play aria-label="Pause video"><svg viewBox="0 0 24 24" fill="currentColor"><rect class="pa" x="6" y="5" width="4" height="14"/><rect class="pa" x="14" y="5" width="4" height="14"/><path class="pl" d="M7 5l12 7-12 7z" style="display:none"/></svg></button></div>
          <div class="reel-bar"><i></i></div>`;
        const v = $('video', sec), snd = $('[data-sound]', sec), pl = $('[data-play]', sec), bar = $('.reel-bar i', sec);
        const key = '__url_' + project.video, src = window[project.video];
        if (!window[key]) { try { const bin = atob(src.split(',')[1]); const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); window[key] = URL.createObjectURL(new Blob([u], { type: 'video/mp4' })); } catch (e) { window[key] = src; } }
        v.poster = IMG.iff_poster; v.muted = true; v.defaultMuted = true; v.src = window[key];
        v.addEventListener('error', () => { if (v.src !== src) v.src = src; }, { once: true });
        let paused = reduce;
        const setPlay = on => { $$('.pa', pl).forEach(x => x.style.display = on ? '' : 'none'); $('.pl', pl).style.display = on ? 'none' : ''; pl.setAttribute('aria-label', on ? 'Pause video' : 'Play video'); };
        const tryPlay = () => { if (!paused) v.play().catch(() => {}); };
        v.addEventListener('canplay', tryPlay); setTimeout(tryPlay, 200);
        ['scroll', 'touchstart', 'pointerdown'].forEach(ev => window.addEventListener(ev, tryPlay, { passive: true, once: true }));
        new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) tryPlay(); else v.pause(); }), { threshold: .2 }).observe(sec);
        v.addEventListener('play', () => setPlay(true)); v.addEventListener('pause', () => setPlay(false));
        v.addEventListener('timeupdate', () => bar.style.width = (v.currentTime / (v.duration || 1) * 100) + '%');
        pl.addEventListener('click', () => { if (v.paused) { paused = false; v.play().catch(() => {}); } else { paused = true; v.pause(); } });
        snd.addEventListener('click', () => { v.muted = !v.muted; if (!v.muted && v.paused) { paused = false; v.play().catch(() => {}); }
          $('span', snd).textContent = v.muted ? 'Sound on' : 'Sound off'; $('.w1', snd).style.display = v.muted ? '' : 'none'; });
        if (reduce) setPlay(false);
      }
      document.title = project.name + ' — James Cubitt Interiors'; setMeta(storyLead(project.text) ? `${project.name}, ${project.loc || 'Nigeria'}: ${storyLead(project.text)}` : `${project.name}: ${project.service ? project.service.toLowerCase() : 'interior design'} by James Cubitt Interiors${project.loc ? ', ' + project.loc : ''}${project.year ? ' (' + project.year + ')' : ''}.`);
    } else if (!article && !job) {
      document.title = !page ? 'James Cubitt Interiors | Interior Architects in Lagos, Nigeria' : ({ about:'About', services:'Interior Design Services', work:'Interior Design Projects', insights:'Research & Insights', contact:'Contact', recognition:'Press', privacy:'Privacy and cookies', events:'The Design Exchange 2027: Coming soon', feedback:'Client satisfaction form', careers:'Careers', partner:'Partner with us', start:'Start a project' }[page] || 'Interior architects') + ' — James Cubitt Interiors';
      setMeta({ about:'About James Cubitt Interiors: interior architects in Lagos, part of the James Cubitt group with over 60 years of West African design experience.', services:'Interior design, workplace strategy, FF&E sourcing and procurement, wellness assessment, 3D visualisation and lighting design for commercial spaces in Nigeria.', work:'Portfolio of office, headquarters, banking, retail and hospitality interiors by James Cubitt Interiors across Nigeria, Ghana and Côte d’Ivoire.', events:'The Design Exchange by James Cubitt Interiors returns in 2027. Tell us what you want to hear and help shape the conversation. Date to be announced, Lagos.', privacy:'Privacy and cookies at James Cubitt Interiors: what personal data we collect, why, who we share it with, how long we keep it and your rights under the Nigeria Data Protection Act.', start:'Start a project with James Cubitt Interiors: answer a few quick questions about your space and our team will be in touch within two working days.', partner:'Partner with James Cubitt Interiors: register as a furniture, lighting, finishes or fit-out supplier for commercial interior projects in Nigeria and West Africa.', careers:'Join James Cubitt Interiors: a team of designers, architects and strategists creating timeless design that improves people’s lives. Open roles for interior architects, designers, strategists and commercial professionals.', recognition:'Press coverage of James Cubitt Interiors in BusinessDay, THISDAY and The Guardian Nigeria.', insights:'Insights on workplace design, well-being and interior architecture from the James Cubitt Interiors team.', contact:'Contact James Cubitt Interiors, 8th Floor, Leadway Marble House, Lagos. Email info@jamescubittinteriors.com or call +234 704 577 1218.' }[page] || 'Interior architects in Lagos, Nigeria, designing offices, headquarters, hospitality and homes across West Africa that improve wellbeing and performance.');
    }
    if (LANG === 'fr') { tr(app); const fb = $('.art-body, .job-body', app); if (fb) fb.insertAdjacentHTML('afterbegin', '<p class="fr-note">Ce contenu est disponible en anglais uniquement.</p>'); }
    splitWords(app); setImgs(app);
    end.classList.toggle('no-cta', page === 'contact' || page === 'start');
    $$('.links a[data-r]').forEach(a => a.classList.toggle('active', a.dataset.r === (page || '')));

    // per-page refs
    P = {
      fills: $$('.fill', app).map(b => ({ el: b, words: $$('.w', b) })),
      bleeds: $$('[data-parallax]', app).map(s => ({ s, img: $('.ph', s) })),
      projs: $$('.proj', app),
      hero: $('.hero', app),
      caption: $('[data-caption]', app),
      article: $('.art-body', app),
      reel: $('[data-reel]', app),
      pins: $$('[data-pin]', app),
    };
    clearInterval(window.__rotT);
    const rot = $('[data-rot]', app);
    if (rot && !reduce) { const ws = $$('.rw', rot); let ri = 0;
      window.__rotT = setInterval(() => { if (document.hidden) return; const cur = ws[ri]; ri = (ri + 1) % ws.length; const nx = ws[ri];
        cur.classList.remove('on'); cur.classList.add('out'); nx.classList.remove('out'); nx.classList.add('on');
        setTimeout(() => cur.classList.remove('out'), 950); }, 2600); }
    initMosaic($('[data-mosaic]', app));
    initStartForm();
    initSS(app);
    const film = $('[data-film]', app);
    if (film && window.IFFV) {
      const v = $('video', film), snd = $('[data-sound]', film), pl = $('[data-play]', film), bar = $('.reel-bar i', film), big = $('[data-film-play]', film);
      if (!window.__url_IFFV) { try { const bin = atob(IFFV.split(',')[1]); const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); window.__url_IFFV = URL.createObjectURL(new Blob([u], { type: 'video/mp4' })); } catch (e) { window.__url_IFFV = IFFV; } }
      v.poster = IMG.iff_poster; v.muted = true; v.defaultMuted = true; v.src = window.__url_IFFV;
      v.addEventListener('error', () => { if (v.src !== IFFV) v.src = IFFV; }, { once: true });
      let stopped = reduce;
      const setPlay = on => { $$('.pa', pl).forEach(x => x.style.display = on ? '' : 'none'); $('.pl', pl).style.display = on ? 'none' : ''; pl.setAttribute('aria-label', on ? 'Pause video' : 'Play video'); };
      const setSound = () => { $('span', snd).textContent = v.muted ? 'Sound on' : 'Sound off'; $('.w1', snd).style.display = v.muted ? '' : 'none'; snd.setAttribute('aria-label', v.muted ? 'Turn sound on' : 'Turn sound off'); };
      const tryPlay = () => { if (!stopped) v.play().catch(() => {}); };
      v.addEventListener('canplay', tryPlay); setTimeout(tryPlay, 200);
      ['scroll', 'touchstart', 'pointerdown'].forEach(ev => window.addEventListener(ev, tryPlay, { passive: true, once: true }));
      new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) tryPlay(); else v.pause(); }), { threshold: .2 }).observe(film);
      v.addEventListener('play', () => setPlay(true)); v.addEventListener('pause', () => setPlay(false));
      v.addEventListener('timeupdate', () => bar.style.width = (v.currentTime / (v.duration || 1) * 100) + '%');
      big && big.addEventListener('click', () => { stopped = false; v.currentTime = 0; v.muted = false; film.classList.add('playing'); setSound(); v.play().catch(() => {}); });
      pl.addEventListener('click', () => { if (v.paused) { stopped = false; v.play().catch(() => {}); } else { stopped = true; v.pause(); } });
      snd.addEventListener('click', () => { v.muted = !v.muted; setSound(); if (!v.muted && v.paused) { stopped = false; v.play().catch(() => {}); } });
      if (reduce) setPlay(false);
    }
    const reel = $('[data-reel]', app);
    if (reel) {
      const v = $('video', reel), snd = $('[data-sound]', reel), pl = $('[data-play]', reel), bar = $('.reel-bar i', reel);
      v.poster = IMG.reel_poster;
      if (!window.__reelUrl) { try { const bin = atob(REEL.split(',')[1]); const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); window.__reelUrl = URL.createObjectURL(new Blob([u], { type: 'video/mp4' })); } catch (e) { window.__reelUrl = REEL; } }
      v.muted = true; v.defaultMuted = true; v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
      const HV = window.HERO_VIDEOS, home = reel.closest('.home-hero');
      const blobify = u => { if (!/^data:/.test(u)) return u; window.__hvBlobs = window.__hvBlobs || {}; if (window.__hvBlobs[u.length]) return window.__hvBlobs[u.length]; try { const bin = atob(u.split(',')[1]); const a = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i); return (window.__hvBlobs[u.length] = URL.createObjectURL(new Blob([a], { type: 'video/mp4' }))); } catch (e) { return u; } };
      if (home && HV) {
        // Phones get the portrait Afreximbank film; laptops and PCs play the JCI films one after another
        const mob = matchMedia('(max-width:760px), (max-width:1024px) and (orientation:portrait)').matches;
        const list = (mob ? [HV.mobile] : HV.desktop).filter(Boolean); let hi = 0;
        if (mob ? HV.mposter : HV.dposter) v.poster = mob ? HV.mposter : HV.dposter;
        v.loop = list.length < 2; if (list.length > 1) { v.removeAttribute('loop'); v.addEventListener('ended', () => { hi = (hi + 1) % list.length; v.src = blobify(list[hi]); v.play().catch(() => {}); }); }
        v.src = blobify(list[0]);
      } else v.src = window.__reelUrl;
      const tryPlay = () => { if (userPaused) return; const r = reel.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) { if (!v.muted && !v.__userSound) v.muted = true; v.play().catch(() => {}); } };
      v.addEventListener('loadeddata', tryPlay); v.addEventListener('canplay', tryPlay);
      ['scroll', 'touchstart', 'pointerdown', 'keydown'].forEach(ev => window.addEventListener(ev, tryPlay, { passive: true, once: true }));
      setTimeout(tryPlay, 300);
      v.addEventListener('error', () => { if (v.src !== REEL) v.src = REEL; }, { once: true });
      const setPlay = on => { $$('.pa', pl).forEach(x => x.style.display = on ? '' : 'none'); $('.pl', pl).style.display = on ? 'none' : ''; pl.setAttribute('aria-label', on ? 'Pause video' : 'Play video'); };
      let userPaused = reduce;
      new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !userPaused) v.play().catch(() => {}); else v.pause(); }), { threshold: .25 }).observe(reel);
      v.addEventListener('play', () => setPlay(true)); v.addEventListener('pause', () => setPlay(false));
      v.addEventListener('timeupdate', () => bar.style.width = (v.currentTime / (v.duration || 1) * 100) + '%');
      pl.addEventListener('click', () => { if (v.paused) { userPaused = false; v.play().catch(() => {}); } else { userPaused = true; v.pause(); } });
      snd.addEventListener('click', () => { v.muted = !v.muted; v.__userSound = !v.muted; if (!v.muted && v.paused) { userPaused = false; v.play().catch(() => {}); }
        $('span', snd).textContent = v.muted ? 'Sound on' : 'Sound off'; snd.setAttribute('aria-label', v.muted ? 'Turn sound on' : 'Turn sound off'); $('.w1', snd).style.display = v.muted ? '' : 'none'; });
      if (reduce) setPlay(false);
    }
    const form = $('#enq', app);
    if (form) form.addEventListener('submit', async e => {
      e.preventDefault(); const d = new FormData(form);
      if (d.get('hp')) { form.reset(); $('#enqNote').textContent = L('Thank you. Your enquiry has been sent, and we’ll be in touch shortly.'); return; }
      const sb = form.querySelector('button[type=submit]'); sb.disabled = true;
      const ok = await sendEnquiry({ kind: 'project', name: String(d.get('name') || ''), company: String(d.get('company') || ''), email: String(d.get('email') || ''), phone: String(d.get('phone') || ''), subject: 'Project enquiry: ' + d.get('type'), message: String(d.get('msg') || ''), details: { 'Project type': d.get('type') } });
      sb.disabled = false;
      if (ok || FORM_DEMO()) { form.reset(); $('#enqNote').textContent = L('Thank you. Your enquiry has been sent, and we’ll be in touch shortly.'); return; }
      const body = `Name: ${d.get('name')}\nCompany: ${d.get('company')}\nEmail: ${d.get('email')}\nPhone: ${d.get('phone')}\nProject type: ${d.get('type')}\n\n${d.get('msg')}`;
      $('#enqNote').innerHTML = `We couldn’t send that just now. ${mailLink(`mailto:info@jamescubittinteriors.com?subject=${encodeURIComponent('Project enquiry: ' + d.get('type'))}&body=${encodeURIComponent(body)}`, 'Send it by email instead')}; your message is already filled in.`;
    });
    app.classList.remove('ready');
    requestAnimationFrame(() => requestAnimationFrame(() => app.classList.add('ready')));
  }

  /* ---------- clean addresses (jamescubittinteriors.com/about/ instead of /#/about) ---------- */
  const CLEAN = !!window.JCI_CLEAN_URLS && /^https?:$/.test(location.protocol) && !!(window.history && history.pushState);
  const PATH_OUT = { work: 'projects', recognition: 'press' }, PATH_IN = { projects: 'work', press: 'recognition' };
  const toClean = h => { const parts = String(h || '').replace(/^#?\/?/, '').split(/[?#]/)[0].split('/').filter(Boolean); if (!parts.length) return '/'; parts[0] = PATH_OUT[parts[0]] || parts[0]; return '/' + parts.join('/') + '/'; };
  const routeStr = () => { if (!CLEAN) return location.hash.replace(/^#\/?/, ''); const parts = location.pathname.split('/').filter(Boolean).map(decodeURIComponent); if (parts[0] === 'index.html') parts.shift(); if (parts.length) parts[0] = PATH_IN[parts[0]] || parts[0]; return parts.join('/'); };
  const cleanLinks = root => { if (!CLEAN) return; (root || document).querySelectorAll('a[href^="#/"]').forEach(a => { a.setAttribute('href', toClean(a.getAttribute('href'))); }); };
  if (CLEAN && /^#\//.test(location.hash)) history.replaceState(null, '', toClean(location.hash));
  if (CLEAN) { let ct = 0; new MutationObserver(() => { clearTimeout(ct); ct = setTimeout(() => cleanLinks(document), 60); }).observe(document.documentElement, { childList: true, subtree: true }); }
  function applySeoPage(){ if (CLEAN && window.SEO_PAGES) { const sp = window.SEO_PAGES[location.pathname] || window.SEO_PAGES[location.pathname.replace(/\/?$/, '/')]; if (sp) { const [pk, pid] = routeStr().split('/'); const o = !pid && typeof SITE_SEO === 'object' && SITE_SEO ? SITE_SEO[pk || 'home'] : null; const T = (o && o.title) || sp.t, D = (o && o.description) || sp.d; document.title = T; [['meta[name="description"]', D], ['meta[property="og:description"]', D], ['meta[name="twitter:description"]', D], ['meta[property="og:title"]', T], ['meta[name="twitter:title"]', T]].forEach(([q, v]) => { const m = document.querySelector(q); if (m && v) m.setAttribute('content', v); }); } } }
  /* ---------- ROUTER ---------- */
  const parse = () => (routeStr() || '').split('/').filter(Boolean);
  let first = true, busy = false;
  function navigate(){
    const route = parse();
    links.classList.remove('open'); $('#nav').classList.remove('menu'); burger.classList.remove('x'); burger.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; lenis && lenis.start();
    if (first) { first = false; build(route); toTop(true); reveal(); return; }
    if (busy) return; busy = true;
    curtain.className = 'curtain'; curtain.getBoundingClientRect();
    curtain.classList.add('cover');
    setTimeout(() => { build(route); toTop(true); lenis && lenis.resize(); reveal(); busy = false; }, reduce ? 0 : 600);
  }
  function reveal(){ setTimeout(() => { curtain.classList.remove('cover'); curtain.classList.add('leave'); }, 120); }
  window.addEventListener('hashchange', () => { if (CLEAN && /^#\//.test(location.hash)) { history.replaceState(null, '', toClean(location.hash)); } navigate(); });
  window.addEventListener('popstate', () => { if (CLEAN) navigate(); });
  document.addEventListener('click', e => {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[href]'); if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
    const href = a.getAttribute('href');
    if (!CLEAN) { if (/^#\//.test(href) && href === location.hash) { e.preventDefault(); toTop(); } return; }
    let path = null;
    if (/^#\//.test(href)) path = toClean(href);
    else if (/^\/(?!\/)/.test(href) && !/^\/(staff|assets|events\/design-exchange-2026)\b/.test(href) && !/\.[a-z0-9]{2,5}$/i.test(href.split(/[?#]/)[0])) path = href.split('#')[0];
    if (!path) return;
    e.preventDefault();
    if (path === location.pathname) { toTop(); return; }
    history.pushState(null, '', path); navigate();
  });


  const FR = {
    'Privacy and cookies':'Confidentialité et cookies','Privacy settings':'Paramètres de confidentialité',
    'Start a project →':'Démarrer un projet →',
    'Thank you. Your enquiry has been sent, and we’ll be in touch shortly.':'Merci. Votre demande a bien été envoyée et nous vous recontacterons rapidement.','Thank you, you’re subscribed. Check your inbox for a confirmation.':'Merci, vous êtes abonné. Un e-mail de confirmation vous attend dans votre boîte de réception.',
    'Staff portal ↗':'Espace collaborateurs ↗','Client portal':'Espace client','Chat on WhatsApp':'Discuter sur WhatsApp',
    'Press.':'Presse.','Press publications':'Publications presse','Coverage of our people, projects and ideas.':'La couverture médiatique de nos équipes, projets et idées.','Hotel interiors':'Intérieurs hôteliers',
    'How We Do It.':'Notre méthode.','Our approach puts people at the heart of the experience.':'Notre approche place l’humain au cœur de l’expérience.','Our approach':'Notre approche',
    'Our integrated services are the foundation of our approach. Together with our clients, we blend diverse perspectives, disciplines and technologies to shape people-centric experiences. Through this blend of creativity and technical expertise, we continue to push the boundaries of meaningful design.':'Nos services intégrés sont le fondement de notre approche. Avec nos clients, nous associons des perspectives, des disciplines et des technologies variées pour façonner des expériences centrées sur l’humain. Grâce à ce mélange de créativité et d’expertise technique, nous continuons à repousser les limites d’un design porteur de sens.',
    'Research & Insights':'Recherche et publications','Research & Insights.':'Recherche et publications.','Careers':'Carrières','Careers.':'Carrières.',
    'What people are saying.':'Ce que disent nos clients.','Previous testimonial':'Témoignage précédent','Next testimonial':'Témoignage suivant',
    'you':'vous','experience.':'vivez l’expérience.','thrive.':'vous épanouissez.','connect.':'vous retrouvez.','belong.':'vous sentez chez vous.','perform.':'performez.',
    'We are a team of creative, innovative and committed professionals devoted to redefining spatial experiences through interior architecture and design. Our team of professionals comprises interior architects, designers and strategists.':'Nous sommes une équipe de professionnels créatifs, innovants et engagés, déterminés à redéfinir l’expérience spatiale grâce à l’architecture et au design d’intérieur. Notre équipe réunit des architectes d’intérieur, des designers et des stratèges.',
    'With over a decade in practice, JCI leverages the James Cubitt brand and its affiliates, boasting over 60 years of West African and 180 years of global design experience. This connection keeps us immersed in profound insights across the built environment industry, encompassing ongoing conversations, innovations, design trends and technology applications on both international and local fronts.':'Forte de plus de dix ans de pratique, JCI s’appuie sur la marque James Cubitt et ses affiliés, qui cumulent plus de 60 ans d’expérience en Afrique de l’Ouest et 180 ans d’expérience mondiale du design. Ce lien nous maintient au cœur des réflexions du secteur du cadre bâti : débats, innovations, tendances du design et applications technologiques, à l’échelle internationale comme locale.',
    'With our collective experience in the industry, we’ve navigated various design challenges through our projects. This extensive background empowers us to prioritise meticulous and effective design practices, solutions and products.':'Grâce à notre expérience collective, nous avons relevé de nombreux défis de conception au fil de nos projets. Ce parcours nous permet de privilégier des pratiques, des solutions et des produits de design rigoureux et efficaces.',
    'Informed by our industry expertise, our ethos revolves around the belief that a good design solution should hold significance for its users. With this principle at the core of our service, JCI consistently strives to craft spaces that foster movement, offer memorable journeys and uphold respect for both users and the environment.':'Forts de notre expertise, nous sommes convaincus qu’une bonne solution de design doit avoir du sens pour ses utilisateurs. Avec ce principe au cœur de notre service, JCI s’attache à créer des espaces qui favorisent le mouvement, offrent des parcours mémorables et respectent à la fois les utilisateurs et l’environnement.',
    'Elevated Serenity':'Sérénité élevée','Timeless Haven':'Havre intemporel','Contemporary Living':'Vivre contemporain','Design fit-out':'Conception et aménagement','Interior design consultancy':'Conseil en design d’intérieur','Private residence':'Résidence privée','Private':'Privé',
    'LEED Platinum':'LEED Platinum','LEED Platinum certified':'Certifié LEED Platinum','Project milestone':'Étape clé du projet',
    'Afreximbank African Trade Centre, Abuja: the first LEED Platinum building in Nigeria':'Afreximbank African Trade Centre, Abuja : le premier bâtiment certifié LEED Platinum au Nigéria',
    'Certified by the U.S. Green Building Council in 2025. Second in West Africa and 19th in Africa to reach LEED Platinum.':'Certifié par l’U.S. Green Building Council en 2025. Deuxième en Afrique de l’Ouest et 19e en Afrique à atteindre le niveau LEED Platinum.',
    'First in Nigeria · Second in West Africa · 19th in Africa (USGBC, 2025)':'Premier au Nigéria · Deuxième en Afrique de l’Ouest · 19e en Afrique (USGBC, 2025)',
    'Closed roles':'Postes clôturés','Closed':'Clôturé','Applications closed':'Candidatures closes','This role is no longer accepting applications.':'Ce poste n’accepte plus de candidatures.','Send your CV for future roles ↗':'Envoyer votre CV pour de futurs postes ↗',
    '3D Visualiser':'Visualiseur 3D','VFX Artist':'Artiste VFX','Design intelligence':'Intelligence du design','View role':'Voir le poste',
    'Bring our interior designs to life through photorealistic 3D visualisations and walkthroughs.':'Donner vie à nos projets d’intérieur grâce à des visualisations 3D et des visites photoréalistes.',
    'Create animations, motion graphics and visual effects for our project films and presentations.':'Créer des animations, du motion design et des effets visuels pour nos films de projets et nos présentations.',
    // navigation & chrome
    'Home':'Accueil','About':'À propos','Services':'Services','Work':'Projets','Insights':'Publications','Join Us':'Rejoignez-nous','Contact':'Contact',
    'Start a project ↗':'Démarrer un projet ↗','Auto':'Auto','Day':'Jour','Night':'Nuit','Email us':'Écrivez-nous','Email us ↗':'Écrivez-nous ↗',
    'Sound on':'Son activé','Sound off':'Son coupé','Back to top':'Haut de page',
    // hero
    'Improving':'Améliorer','well-being':'le bien-être','productivity':'la productivité','collaboration':'la collaboration','culture':'la culture','experiences':'les expériences',
    'through interior design.':'grâce au design d’intérieur.','Improving well-being through interior design.':'Améliorer le bien-être grâce au design d’intérieur.',
    'This is JCI':'Voici JCI','Why we work':'Pourquoi nous travaillons','Who we are':'Qui nous sommes','How we do it':'Notre méthode',
    'We are interior architects: a team of designers and strategists redefining how commercial interiors feel to the people who use them.':'Nous sommes des architectes d’intérieur : une équipe de designers et de stratèges qui redéfinit la manière dont les espaces commerciaux sont vécus par celles et ceux qui les utilisent.',
    'We offer innovative design services, tailored to transform commercial interiors from workplaces, healthcare to educational, retail spaces, and hospitality projects.':'Nous proposons des services de design innovants, conçus pour transformer les intérieurs commerciaux : bureaux, santé, éducation, commerce et hôtellerie.',
    'With over a decade in practice, JCI leverages the James Cubitt brand and its affiliates, boasting over 60 years of West African and 180 years of global design experience. This connection keeps us immersed in profound insights across the built environment industry, encompassing ongoing conversations, innovations, design trends, and technology applications on both international and local fronts.':'Forte de plus de dix ans de pratique, JCI s’appuie sur la marque James Cubitt et ses affiliés, qui cumulent plus de 60 ans d’expérience en Afrique de l’Ouest et 180 ans d’expérience mondiale du design. Ce lien nous maintient au cœur des réflexions du secteur du cadre bâti : débats, innovations, tendances du design et applications technologiques, à l’échelle internationale comme locale.',
    // home sections
    'Trusted by leading organisations across Africa and the world':'La confiance d’organisations de premier plan en Afrique et dans le monde',
    'Award-winning interiors.':'Des intérieurs primés.','Recognised by the International Property Awards and MEA Markets.':'Récompensés par les International Property Awards et MEA Markets.',
    'Awards won':'Prix remportés','Africa & Arabia Property Awards 2022–2023':'Africa & Arabia Property Awards 2022–2023','MEA Markets awards 2024':'Prix MEA Markets 2024','See our recognition':'Voir nos distinctions',
    'We specialise in Commercial, High-rise, Hospitality, Workplace and Residential.':'Nous sommes spécialisés dans le commercial, les tours, l’hôtellerie, les bureaux et le résidentiel.',
    'Explore our services':'Découvrir nos services','IFF, Wings Tower, Lagos':'IFF, Wings Tower, Lagos',
    'Our Work.':'Nos projets.','See all projects':'Voir tous les projets','Insights.':'Publications.',
    'Thought leadership from the JCI team on design, wellbeing and the spaces we live and work in.':'Les réflexions de l’équipe JCI sur le design, le bien-être et les espaces où nous vivons et travaillons.',
    'Read all insights':'Lire toutes les publications','FEATURED':'À LA UNE',
    // CTA & footer
    'Got a project':'Un projet','in mind?':'en tête ?',
    "Whether it's a Workplace, Hospitality, Residential or Retail project, tell us about it and we'll take it from first strategy to handover.":'Qu’il s’agisse de bureaux, d’hôtellerie, de résidentiel ou de commerce, parlez-nous de votre projet : nous l’accompagnons de la stratégie initiale jusqu’à la livraison.',
    'Partner with us':'Devenir partenaire','Stay in the loop.':'Restez informé.','Drop your email to receive JCI insights, project launches and event updates.':'Laissez votre e-mail pour recevoir nos publications, nos nouveaux projets et nos événements.',
    'Email address':'Adresse e-mail','Your email address':'Votre adresse e-mail','Subscribe':'S’abonner','Subscribe →':'S’abonner →',
    'We are interior architects, improving well-being through interior design.':'Nous sommes des architectes d’intérieur qui améliorent le bien-être grâce au design d’intérieur.',
    'Company':'Entreprise','About us':'À propos','Our work':'Nos projets','Awards & press':'Prix et presse','Explore':'Explorer','Projects':'Projets','Get in touch':'Nous contacter',
    '8th Floor, Leadway Marble House, Lagos':'8e étage, Leadway Marble House, Lagos','Events':'Événements','Upcoming event':'Événement à venir','Say hello':'Écrivez-nous','Register now →':'S’inscrire →','Add to calendar':'Ajouter au calendrier','Share':'Partager','Save the date':'Réservez la date','© 2026 James Cubitt Interiors':'© 2026 James Cubitt Interiors',
    // about
    'We design,':'Nous concevons,','you experience.':'vous vivez l’expérience.',
    'We are a team of creative, innovative and driven interior architects, designers and strategists committed to redefining spatial experience in the built environment.':'Nous sommes une équipe d’architectes d’intérieur, de designers et de stratèges créatifs, innovants et engagés, déterminés à redéfinir l’expérience spatiale dans le cadre bâti.',
    'We create spaces that harmonise with the building as a whole, while giving people a memorable journey that encourages movement through each individual space.':'Nous créons des espaces en harmonie avec l’ensemble du bâtiment, offrant un parcours mémorable qui invite au mouvement à travers chaque espace.',
    'The buildings where we live, work, learn and relax profoundly impact our health, well-being and productivity.':'Les bâtiments où nous vivons, travaillons, apprenons et nous détendons influencent profondément notre santé, notre bien-être et notre productivité.',
    "We strive to deliver a service defined by excellence, reflected both in the quality of our buildings and in how we meet our clients' needs, always with a focus on high standards and timeless elegance.":'Nous nous efforçons d’offrir un service d’excellence, visible dans la qualité de nos réalisations comme dans notre manière de répondre aux besoins de nos clients, avec une exigence constante et une élégance intemporelle.',
    'What we do':'Ce que nous faisons',
    'We offer design services tailored to transform commercial interiors, from workplaces and healthcare to educational, retail and hospitality projects.':'Nous proposons des services de design sur mesure pour transformer les intérieurs commerciaux : bureaux, santé, éducation, commerce et hôtellerie.',
    'Our connection to the wider James Cubitt group keeps us close to the conversations, innovations, design trends and technology shaping the built environment, both internationally and at home.':'Notre lien avec le groupe James Cubitt nous rapproche des débats, des innovations, des tendances et des technologies qui façonnent le cadre bâti, ici comme à l’international.',
    'Our collective experience has taken us through a wide range of design challenges, and that background lets us prioritise careful, effective design practice, solutions and products.':'Notre expérience collective nous a confrontés à des défis très variés, ce qui nous permet de privilégier des pratiques, des solutions et des produits rigoureux et efficaces.',
    'We work through leadership and strategic partnerships with trusted partners who share our aim of creating meaningful impact, shaping spaces that create experiences and anticipate the future.':'Nous travaillons avec des partenaires de confiance qui partagent notre ambition d’un impact concret, pour façonner des espaces qui créent des expériences et anticipent l’avenir.',
    'Wellness':'Bien-être','Spaces that support the health and comfort of the people in them.':'Des espaces qui favorisent la santé et le confort de leurs occupants.',
    'Innovation':'Innovation','Every brief is a chance to find a better way for a space to work.':'Chaque projet est l’occasion de trouver une meilleure façon de faire fonctionner un espace.',
    'Commitment':'Engagement','We stay with each project, and each client, through to handover.':'Nous accompagnons chaque projet et chaque client jusqu’à la livraison.',
    'Empathy':'Empathie','We design from the point of view of the people who will use the space.':'Nous concevons du point de vue de celles et ceux qui utiliseront l’espace.',
    'Clientele.':'Nos clients.','Some of the organisations we and the wider James Cubitt group have worked with.':'Quelques-unes des organisations avec lesquelles nous et le groupe James Cubitt avons travaillé.',
    // services
    'From first strategy':'De la stratégie initiale','to the finished room.':'à l’espace achevé.',
    'Eight services that can be taken on their own or combined into one complete project, from research and strategy through to sourcing, installation and lighting.':'Huit services, disponibles séparément ou réunis en un projet complet, de la recherche et la stratégie jusqu’à l’approvisionnement, l’installation et l’éclairage.',
    'Design':'Design','Workplace strategy':'Stratégie des espaces de travail','Residential design':'Design résidentiel','Homes designed around the way you live, from layout and finishes to furniture, art and lighting, delivered with the same care as our commercial work.':'Des maisons conçues autour de votre façon de vivre, de l’agencement et des finitions au mobilier, à l’art et à l’éclairage, réalisées avec le même soin que nos projets commerciaux.','Space planning':'Aménagement de l’espace','Finishes and joinery':'Finitions et menuiserie','Furniture, art and styling':'Mobilier, art et stylisme','Wellness assessment and correction':'Évaluation et correction du bien-être','Experiential projects':'Projets expérientiels',
    'Design intelligence':'Intelligence du design','Project monitoring and reporting':'Suivi de projet et reporting','FF&E':'Mobilier et équipements (FF&E)','Lighting design':'Conception lumière',
    'Interior architecture and design taken from first research through to a fully developed design.':'Architecture et design d’intérieur, de la recherche initiale jusqu’à la conception aboutie.',
    'Research':'Recherche','Programming and conceptualisation':'Programmation et conceptualisation','Design development':'Développement du design',
    'We assess how your space is used today and plan how it should work for your organisation tomorrow.':'Nous analysons l’usage actuel de vos espaces et planifions leur fonctionnement futur pour votre organisation.',
    'Space assessment':'Évaluation des espaces','Space programming':'Programmation des espaces','Space standard advisory':'Conseil en normes d’espace',
    'We assess current and future interiors against best practice and industry metrics for wellness and sustainability, identify where they fall short, and recommend the right corrections.':'Nous évaluons les intérieurs actuels et futurs au regard des meilleures pratiques et des indicateurs de bien-être et de durabilité, identifions leurs lacunes et recommandons les corrections adaptées.',
    'Spaces that carry your brand, helping visitors and staff understand where they are and who you are.':'Des espaces qui portent votre marque et aident visiteurs et collaborateurs à savoir où ils sont et qui vous êtes.',
    'Brand strategy':'Stratégie de marque','Wayfinding and signage':'Orientation et signalétique','Brand identity guidelines':'Chartes d’identité de marque',
    'See and walk through your space before it is built, so decisions are made with confidence.':'Visualisez et parcourez votre espace avant sa construction pour décider en toute confiance.',
    '3D visualisation':'Visualisation 3D','Virtual reality':'Réalité virtuelle',
    'We track progress on site and report back to you, so you always know where your project stands.':'Nous suivons l’avancement sur site et vous rendons compte, pour que vous sachiez toujours où en est votre projet.',
    'Furniture, fixtures and equipment specified, sourced and installed so the finished space matches the design.':'Mobilier, aménagements et équipements spécifiés, approvisionnés et installés pour que l’espace fini corresponde au design.',
    'Sourcing':'Approvisionnement','Procurement':'Achats','Installation':'Installation',
    'Lighting planned as part of the interior, for atmosphere, comfort and the way each space is used.':'Un éclairage pensé avec l’intérieur, pour l’ambiance, le confort et l’usage de chaque espace.',
    'Mid to high-end commercial interiors, across four main sectors.':'Des intérieurs commerciaux de moyen à haut de gamme, dans quatre grands secteurs.',
    'Workplace':'Bureaux','Retail':'Commerce','Hospitality':'Hôtellerie','Residential':'Résidentiel','Healthcare':'Santé','Education':'Éducation','Other':'Autre','All':'Tous',
    // work
    'What We Do.':'Ce que nous faisons.','We design transformative workplaces and experiences that realise a brighter future for people, businesses, brands and our planet.':'Nous concevons des espaces de travail et des expériences transformateurs qui bâtissent un avenir meilleur pour les personnes, les entreprises, les marques et notre planète.',
    'Award winner':'Projet primé','▶ Film':'▶ Film','Interior design':'Design d’intérieur','Fit-out':'Aménagement','Design and build':'Conception-réalisation','Design consultancy':'Conseil en design',
    'Design consultancy and sourcing':'Conseil en design et approvisionnement','Interior design, sourcing and procurement':'Design d’intérieur, approvisionnement et achats','Interior design and sourcing':'Design d’intérieur et approvisionnement',
    'Space optimisation, design and build':'Optimisation des espaces, conception-réalisation','Workplace interior':'Aménagement de bureaux',
    'Trade Centre, Bold Legacy':'Trade Centre, un héritage audacieux','Refined Heritage':'Héritage raffiné','Rooted Serenity':'Sérénité enracinée','Serene Functionality':'Fonctionnalité sereine','Calm Sophistication':'Sophistication sereine','Polished Simplicity':'Simplicité soignée','Prestige Journey':'Parcours de prestige',
    'Lagos, Nigeria':'Lagos, Nigéria','Abuja, Nigeria':'Abuja, Nigéria','Port Harcourt, Nigeria':'Port Harcourt, Nigéria','Accra, Ghana':'Accra, Ghana','Côte d’Ivoire':'Côte d’Ivoire',
    'CLIENT':'CLIENT','SERVICES':'SERVICES','LOCATION':'LIEU','YEAR':'ANNÉE','DURATION':'DURÉE',
    'Planning something similar?':'Un projet similaire ?','Tell us about your space and we’ll take it from first strategy to handover.':'Parlez-nous de votre espace : nous l’accompagnons de la stratégie initiale jusqu’à la livraison.',
    'Next project':'Projet suivant','All projects →':'Tous les projets →','View project':'Voir le projet','View project →':'Voir le projet →',
    // insights
    'Incubitt is our thought leadership series: practical thinking from the JCI team on interior design, wellbeing and the way Nigerians live and work.':'Incubitt est notre série de réflexions : la vision concrète de l’équipe JCI sur le design d’intérieur, le bien-être et la façon dont les Nigérians vivent et travaillent.',
    'Blog':'Blog','Videos':'Vidéos','Webinars':'Webinaires','Press':'Presse','VIDEO':'VIDÉO','Watch now':'Regarder','Open YouTube ↗':'Ouvrir YouTube ↗','Read on LinkedIn ↗':'Lire sur LinkedIn ↗',
    'James Cubitt Interiors showreel':'Showreel James Cubitt Interiors','Our people, our process and the spaces we create.':'Nos équipes, notre méthode et les espaces que nous créons.',
    'A walk through IFF’s office, with insights from the client.':'Visite des bureaux d’IFF, avec le regard du client.','More films on YouTube':'Plus de films sur YouTube','Watch project films and updates on our YouTube channel.':'Retrouvez nos films de projets et nos actualités sur notre chaîne YouTube.',
    'Webinars are coming soon.':'Les webinaires arrivent bientôt.',
    'We’re preparing live sessions with our designers and strategists on workplace design, well-being and the future of commercial interiors. Subscribe to our newsletter in the footer or follow us to be the first to know.':'Nous préparons des sessions en direct avec nos designers et stratèges sur le design des espaces de travail, le bien-être et l’avenir des intérieurs commerciaux. Abonnez-vous à notre newsletter en bas de page ou suivez-nous pour être informé en premier.',
    'Follow on LinkedIn ↗':'Suivre sur LinkedIn ↗','Subscribe on YouTube ↗':'S’abonner sur YouTube ↗','See our awards →':'Voir nos prix →','More insights':'Autres publications','Talk to us ↗':'Parlons-en ↗','Share':'Partager','Copy link':'Copier le lien',
    'ABOUT THE AUTHOR':'À PROPOS DE L’AUTEUR','ABOUT THE AUTHORS':'À PROPOS DES AUTEURS',
    // recognition
    'Recognition.':'Distinctions.','Awards for our work and coverage of our people, projects and ideas.':'Les prix récompensant notre travail et la couverture médiatique de nos équipes, projets et idées.',
    'Awards':'Prix','Eight wins across the International Property Awards and MEA Markets.':'Huit distinctions aux International Property Awards et aux MEA Markets.',
    'Office Interior, Nigeria':'Aménagement de bureaux, Nigéria','Mixed Use Architecture, Nigeria':'Architecture mixte, Nigéria','Office Architecture, Nigeria':'Architecture de bureaux, Nigéria','Commercial High Rise Architecture, Nigeria':'Architecture de tours commerciales, Nigéria',
    'Best Bespoke Commercial Interior Design Studio 2024 – Nigeria':'Meilleur studio de design d’intérieur commercial sur mesure 2024 – Nigéria','Hospitality Construction Excellence Award 2024':'Prix d’excellence en construction hôtelière 2024',
    'View award ↗':'Voir le prix ↗','In the press':'Dans la presse',
    // join us
    'Join Us.':'Rejoignez-nous.','Our teams consist of designers, architects and strategists with different strengths, viewpoints and backgrounds.':'Nos équipes réunissent des designers, des architectes et des stratèges aux forces, points de vue et parcours variés.',
    'We’re building a global practice of like-minded professionals who are passionate about design: well executed, timeless, powerful design that improves people’s lives. Together, we work collaboratively through all phases of a project to create and implement a seamless, integrated solution.':'Nous construisons une agence mondiale de professionnels partageant la même passion du design : un design bien exécuté, intemporel et puissant, qui améliore la vie des gens. Ensemble, nous collaborons à chaque phase d’un projet pour créer et mettre en œuvre une solution fluide et intégrée.',
    'Giving back through mentorship.':'Transmettre grâce au mentorat.',
    'Everyone deserves access to guidance, but finding the right mentor, someone who supports you through your early mistakes and growth, isn’t always easy. At James Cubitt Interiors, we’re committed to changing that.':'Chacun mérite d’être accompagné, mais trouver le bon mentor, quelqu’un qui vous soutient dans vos premières erreurs et votre progression, n’est pas toujours facile. Chez James Cubitt Interiors, nous voulons changer cela.',
    'We’re offering a':'Nous offrons un','free 3-week mentorship':'mentorat gratuit de 3 semaines','to':'à','3 women in interior design and architecture':'3 femmes en design d’intérieur et en architecture',
    'who are ready to grow, learn and be guided by experienced professionals. If you’re a student or early-career professional looking for direction and real industry insight, this is for you.':'prêtes à progresser, à apprendre et à être guidées par des professionnelles expérimentées. Si vous êtes étudiante ou en début de carrière et cherchez une orientation et un vrai regard sur le métier, ce programme est pour vous.',
    'Our senior female leaders are ready to mentor. We’re ready to invest in you.':'Nos dirigeantes sont prêtes à vous accompagner. Nous sommes prêts à investir en vous.',
    'Apply for mentorship ↗':'Postuler au mentorat ↗','Read: Kay Sargent session':'Lire : la session avec Kay Sargent','women':'femmes','weeks':'semaines','Free':'Gratuit','mentorship':'mentorat',
    'Open roles':'Postes ouverts','1 open position':'1 poste ouvert','2 open positions':'2 postes ouverts','View role →':'Voir le poste →',
    'Key Account Manager':'Responsable grands comptes','Convert qualified opportunities into revenue and manage client relationships to drive repeat business and account growth.':'Transformer les opportunités qualifiées en chiffre d’affaires et gérer la relation client pour fidéliser et développer les comptes.',
    'Commercial / Sales':'Commercial / Ventes','Full time':'Temps plein','Internships':'Stages','We want to get to know our future peers and colleagues.':'Nous voulons rencontrer nos futurs pairs et collègues.','Students & graduates':'Étudiants et jeunes diplômés','Internship':'Stage',
    'Don’t see the right role?':'Vous ne trouvez pas le bon poste ?','We’re always glad to hear from talented people. Send your CV and a short note about what you’d like to do.':'Nous sommes toujours ravis d’échanger avec des talents. Envoyez votre CV et quelques mots sur ce que vous aimeriez faire.','Send your CV ↗':'Envoyer votre CV ↗',
    'OPEN ROLE':'POSTE OUVERT','Department':'Service','Reports to':'Rattachement','Location':'Lieu','Employment type':'Type de contrat','Apply now ↗':'Postuler ↗',
    // partner
    'Partner with us.':'Devenez partenaire.','We work with trusted manufacturers, suppliers and specialist contractors to deliver commercial interiors across Nigeria and West Africa. If you share our standards, we’d like to hear from you.':'Nous travaillons avec des fabricants, fournisseurs et entreprises spécialisées de confiance pour réaliser des intérieurs commerciaux au Nigéria et en Afrique de l’Ouest. Si vous partagez nos exigences, nous serions ravis d’échanger avec vous.',
    'Register as a partner ↓':'S’inscrire comme partenaire ↓','Who we work with':'Avec qui nous travaillons','Through our FF&E service we source, procure and install furniture, fixtures and equipment for every project.':'Grâce à notre service FF&E, nous sélectionnons, achetons et installons le mobilier, les aménagements et les équipements de chaque projet.',
    'Furniture manufacturers and dealers':'Fabricants et distributeurs de mobilier','Lighting':'Éclairage','Flooring and carpet':'Sols et moquettes','Joinery and fit-out contractors':'Menuiserie et entreprises d’aménagement','Acoustic panels, wall finishes and graphics':'Panneaux acoustiques, revêtements muraux et graphisme','Glazing and partitions':'Vitrages et cloisons','Mechanical, electrical and AV specialists':'Spécialistes CVC, électricité et audiovisuel','Artwork, planting and accessories':'Œuvres d’art, végétalisation et accessoires',
    'What we look for':'Ce que nous recherchons','Our clients rely on us to balance budget, timeline, durability and warranties. Our partners help us deliver on that promise.':'Nos clients comptent sur nous pour concilier budget, délais, durabilité et garanties. Nos partenaires nous aident à tenir cette promesse.',
    'Quality that lasts':'Une qualité durable','Products and workmanship built for busy commercial spaces, specified to perform for years.':'Des produits et une exécution conçus pour des espaces commerciaux très fréquentés, pensés pour durer des années.',
    'Reliable delivery':'Des livraisons fiables','Clear lead times and dependable timelines, so projects open on schedule.':'Des délais clairs et tenus, pour des projets livrés à temps.',
    'Warranties and support':'Garanties et assistance','Transparent warranties and responsive after-sales care for our clients.':'Des garanties transparentes et un service après-vente réactif pour nos clients.',
    'Responsible choices':'Des choix responsables','Materials and practices that support well-being, sustainability and circularity.':'Des matériaux et des pratiques au service du bien-être, de la durabilité et de la circularité.',
    'How it works':'Comment ça marche','Register':'Inscription','Share your company details, product or service categories and references using the form below.':'Renseignez votre entreprise, vos catégories de produits ou services et vos références dans le formulaire ci-dessous.',
    'Review':'Évaluation','Our sourcing and procurement team reviews your profile against our standards.':'Notre équipe achats évalue votre profil au regard de nos exigences.',
    'Collaborate':'Collaboration','When a project fits your offer, we’ll be in touch to discuss specifications, pricing and timelines.':'Lorsqu’un projet correspond à votre offre, nous vous contactons pour discuter des spécifications, des prix et des délais.',
    'Vendor registration':'Inscription fournisseur','Tell us about your company. Fields marked * are required.':'Présentez votre entreprise. Les champs marqués * sont obligatoires.',
    'Company details':'Entreprise','Company name *':'Nom de l’entreprise *','CAC / registration number':'Numéro d’immatriculation (CAC)','Company address *':'Adresse de l’entreprise *','Website':'Site web','Years in business':'Années d’activité',
    'Select':'Sélectionner','Less than 2 years':'Moins de 2 ans','2–5 years':'2 à 5 ans','5–10 years':'5 à 10 ans','More than 10 years':'Plus de 10 ans',
    'Contact person':'Personne à contacter','Full name *':'Nom complet *','Job title':'Fonction','Email *':'E-mail *','Phone *':'Téléphone *','What you offer *':'Votre offre *',
    'Products, brands or services':'Produits, marques ou services','Recent projects or clients':'Projets ou clients récents',
    'I confirm the information is accurate and agree to James Cubitt Interiors storing these details to assess our company as a partner. *':'Je confirme l’exactitude de ces informations et accepte que James Cubitt Interiors les conserve pour évaluer notre entreprise en tant que partenaire. *',
    'Submit registration':'Envoyer l’inscription','Your registration goes straight to our procurement team.':'Votre inscription est transmise directement à notre équipe achats.',
    'Brands you represent, products you manufacture or services you provide':'Marques représentées, produits fabriqués ou services proposés','Two or three recent projects or client references':'Deux ou trois projets récents ou références clients',
    // contact
    'Contact us.':'Contactez-nous.','Tell us about your project.':'Parlez-nous de votre projet.','Share a few details and our team will get back to you to arrange a first conversation.':'Partagez quelques informations et notre équipe vous recontactera pour un premier échange.',
    'EMAIL':'E-MAIL','PHONE':'TÉLÉPHONE','WEBSITE':'SITE WEB','OFFICE ADDRESS':'ADRESSE','FOLLOW US':'SUIVEZ-NOUS','PARTNER WITH US':'DEVENIR PARTENAIRE','Become a vendor or partner':'Devenir fournisseur ou partenaire',
    'Name':'Nom','Email':'E-mail','Phone':'Téléphone','Project type':'Type de projet','About the project':'À propos du projet','Send enquiry':'Envoyer la demande',
    'Your enquiry goes straight to our team.':'Votre demande est transmise directement à notre équipe.','Location, size, timeline and anything else we should know':'Lieu, surface, calendrier et toute autre information utile',
    'Frequently asked questions':'Questions fréquentes',
    'What does James Cubitt Interiors do?':'Que fait James Cubitt Interiors ?',
    'We are interior architects. Our services cover design, workplace strategy, design management, sourcing and procurement (FF&E), wellness assessment and correction, experiential and brand projects, design intelligence (3D visualisation and virtual reality), project monitoring and lighting design.':'Nous sommes des architectes d’intérieur. Nos services couvrent le design, la stratégie des espaces de travail, la gestion du design, l’approvisionnement et les achats (FF&E), l’évaluation et la correction du bien-être, les projets expérientiels et de marque, l’intelligence du design (visualisation 3D et réalité virtuelle), le suivi de projet et la conception lumière.',
    'Which sectors do you work in?':'Dans quels secteurs intervenez-vous ?','We specialise in commercial, high-rise, hospitality, workplace and residential interiors, including corporate headquarters, banks, offices, retail stores, hotels and lounges.':'Nous sommes spécialisés dans les intérieurs commerciaux, les tours, l’hôtellerie, les bureaux et le résidentiel : sièges sociaux, banques, bureaux, boutiques, hôtels et salons.',
    'Where do you work?':'Où intervenez-vous ?','We are based at the 8th Floor, Leadway Marble House, Lagos, and have delivered projects across Nigeria, including Lagos, Abuja and Port Harcourt, as well as in Ghana and Côte d’Ivoire.':'Nous sommes basés au 8e étage de Leadway Marble House, à Lagos, et avons réalisé des projets dans tout le Nigéria, notamment à Lagos, Abuja et Port Harcourt, ainsi qu’au Ghana et en Côte d’Ivoire.',
    'How long does an office fit-out take?':'Combien de temps dure un aménagement de bureaux ?','It depends on size and scope. Recent projects in our portfolio have taken from around six months for a single office floor to two years for a full headquarters.':'Cela dépend de la taille et du périmètre. Nos projets récents ont duré d’environ six mois pour un plateau de bureaux à deux ans pour un siège complet.',
    'Can we see our space before it is built?':'Peut-on voir notre espace avant sa construction ?','Yes. Through our design intelligence service we create 3D visualisations and virtual reality walkthroughs, so you can review the space and make decisions with confidence before construction starts.':'Oui. Grâce à notre service d’intelligence du design, nous créons des visualisations 3D et des visites en réalité virtuelle pour que vous puissiez valider l’espace et décider en toute confiance avant le début des travaux.',
    'How do we start a project with you?':'Comment démarrer un projet avec vous ?','Share a few details through our project form, email info@jamescubittinteriors.com or call +234 704 577 1218. We will arrange a first conversation about your space, goals and timeline.':'Partagez quelques informations via notre formulaire de projet, écrivez à info@jamescubittinteriors.com ou appelez le +234 704 577 1218. Nous organiserons un premier échange sur votre espace, vos objectifs et votre calendrier.',
    // messages
    'Please enter a valid email address.':'Veuillez saisir une adresse e-mail valide.','Please tick the box to agree before subscribing.':'Veuillez cocher la case pour accepter avant de vous abonner.','Thank you! Your email app has opened. Press send to confirm your subscription.':'Merci ! Votre messagerie s’est ouverte. Appuyez sur Envoyer pour confirmer votre abonnement.',
    'Good evening: night mode is on':'Bonsoir : le mode nuit est activé','Good morning: day mode is on':'Bonjour : le mode jour est activé','Night mode':'Mode nuit','Day mode':'Mode jour',
    'Chat with us':'Discutons','Close video':'Fermer la vidéo',
  };
  let LANG = 'en'; try { LANG = localStorage.getItem('jci-lang') === 'fr' ? 'fr' : 'en'; } catch (e) {}
  const L = s => (LANG === 'fr' && FR[s]) || s;
  const trKey = t => t.replace(/\s+/g, ' ').trim();
  const trSeg = k => { if (FR[k]) return FR[k]; const p = k.replace(/– present$/, '– aujourd’hui').replace(/– ongoing$/, '– en cours'); return p !== k ? p : null; };
  const trText = k => { const d = trSeg(k); if (d) return d; if (k.includes(' · ')) { const parts = k.split(' · '); const out = parts.map(x => trSeg(x) || x); if (out.join(' · ') !== k) return out.join(' · '); } return null; };
  const TR_SKIP = 'script,style,template,.testi-stage,.art-body,.job-body,.marquee,.clients,.aw-tick,.press h3,.post h3,.post p,.feat h3,.feat p,.art-head h1,.art-head .stand,.cols';
  function tr(root){
    if (LANG !== 'fr' || !root) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement && !n.parentElement.closest(TR_SKIP) && n.textContent.trim() ? 1 : 2 });
    const list = []; let n; while ((n = w.nextNode())) list.push(n);
    list.forEach(n => { const v = trText(trKey(n.textContent)); if (v) { if (n.__en == null) n.__en = n.textContent; n.textContent = n.textContent.replace(n.textContent.trim(), v); } });
    root.querySelectorAll('[placeholder],[data-label],[aria-label]').forEach(e => ['placeholder', 'data-label', 'aria-label'].forEach(a => { const v = e.getAttribute(a); if (!v) return; const t = FR[trKey(v)]; if (t) { if (!e.hasAttribute('data-en-' + a)) e.setAttribute('data-en-' + a, v); e.setAttribute(a, t); } }));
  }
  function untr(root){
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) if (n.__en != null) { n.textContent = n.__en; n.__en = null; }
    root.querySelectorAll('[data-en-placeholder],[data-en-data-label],[data-en-aria-label]').forEach(e => ['placeholder', 'data-label', 'aria-label'].forEach(a => { if (e.hasAttribute('data-en-' + a)) { e.setAttribute(a, e.getAttribute('data-en-' + a)); e.removeAttribute('data-en-' + a); } }));
  }
  const langBtn = $('#langBtn');
  function setLangUI(){ document.documentElement.lang = LANG; langBtn.textContent = LANG === 'fr' ? 'EN' : 'FR'; langBtn.setAttribute('aria-label', LANG === 'fr' ? 'View the site in English' : 'Voir le site en français'); }
  function chrome(){ untr(document.body); if (LANG === 'fr') [...document.body.children].forEach(el => { if (el.id !== 'app') tr(el); }); }
  langBtn.addEventListener('click', () => { LANG = LANG === 'fr' ? 'en' : 'fr'; try { localStorage.setItem('jci-lang', LANG); } catch (e) {}
    setLangUI(); chrome(); build(parse()); lenis && lenis.resize(); typeof applyMode === 'function' && applyMode(false); });
  /* ---------- DAY / NIGHT (follows the visitor's local time) ---------- */
  const modeBtn = $('#modeBtn'), modeLbl = $('#modeLbl');
  const toast = document.createElement('div'); toast.className = 'mode-toast'; toast.setAttribute('role', 'status'); document.body.appendChild(toast);
  let pref = 'auto'; try { const sv = JSON.parse(localStorage.getItem('jci-mode2') || 'null'); if (sv && Date.now() - sv.t < 12 * 3600e3) pref = sv.p; } catch (e) {}
  const timeMode = () => { const h = new Date().getHours(); return (h >= 6 && h < 19) ? 'day' : 'night'; };
  let toastT;
  function applyMode(announce){
    const m = pref === 'auto' ? timeMode() : pref, root = document.documentElement, prev = root.dataset.mode;
    root.dataset.mode = m;
    modeLbl.textContent = L(pref === 'auto' ? 'Auto' : (m === 'night' ? 'Night' : 'Day'));
    modeBtn.setAttribute('aria-label', 'Colour mode: ' + (pref === 'auto' ? 'automatic, currently ' + m : m) + '. Click to change.');
    let tc = document.querySelector('meta[name="theme-color"]'); if (!tc) { tc = document.createElement('meta'); tc.name = 'theme-color'; document.head.appendChild(tc); } tc.content = m === 'night' ? '#0d0d0d' : '#f7f6f4';
    if (announce || (prev && prev !== m)) { toast.textContent = L(pref === 'auto' ? (m === 'night' ? 'Good evening: night mode is on' : 'Good morning: day mode is on') : (m === 'night' ? 'Night mode' : 'Day mode')); toast.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove('show'), 2200); }
  }
  modeBtn.addEventListener('click', () => { const cur = document.documentElement.dataset.mode, opp = cur === 'night' ? 'day' : 'night';
    pref = pref === 'auto' ? opp : (pref === timeMode() ? 'auto' : (pref === opp ? 'auto' : opp));
    try { localStorage.setItem('jci-mode2', JSON.stringify({ p: pref, t: Date.now() })); } catch (e) {} applyMode(true); });
  applyMode(false);
  setInterval(() => { if (pref === 'auto') applyMode(false); }, 60000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && pref === 'auto') applyMode(false); });

  // newsletter
  // Website forms save straight into the staff portal when JCI_SUPABASE is configured (on jamescubittinteriors.com).
  // Anywhere else they fall back to opening the visitor's email app.
  async function sendEnquiry(row){
    const c = window.JCI_SUPABASE; if (!c || !c.url || !c.key) return false;
    try { const r = await fetch(c.url.replace(/\/$/, '') + '/rest/v1/enquiries', { method: 'POST', headers: { apikey: c.key, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify({ ...row, source_page: location.href.slice(0, 300) }) }); window.__enqErr = ''; if (!r.ok) { try { const j = await r.json(); window.__enqErr = String(j.message || '').slice(0, 200); } catch (x) {} } return r.ok; } catch (e) { window.__enqErr = ''; return false; }
  }
  const nf = $('#newsForm'), nmsg = $('#newsMsg');
  if (nf) nf.addEventListener('submit', async e => { e.preventDefault(); const em = $('#newsEmail').value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)) { nmsg.textContent = L('Please enter a valid email address.'); nmsg.className = 'news-msg err'; return; }
    if (!$('#newsConsent').checked) { nmsg.textContent = L('Please tick the box to agree before subscribing.'); nmsg.className = 'news-msg err'; return; }
    if (await sendEnquiry({ kind: 'newsletter', email: em }) || FORM_DEMO()) { nmsg.className = 'news-msg'; nmsg.textContent = L('Thank you, you’re subscribed. Check your inbox for a confirmation.'); nf.reset(); return; }
    nmsg.className = 'news-msg err'; nmsg.innerHTML = `We couldn’t subscribe you just now. ${mailLink(`mailto:info@jamescubittinteriors.com?subject=${encodeURIComponent('Newsletter subscription')}&body=${encodeURIComponent('Please add ' + em + ' to the James Cubitt Interiors newsletter.')}`, 'Subscribe by email instead')}.`; });

  function setMeta(desc){ const set = (sel, attr, v) => { const m = document.querySelector(sel); if (m) m.setAttribute(attr, v); };
    { const [pk, pid] = routeStr().split('/'); const o = !pid && SITE_SEO[pk || 'home']; if (o) { if (o.title) document.title = o.title; if (o.description) desc = o.description; } }
    desc = String(desc || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); if (desc.length > 160) desc = desc.slice(0, 157).replace(/\s+\S*$/, '') + '…';
    set('meta[name="description"]', 'content', desc); set('meta[property="og:description"]', 'content', desc); set('meta[name="twitter:description"]', 'content', desc);
    set('meta[property="og:title"]', 'content', document.title); set('meta[name="twitter:title"]', 'content', document.title);
    const url = 'https://www.jamescubittinteriors.com' + seoPath(); set('link[rel="canonical"]', 'href', url); set('meta[property="og:url"]', 'content', url); }
  // Each screen has a matching search-friendly page (e.g. #/work/aeb -> /projects/aeb/), generated with the downloadable site
  function seoPath(){ const [pg, id] = routeStr().split('/'); const m = { work: 'projects', insights: 'insights', careers: 'careers', recognition: 'press', about: 'about', services: 'services', contact: 'contact', partner: 'partner', start: 'start', privacy: 'privacy', events: 'events' };
    if (!pg || !m[pg]) return '/'; const real = pg === 'work' && id ? (OLD_IDS[id] || id) : id; return '/' + m[pg] + '/' + (real ? encodeURIComponent(real) + '/' : ''); }

  // Project write-ups can be plain paragraphs, or a structured case study:
  // "## Heading" starts a section, "• item" lines make a list, "✓ item" lines make a checklist,
  // and "Label: value" lines make a fact sheet (e.g. a Project Snapshot).
  function storyBlock(t){
    const lines = String(t).split('\n').map(l => l.trim()).filter(Boolean);
    const isB = l => /^[•\-–] /.test(l), isC = l => /^[✓✔] ?/.test(l), isKV = l => /^[A-Z][^:]{1,30}: \S/.test(l);
    if (lines.length && lines.every(isKV)) return `<dl class="ps-snap">${lines.map(l => { const i = l.indexOf(': '); return `<div><dt>${l.slice(0, i)}</dt><dd>${l.slice(i + 2)}</dd></div>`; }).join('')}</dl>`;
    let out = '', i = 0;
    while (i < lines.length) {
      if (/^> /.test(lines[i])) { let q = []; while (i < lines.length && /^> /.test(lines[i])) q.push(lines[i++].slice(2)); out += `<blockquote>${q.join('<br>')}</blockquote>`; }
      else if (isC(lines[i])) { let ul = ''; while (i < lines.length && isC(lines[i])) ul += `<li>${lines[i++].replace(/^[✓✔] ?/, '')}</li>`; out += `<ul class="ps-check">${ul}</ul>`; }
      else if (isB(lines[i])) { let ul = ''; while (i < lines.length && isB(lines[i])) ul += `<li>${lines[i++].replace(/^[•\-–] /, '')}</li>`; out += `<ul class="ps-list">${ul}</ul>`; }
      else { let p = []; while (i < lines.length && !isB(lines[i]) && !isC(lines[i]) && !/^> /.test(lines[i])) p.push(lines[i++]); out += `<p>${p.join('<br>')}</p>`; }
    }
    return out;
  }
  function renderStory(tx, text){
    if (!text || !text.length) { tx.remove(); return; }
    if (!text.some(t => /^## /.test(t))) { tx.innerHTML = text.map(t => `<div>${storyBlock(t)}</div>`).join(''); return; }
    tx.classList.add('story'); let html = '', open = false;
    text.forEach(t => { if (/^## /.test(t)) { if (open) html += '</div></section>'; html += `<section class="ps"><h3>${t.slice(3)}</h3><div class="ps-body">`; open = true; } else if (!open) { html += `<div class="ps-intro">${storyBlock(t)}</div>`; } else html += storyBlock(t); });
    if (open) html += '</div></section>'; tx.innerHTML = html;
  }
  const storyLead = text => ((text || []).find(t => !/^## /.test(t) && !/^[A-Z][^:]{1,30}: /.test(t) && !/^[•✓]/.test(t)) || '').replace(/^> /, '');
  /* ---------- AUTO-CHANGING COVERS ---------- */
  const ssVis = new Set(), ssIO = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? ssVis.add(e.target) : ssVis.delete(e.target)), { threshold: .15 });
  const ssStep = el => { const im = el.querySelectorAll('img'); if (im.length < 2) return; const c = [...im].findIndex(x => x.classList.contains('on')), n = (c + 1) % im.length;
    im[c].classList.remove('on'); im[n].classList.add('on'); const d = el.parentElement && el.parentElement.querySelector('.ss-dots'); if (d) [...d.children].forEach((x, i) => x.classList.toggle('on', i === n)); };
  function initSS(root){ ssVis.clear(); $$('[data-ss]', root).forEach((el, i) => { el.__ph = i % 3; ssIO.observe(el);
      const host = el.closest('.card,.post,.feat,.proj,.next-card'); if (host && matchMedia('(hover:hover)').matches) host.addEventListener('mouseenter', () => ssStep(el)); }); }
  let ssTick = 0;
  setInterval(() => { if (reduce || document.hidden) return; ssTick++; ssVis.forEach(el => { if ((ssTick + el.__ph) % 3 === 0) ssStep(el); }); }, 1600);
  function openVideo(v){
    let src = v.src(); if (/^data:/.test(src)) { const key = '__lb_' + v.poster; if (!window[key]) { try { const bin = atob(src.split(',')[1]); const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); window[key] = URL.createObjectURL(new Blob([u], { type: 'video/mp4' })); } catch (e) { window[key] = src; } } src = window[key]; }
    const lb = document.createElement('div'); lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-label', v.t);
    lb.innerHTML = `<button aria-label="Close video">×</button><div><video controls autoplay playsinline src="${src}" poster="${IMG[v.poster]}"></video><p>${v.t}</p></div>`;
    document.body.appendChild(lb); requestAnimationFrame(() => lb.classList.add('on')); lenis && lenis.stop(); document.body.style.overflow = 'hidden';
    const close = () => { lb.classList.remove('on'); $('video', lb).pause(); setTimeout(() => lb.remove(), 350); lenis && lenis.start(); document.body.style.overflow = ''; document.removeEventListener('keydown', esc); };
    const esc = e => { if (e.key === 'Escape') close(); };
    $('button', lb).addEventListener('click', close); lb.addEventListener('click', e => { if (e.target === lb) close(); }); document.addEventListener('keydown', esc); $('button', lb).focus();
  }

  /* ---------- forms: preview behaviour and email fallback ---------- */
  const FORM_DEMO = () => !window.JCI_SUPABASE;   // copy without the booking/enquiry system (e.g. a preview link)
  const mailLink = (href, label) => `<a class="mail-fallback" href="${href}" target="_blank" rel="noopener">${label}</a>`;
  /* ---------- Client satisfaction form (post-project feedback) ---------- */
  const FB_S2 = [["brief", "Understanding your brief", "JCI understood your needs, goals and budget from the start"], ["concept", "Design concept", "The design concept reflected your brand, lifestyle or vision"], ["presentations", "Presentations", "Drawings, renderings and samples made the design easy to understand and approve"], ["creativity", "Creativity and innovation", "JCI brought fresh ideas and practical solutions"], ["function", "Functionality", "The finished space works well for how it is used every day"], ["materials", "Materials and finishes", "Materials, finishes and furniture met your expectations"], ["communication", "Communication", "JCI kept you informed and responded promptly"], ["programme", "Programme", "The project was delivered on the agreed timeline"], ["budget", "Budget", "Costs were managed well, and changes were explained clearly"], ["quality", "Quality of work", "Workmanship and attention to detail met your expectations"], ["site", "Site conduct", "The site team was professional, safe, tidy and respectful"], ["handover", "Handover", "Handover was smooth, with defects fixed and documents, manuals and warranties provided"], ["aftercare", "Aftercare", "Any issues after handover were resolved promptly"]], FB_S3 = {"Commercial": [["c1", "The workspace supports productivity, focus and collaboration"], ["c2", "The design reflects your brand and corporate identity"], ["c3", "Staff well-being was considered, such as light, acoustics and breakout spaces"], ["c4", "Disruption to your business during the works was kept to a minimum"], ["c5", "The layout allows for future growth or change"], ["c6", "Staff feedback on the new space has been positive"]], "Residential": [["r1", "The design reflects your personal taste and lifestyle"], ["r2", "Your home feels comfortable and practical for your family"], ["r3", "Storage and space were used well"], ["r4", "JCI respected your privacy and your home during work (if applicable)"], ["r5", "You were well guided on selections such as finishes, furniture and lighting"], ["r6", "The finished home matched what you were shown in the design"]], "Hospitality": [["h1", "The design creates the guest experience and atmosphere you wanted"], ["h2", "Materials and finishes are durable and easy to maintain for heavy use"], ["h3", "Back-of-house and service areas work efficiently for staff"], ["h4", "The design meets brand, operator or licensing standards"], ["h5", "The project was ready for your opening or reopening date"], ["h6", "Guest feedback on the new space has been positive"]]};
  function renderNotFound(root){
    const box = root.querySelector('[data-nf]'); document.body.classList.toggle('nf-page', !!box); if (!box) return;
    const cv = box.querySelector('canvas'), ctx = cv.getContext('2d');
    const scoreEl = box.querySelector('[data-nf-score]'), bestEl = box.querySelector('[data-nf-best]');
    const msg = box.querySelector('[data-nf-msg]'), flash = box.querySelector('[data-nf-flash]');
    let best = 0; try { best = +(localStorage.getItem('jci-nf-best') || 0); } catch (e) {}
    bestEl.textContent = best;
    const H = 26, SHADES = ['#e3232b','#c81d24','#ef4a50','#b0181f','#f26a6f'];
    let W = 0, CH = 0, stack = [], cur = null, bits = [], cam = 0, camT = 0, state = 'idle', score = 0, speed = 0, raf = 0, last = 0;
    function size(){ const r = cv.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2); W = r.width; CH = r.height; cv.width = W * d; cv.height = CH * d; ctx.setTransform(d, 0, 0, d, 0, 0); }
    function reset(){
      size(); const bw = Math.min(W * .55, 220);
      stack = [{ x: (W - bw) / 2, w: bw, c: '#e3232b', base: true }];
      score = 0; scoreEl.textContent = 0; bits = []; cam = camT = 0; speed = Math.max(2.2, W / 190); spawn();
    }
    function spawn(){ const top = stack[stack.length - 1], fromLeft = stack.length % 2 === 0; cur = { x: fromLeft ? -top.w : W, w: top.w, dir: fromLeft ? 1 : -1, c: SHADES[stack.length % SHADES.length] }; }
    const yOf = i => CH - 70 - (i + 1) * H + cam;
    function drop(){
      if (state !== 'play') return;
      const top = stack[stack.length - 1];
      let l = Math.max(cur.x, top.x), r = Math.min(cur.x + cur.w, top.x + top.w);
      if (r - l <= 0) { bits.push({ x: cur.x, y: yOf(stack.length), w: cur.w, c: cur.c, vy: 0, vr: cur.dir * .04, r: 0 }); cur = null; return over(); }
      if (Math.abs(cur.x - top.x) < 5) { l = top.x; r = top.x + top.w; flash.classList.remove('go'); void flash.offsetWidth; flash.classList.add('go'); }
      else { const cut = cur.x < top.x ? { x: cur.x, w: top.x - cur.x } : { x: r, w: cur.x + cur.w - r }; bits.push({ ...cut, y: yOf(stack.length), c: cur.c, vy: 0, vr: (cur.x < top.x ? -1 : 1) * .03, r: 0 }); }
      stack.push({ x: l, w: r - l, c: cur.c }); score++; scoreEl.textContent = score;
      speed = Math.min(speed + .12, 9);
      if (yOf(stack.length) < CH * .42) camT += H;
      spawn();
    }
    function over(){
      state = 'over'; box.classList.remove('playing');
      if (score > best) { best = score; bestEl.textContent = best; try { localStorage.setItem('jci-nf-best', best); } catch (e) {} }
      const line = score === 0 ? 'Even the best plans need a second draft.' : score < 5 ? 'Solid foundations. Try again?' : score < 12 ? 'That is a respectable mid-rise.' : score < 20 ? 'Our project managers are impressed.' : 'Lagos has a new landmark.';
      setTimeout(() => { msg.innerHTML = `<b>${score} floor${score === 1 ? '' : 's'}</b><span>${line}</span><span>Tap to build again</span>`; msg.classList.remove('off'); }, 500);
    }
    function start(){ reset(); state = 'play'; box.classList.add('playing'); msg.classList.add('off'); const r = box.getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight) box.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
    function rect(x, y, w, c){
      const d = 8; ctx.fillStyle = c; ctx.fillRect(x, y, w, H - 2);
      ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + d, y - d * .6); ctx.lineTo(x + w + d, y - d * .6); ctx.lineTo(x + w, y); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.moveTo(x + w, y); ctx.lineTo(x + w + d, y - d * .6); ctx.lineTo(x + w + d, y + H - 2 - d * .6); ctx.lineTo(x + w, y + H - 2); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.14)'; for (let wx = x + 8; wx < x + w - 10; wx += 16) ctx.fillRect(wx, y + 8, 6, 8);
    }
    function draw(){
      const ink = getComputedStyle(box).color;
      ctx.clearRect(0, 0, W, CH);
      ctx.globalAlpha = .12; ctx.fillStyle = ink;
      for (let gx = 0; gx < W; gx += 24) for (let gy = (cam % 24); gy < CH; gy += 24) ctx.fillRect(gx, gy, 1.2, 1.2);
      ctx.globalAlpha = 1;
      const gy = CH - 70 + cam; if (gy < CH) { ctx.fillStyle = ink; ctx.globalAlpha = .18; ctx.fillRect(0, gy, W, CH - gy); ctx.globalAlpha = .55; ctx.font = '600 11px Poppins, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('JAMES CUBITT INTERIORS · SITE 404', W / 2, gy + 30); ctx.globalAlpha = 1; }
      stack.forEach((b, i) => { const y = yOf(i); if (y > -H && y < CH) rect(b.x, y, b.w, b.c); });
      if (cur && state === 'play') rect(cur.x, yOf(stack.length), cur.w, cur.c);
      bits.forEach(b => { ctx.save(); ctx.translate(b.x + b.w / 2, b.y + H / 2); ctx.rotate(b.r); ctx.globalAlpha = .9; rect(-b.w / 2, -H / 2, b.w, b.c); ctx.restore(); });
    }
    function tick(t){
      if (!box.isConnected) { cancelAnimationFrame(raf); window.removeEventListener('keydown', key); window.removeEventListener('resize', onResize); return; }
      const dt = Math.min((t - last) / 16.67, 3) || 1; last = t;
      if (state === 'play' && cur) { cur.x += cur.dir * speed * dt; const top = stack[stack.length - 1]; if (cur.x > W - cur.w * .15 && cur.dir > 0 || cur.x < -cur.w * .85 && cur.dir < 0) cur.dir *= -1; if (cur.x + cur.w < top.x - top.w * 1.6 && cur.dir < 0) cur.dir = 1; }
      cam += (camT - cam) * .12 * dt;
      bits.forEach(b => { b.vy += .5 * dt; b.y += b.vy * dt; b.r += b.vr * dt; }); bits = bits.filter(b => b.y < CH + 80);
      if (state === 'idle') { const top = stack[0]; cur = cur || { x: 0, w: top.w, dir: 1, c: SHADES[1] }; }
      draw(); raf = requestAnimationFrame(tick);
    }
    function act(e){ if (e) e.preventDefault(); if (state === 'play') drop(); else start(); }
    function key(e){ if ((e.code === 'Space' || e.key === 'Enter') && !/INPUT|TEXTAREA|SELECT|BUTTON|A/.test((e.target.tagName || ''))) { act(e); } }
    let rz; function onResize(){ clearTimeout(rz); rz = setTimeout(() => { const old = W; size(); if (state !== 'play' || Math.abs(old - W) > 60) { state = 'idle'; reset(); msg.innerHTML = '<b>Build the tower</b><span>Tap to start</span>'; msg.classList.remove('off'); } }, 200); }
    cv.addEventListener('pointerdown', act); msg.addEventListener('click', e => { e.stopPropagation(); act(e); });
    window.addEventListener('keydown', key); window.addEventListener('resize', onResize);
    reset(); raf = requestAnimationFrame(tick);
  }
  function renderFeedback(root){
    const form = $('[data-fb-form]', root); if (!form) return;
    const done = $('[data-fb-done]', root), err = $('.fb-err', form), total = 5; let step = 1;
    // Pre-fill from the link the team sends (?company=&project=&job=&lead=&location=&type=)
    const q = new URLSearchParams(location.search || (location.hash.split('?')[1] || ''));
    [['company', 'company'], ['project', 'project'], ['job', 'job'], ['lead', 'lead'], ['location', 'location']].forEach(([k, n]) => { const v = q.get(k); if (v && form[n]) form[n].value = v.slice(0, 160); });
    const t0 = q.get('type'); if (t0) { const r = form.querySelector(`[name=ptype][value="${CSS.escape(t0)}"]`); if (r) r.checked = true; }
    form.signdate.value = new Date().toISOString().slice(0, 10);
    const val = n => { const el = form.querySelector(`[name="${n}"]:checked`); return el ? el.value : ''; };
    const vals = n => $$(`[name="${n}"]:checked`, form).map(i => i.value);
    const g = n => String((form[n] && form[n].value) || '').trim();
    const go = n => { step = n; $$('.fb-step', form).forEach(s => s.hidden = Number(s.dataset.step) !== n); $('[data-fb-back]', form).hidden = n === 1;
      $('[data-fb-next] span', form).textContent = n === total ? 'Send feedback' : 'Next'; $('[data-fb-bar]', form).style.width = (n / total * 100) + '%'; $('[data-fb-count]', form).textContent = `Section ${n} of ${total}`; err.textContent = '';
      if (n === 3) { const t = val('ptype'); $$('.fb-type', form).forEach(d => d.hidden = d.dataset.type !== t); }
      form.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
    $('[data-fb-back]', form).onclick = () => go(step - 1);
    const bad = (names, msg) => { names.forEach(n => { const el = form[n]; if (el && el.classList) el.classList.add('bad'); }); err.textContent = msg; return false; };
    const check = () => { $$('.bad', form).forEach(x => x.classList.remove('bad')); err.textContent = '';
      if (step === 1) { const miss = [['company', 'the client or company name'], ['name', 'your name'], ['email', 'your email'], ['project', 'the project name']].filter(([k]) => !g(k));
        if (miss.length) return bad(miss.map(m => m[0]), `Please add ${miss.map(m => m[1]).join(', ')}.`);
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(g('email'))) return bad(['email'], 'Please enter a valid email address.');
        if (!val('ptype')) { err.textContent = 'Please choose the project type.'; return false; } }
      if (step === 2) { const left = FB_S2.filter(([k]) => !val('r_' + k)).length; if (left > 4) { err.textContent = `Please rate the statements (choose N/A where they don’t apply). ${left} still to answer.`; return false; } }
      if (step === 4) { if (!val('overall')) { err.textContent = 'Please answer 4.1: how satisfied you are overall.'; return false; } if (val('nps') === '') { err.textContent = 'Please answer 4.2: how likely you are to recommend JCI.'; return false; } }
      if (step === 5) { if (!g('sign')) return bad(['sign'], 'Please type your full name to sign off.'); if (!form.confirm.checked) { err.textContent = 'Please tick the box to confirm your feedback.'; return false; } if (!form.consent.checked) { err.textContent = 'Please tick the box to agree to our privacy notice.'; return false; } }
      return true; };
    $('[data-fb-next]', form).onclick = async () => {
      if (!check()) return;
      if (step < total) return go(step + 1);
      if (g('website')) return;
      const type = val('ptype'), rows = FB_S2.map(([k]) => k).concat((FB_S3[type] || []).map(([k]) => k));
      const ratings = {}, comments = {}; rows.forEach(k => { const v = val('r_' + k); if (v) ratings[k] = v === 'N/A' ? 'N/A' : Number(v); const c = g('c_' + k); if (c) comments[k] = c.slice(0, 600); });
      const nums = Object.values(ratings).filter(v => typeof v === 'number'), avg = nums.length ? Math.round(nums.reduce((a, b) => a + b, 0) / nums.length * 100) / 100 : null;
      const details = { form: 'client-feedback', role: g('role'), project: g('project'), job: g('job'), location: g('location'), completed: g('completed'), lead: g('lead'), type, scope: vals('scope'),
        ratings, comments, average: avg, overall: val('overall'), nps: Number(val('nps')), again: val('again'), best: g('best').slice(0, 1500), better: g('better').slice(0, 1500), outstanding: g('outstanding').slice(0, 1500),
        quote: val('quote'), photos: val('photos'), reference: val('reference'), signed: g('sign'), signed_on: g('signdate') };
      const btn = $('[data-fb-next]', form); btn.disabled = true; btn.querySelector('span').textContent = 'Sending…';
      let ok = false; try { ok = await sendEnquiry({ kind: 'feedback', name: g('name'), email: g('email'), phone: g('phone'), company: g('company'), subject: `Client feedback: ${g('project')}${g('job') ? ' (' + g('job') + ')' : ''}`, message: '', details }); } catch (x) { ok = false; }
      btn.disabled = false; btn.querySelector('span').textContent = 'Send feedback';
      if (!ok && !window.JCI_SUPABASE) ok = true; // preview copy with no database: show the thank-you as a demo
      if (!ok) { const lines = [`Client: ${g('company')}`, `Name: ${g('name')} (${g('role')})`, `Email: ${g('email')}  Phone: ${g('phone')}`, `Project: ${g('project')} ${g('job')}  ${g('location')}`, `Type: ${type}  Scope: ${details.scope.join(', ')}`, '', ...rows.map(k => `${k}: ${ratings[k] ?? '-'}${comments[k] ? ' — ' + comments[k] : ''}`), '', `Overall: ${details.overall}`, `Recommend (0-10): ${details.nps}`, `Work with JCI again: ${details.again}`, `Best: ${details.best}`, `Better: ${details.better}`, `Outstanding: ${details.outstanding}`, `Quote: ${details.quote}  Photos: ${details.photos}  Reference: ${details.reference}`, `Signed: ${details.signed} ${details.signed_on}`];
        err.innerHTML = `We couldn’t send your feedback just now. ${mailLink(`mailto:info@jamescubittinteriors.com?subject=${encodeURIComponent('Client feedback: ' + g('project'))}&body=${encodeURIComponent(lines.join('\n')).slice(0, 1800)}`, 'Send it by email instead')}.`; return; }
      $('[data-fb-h]', done).textContent = `Thank you, ${g('name').split(/\s+/)[0]}.`;
      $('[data-fb-msg]', done).textContent = 'Your feedback has been sent to James Cubitt Interiors. We read every response, and we’ll be in touch if anything needs following up.';
      form.hidden = true; done.hidden = false; requestAnimationFrame(() => done.classList.add('show')); done.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
  }

  /* ---------- Events: The Design Exchange (coming in 2027) ---------- */
  const eesc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const EVENT = {"id": "design-exchange", "series": "The Design Exchange", "strap": "A JCI Experience", "title": "The Design Exchange", "year": "2027", "when": "2027 · Date to be announced", "city": "Lagos, Nigeria", "img": "", "date": null};
  const evPast = () => false;
  const evUrl = () => 'https://www.jamescubittinteriors.com/#/events/' + EVENT.id;
  const toastMsg = t => { let el = document.getElementById('evToast'); if (!el) { el = document.createElement('div'); el.id = 'evToast'; el.className = 'evt-toast'; document.body.appendChild(el); } el.textContent = t; el.classList.add('on'); setTimeout(() => el.classList.remove('on'), 2200); };
  let evIO = null, evScroll = null;
  function evShare(){ const data = { title: 'The Design Exchange is coming in 2027', text: 'Help shape the conversation for The Design Exchange by James Cubitt Interiors:', url: evUrl() };
    (async () => { try { if (navigator.share) { await navigator.share(data); return; } await navigator.clipboard.writeText(evUrl()); toastMsg('Link copied. Share it with a colleague.'); } catch (e) { window.open('https://wa.me/?text=' + encodeURIComponent(data.text + ' ' + data.url), '_blank', 'noopener'); } })(); }
  function renderEvent(root){
    const band = $('[data-evband]', root);
    if (band) {
      band.hidden = false;
      band.innerHTML = `<div class="wrap2"><a class="evt-card evt-soon" href="#/events/${EVENT.id}"><span class="evt-badge" aria-hidden="true"><b>d</b><i>x</i><small>2027</small></span><span class="evt-card-t"><small>Coming in 2027 · ${eesc(EVENT.series)}</small><b>Help shape the conversation</b><span>Date to be announced · Lagos</span></span><span class="evt-card-go">Take the survey →</span></a></div>`;
    }
    const hero = $('[data-evt-hero]', root); document.body.classList.toggle('on-event', !!hero); if (!hero) return;
    let k = 0; const H = 'Something new is taking shape.';
    $('[data-e-title]', root).innerHTML = H.split(' ').map(w => `<span class="ev-w">${[...w].map(ch => `<span class="ev-l" style="--k:${k++}" aria-hidden="true">${eesc(ch)}</span>`).join('')}</span>`).join(' ');
    const rib = `The Design Exchange <i>✦</i> Coming in 2027 <i>✦</i> Lagos <i>✦</i> Add your voice <i>✦</i> `;
    $('.ev-track', root).innerHTML = `<span>${rib.repeat(4)}</span><span>${rib.repeat(4)}</span>`;
    $('[data-e-share]', root).onclick = evShare; $('[data-e-share2]', root).onclick = evShare;
    const goSurvey = (notify) => { const r = $('#evt-survey'); if (!r) return; if (notify) svGo(2); (lenis ? lenis.scrollTo(r, { offset: -70 }) : r.scrollIntoView({ behavior: 'smooth' })); };
    $$('[data-e-go]', root).forEach(b => b.onclick = () => goSurvey(b.dataset.eGo === 'notify'));
    if (evIO) evIO.disconnect();
    evIO = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); evIO.unobserve(en.target); } }), { threshold: .15, rootMargin: '0px 0px -8% 0px' });
    $$('[data-rv]', root).forEach(el => evIO.observe(el));
    const sticky = $('[data-e-sticky]', root), sv = $('#evt-survey'), scene = $('.ev-svg', root);
    if (evScroll) removeEventListener('scroll', evScroll);
    evScroll = () => { if (!document.body.contains(hero)) { removeEventListener('scroll', evScroll); return; }
      const hb = hero.getBoundingClientRect().bottom, rr = sv.getBoundingClientRect(), vh = innerHeight;
      sticky.hidden = !(hb < 80 && !(rr.top < vh && rr.bottom > 0)) || !$('[data-s-done]', root).hidden;
      scene.style.setProperty('--py', Math.min(1, Math.max(0, -hero.getBoundingClientRect().top / hero.offsetHeight)).toFixed(3)); };
    addEventListener('scroll', evScroll, { passive: true }); evScroll();
    // questionnaire: three steps
    const form = $('[data-s-form]', root), done = $('[data-s-done]', root), err = $('.ev-err', form);
    let step = 1;
    const svGo = n => { step = n; $$('.sv-step', form).forEach(s => s.hidden = Number(s.dataset.step) !== n); $('[data-s-back]', form).hidden = n === 1;
      $('[data-s-next] span', form).textContent = n === 2 ? 'Share my perspective' : 'Next'; $('[data-s-bar]', form).style.width = (n / 2 * 100) + '%'; $('[data-s-count]', form).textContent = `Step ${n} of 2`; err.textContent = ''; };
    window.svGo = svGo;
    let done0 = null; try { done0 = localStorage.getItem('jci-survey-' + EVENT.id); } catch (e) {}
    if (done0) { form.hidden = true; done.hidden = false; done.classList.add('show'); }
    form.addEventListener('change', e => { if (e.target.name === 'topics') { const on = $$('[name=topics]:checked', form); if (on.length > 3) { e.target.checked = false; err.textContent = 'Pick up to three topics.'; } else err.textContent = ''; } });
    if (form.question) { const qc = $('[data-q-count]', form); form.question.addEventListener('input', () => { if (qc) qc.textContent = form.question.value.length; form.question.classList.remove('bad'); }); }
    $('[data-s-back]', form).onclick = () => { svGo(step - 1); form.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
    const vals = n => $$(`[name=${n}]:checked`, form).map(i => i.value);
    $('[data-s-next]', form).onclick = async () => {
      err.textContent = '';
      if (step === 1) { const qv = String(form.question.value || '').trim(); if (qv.length < 10) { form.question.classList.add('bad'); err.textContent = 'Please share your question, challenge or perspective. A sentence is enough.'; form.question.focus(); return; } form.question.classList.remove('bad'); if (!vals('topics').length) { err.textContent = 'Pick at least one theme.'; return; } svGo(2); setTimeout(() => form.first.focus({ preventScroll: true }), 300); return form.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      const g = k => String((form[k] && form[k].value) || '').trim();
      if (g('website')) return;
      $$('.bad', form).forEach(x => x.classList.remove('bad'));
      const miss = [['first', 'your first name'], ['email', 'your email address'], ['audience', 'which best describes you']].filter(([k2]) => !g(k2));
      if (miss.length) { miss.forEach(([k2]) => form[k2].classList.add('bad')); err.textContent = `Please add ${miss.map(m => m[1]).join(', ')}.`; return form[miss[0][0]].focus(); }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(g('email'))) { form.email.classList.add('bad'); err.textContent = 'Please enter a valid email address.'; return form.email.focus(); }
      if (!form.consent.checked) { err.textContent = 'Please tick the box to agree to our privacy notice.'; return form.consent.focus(); }
      const btn = $('[data-s-next]', form); btn.disabled = true; btn.querySelector('span').textContent = 'Sending…';
      const survey = { question: g('question').slice(0, 1500), topics: vals('topics'), formats: vals('formats'), attend: vals('attend'), speakers: g('speakers') };
      const details = { event: EVENT.id, event_title: 'The Design Exchange 2027', first_name: g('first'), audience: g('audience'), notify: form.notify.checked, involvement: vals('involve'), survey };
      const name = g('first');
      let ok = false; try { ok = await sendEnquiry({ kind: 'survey', name, email: g('email'), phone: '', company: g('company'), subject: 'The Design Exchange 2027: a perspective to discuss', message: survey.question, details }); } catch (x) { ok = false; }
      btn.disabled = false; btn.querySelector('span').textContent = 'Share my perspective';
      if (!ok && !window.JCI_SUPABASE) ok = true; // preview copy with no database: show the thank-you as a demo
      if (!ok) { err.innerHTML = /Too many|receiving a lot/i.test(window.__enqErr || '') ? eesc(window.__enqErr) : `We couldn’t send this just now. ${mailLink(`mailto:info@jamescubittinteriors.com?subject=${encodeURIComponent('The Design Exchange 2027: my answers')}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${g('email')}\nOrganisation: ${g('company')}\nDescribes me: ${g('audience')}\n\nMy question or perspective: ${survey.question}\n\nThemes: ${survey.topics.join(', ')}\nFormats: ${survey.formats.join(', ')}\nAttend: ${survey.attend.join(', ')}\nHear from: ${survey.speakers}\nGet involved: ${details.involvement.join(', ')}`)}`, 'Send it by email instead')}.`; return; }
      try { localStorage.setItem('jci-survey-' + EVENT.id, '1'); } catch (x) {}
      $('[data-s-h]', done).textContent = `Thank you, ${g('first')}.`;
      $('[data-s-msg]', done).innerHTML = `Your perspective is now part of the conversation. We’ll read every contribution and use them to shape the topics and the questions we put to our speakers.${form.notify.checked ? ` We’ll email <b>${eesc(g('email'))}</b> as soon as the date and programme are announced.` : ''}`;
      form.hidden = true; done.hidden = false; requestAnimationFrame(() => done.classList.add('show')); if (typeof evConfetti === 'function') evConfetti(done); done.scrollIntoView({ behavior: 'smooth', block: 'center' }); evScroll();
    };
  }
  function evConfetti(host){
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = document.createElement('div'); box.className = 'ev-confetti'; host.appendChild(box);
    const cols = ['#E3232B', '#F29C7E', '#E85A40', '#FAD4C6', '#141414'];
    box.innerHTML = Array.from({ length: 36 }, (_, i) => `<i style="--x:${(Math.random() * 2 - 1).toFixed(2)};--r:${Math.round(Math.random() * 720 - 360)}deg;--t:${(0.9 + Math.random() * .8).toFixed(2)}s;--c:${cols[i % cols.length]};left:${10 + Math.random() * 80}%"></i>`).join('');
    setTimeout(() => box.remove(), 2200);
  }

  /* ---------- privacy choices (videos are opt-in) ---------- */
  const PV_KEY = 'jci-privacy';
  const pvGet = () => { try { return JSON.parse(localStorage.getItem(PV_KEY) || 'null'); } catch (e) { return null; } };
  const pvSet = v => { try { localStorage.setItem(PV_KEY, JSON.stringify({ ...v, at: new Date().toISOString() })); } catch (e) {} };
  const vidOK = () => !!window.JCI_SUPABASE && !!(pvGet() || {}).videos;
  function pvApply(choice){ pvSet(choice); const bar = document.getElementById('pvBar'); if (bar) bar.classList.remove('show'); if (typeof build === 'function' && /^work/.test(routeStr())) build(parse()); }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-pv]'); if (b) { pvApply({ videos: b.dataset.pv === 'all' }); return; }
    if (e.target.closest('.pv-open')) { e.preventDefault(); const d = document.getElementById('pvDlg'); document.getElementById('pvVid').checked = !!(pvGet() || {}).videos; d.showModal(); }
  });
  document.addEventListener('submit', e => { if (e.target.closest('#pvDlg')) { e.preventDefault(); pvApply({ videos: document.getElementById('pvVid').checked }); document.getElementById('pvDlg').close(); } });
  document.addEventListener('click', e => { if (e.target.id === 'pvCancel') document.getElementById('pvDlg').close(); });
  setTimeout(() => { if (!pvGet() && window.JCI_SUPABASE) document.getElementById('pvBar')?.classList.add('show'); }, 1800);

  /* ---------- Start a project: one-question-at-a-time brief ---------- */
  const TF_STEPS = [
    { id: 'intro', type: 'intro', q: 'Let’s plan your space.', help: 'Answer a few quick questions about your project. It takes about two minutes, and our team will come back to you within two working days.' },
    { id: 'name', type: 'text', q: 'First, what’s your name?', ph: 'Type your full name', req: true, ac: 'name' },
    { id: 'company', type: 'text', q: 'Which company or organisation is this for, {first}?', ph: 'Company name (or “Private client”)', req: true, ac: 'organization' },
    { id: 'email', type: 'email', q: 'What’s the best email to reach you?', ph: 'name@company.com', req: true, ac: 'email' },
    { id: 'phone', type: 'tel', q: 'And a phone number?', help: 'Optional, but it helps us call you back quickly.', ph: '+234 …', ac: 'tel' },
    { id: 'sector', type: 'choice', q: 'What type of space is it?', opts: ['Workplace / office', 'Hospitality (hotel, restaurant, lounge)', 'Residential', 'Retail / showroom', 'Healthcare', 'Education', 'Something else'], req: true },
    { id: 'services', type: 'multi', q: 'How can we help?', help: 'Choose as many as you like.', opts: ['Interior design', 'Residential design', 'Workplace strategy', 'Design and build (fit-out)', 'Furniture, fixtures and equipment (FF&E)', 'Wellness assessment', '3D visualisation and VR', 'Lighting design', 'Project monitoring', 'Not sure yet'], req: true },
    { id: 'location', type: 'choice', q: 'Where is the project?', opts: ['Lagos', 'Abuja', 'Port Harcourt', 'Elsewhere in Nigeria', 'Ghana', 'Côte d’Ivoire', 'Another country'], req: true },
    { id: 'size', type: 'choice', q: 'Roughly how big is the space?', opts: ['Under 250 m²', '250 – 1,000 m²', '1,000 – 5,000 m²', 'Over 5,000 m²', 'Not sure yet'], req: true },
    { id: 'budget', type: 'choice', q: 'Do you have a budget in mind?', help: 'A rough range helps us suggest the right approach. It stays confidential.', opts: ['Under ₦50 million', '₦50 – 150 million', '₦150 – 500 million', 'Over ₦500 million', 'Not sure yet', 'Prefer to discuss'], req: true },
    { id: 'timeline', type: 'choice', q: 'When would you like to start?', opts: ['As soon as possible', 'In 1 – 3 months', 'In 3 – 6 months', 'In 6 months or more', 'Just exploring for now'], req: true },
    { id: 'message', type: 'long', q: 'Tell us a little about the project.', help: 'Your goals, the people who will use the space, anything you love or want to avoid. Optional.', ph: 'Type your answer here…' },
    { id: 'source', type: 'choice', q: 'Last one: how did you hear about us?', opts: ['Recommendation', 'We’ve worked with you before', 'LinkedIn', 'Instagram', 'Google search', 'An event', 'Other'] },
    { id: 'review', type: 'review', q: 'Ready to send?', help: 'Check your answers. Click any answer to change it.' },
    { id: 'done', type: 'done' },
  ];
  const TF = { i: 0, a: {}, sending: false };
  try { const sv = JSON.parse(sessionStorage.getItem('jci-brief') || 'null'); if (sv) { TF.a = sv.a || {}; TF.i = Math.min(sv.i || 0, TF_STEPS.length - 3); } } catch (e) {}
  const tfSave = () => { try { sessionStorage.setItem('jci-brief', JSON.stringify({ a: TF.a, i: TF.i })); } catch (e) {} };
  const tfEsc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tfQ = s => s.q.replace('{first}', tfEsc((TF.a.name || '').trim().split(/\s+/)[0] || ''));
  const tfAns = s => { const v = TF.a[s.id]; return Array.isArray(v) ? v.join(', ') : (v || ''); };
  const tfQuestions = TF_STEPS.filter(s => !['intro', 'review', 'done'].includes(s.type));
  function tfRender(dir = 1){
    const box = $('[data-tf]', app); if (!box) return;
    const s = TF_STEPS[TF.i], n = tfQuestions.indexOf(s) + 1, stage = $('.tf-stage', box);
    $('.tf-bar i', box).style.width = (s.type === 'done' ? 100 : s.type === 'review' ? 96 : Math.max(0, (n - 1) / tfQuestions.length * 100)) + '%';
    $('.tf-nav', box).hidden = ['intro', 'done'].includes(s.type);
    const keys = 'ABCDEFGHIJ';
    let html = '';
    if (s.type === 'intro') html = `<div class="tf-q tf-intro"><span class="tf-kicker">James Cubitt Interiors</span><h1>${s.q}</h1><p class="tf-help">${s.help}</p><div class="tf-ok"><button class="tf-btn" data-tfgo>Start the brief</button><span class="tf-hint">press <b>Enter ↵</b></span></div></div>`;
    else if (s.type === 'done') html = `<div class="tf-q tf-intro"><span class="tf-kicker">Thank you${TF.a.name ? ', ' + tfEsc(TF.a.name.split(/\s+/)[0]) : ''}</span><h1>We’ve got your brief.</h1><p class="tf-help">${TF.sentOnline ? 'It’s with our team now, and a copy is on its way to your inbox. We’ll be in touch within two working days.' : `We couldn’t send your brief just now. ${mailLink(TF.mailto || 'mailto:info@jamescubittinteriors.com', 'Send it by email instead')}; your answers are already filled in.`}</p><div class="tf-ok"><a class="tf-btn" href="#/work">See our projects</a><a class="tf-link" href="#/">Back to home</a></div></div>`;
    else if (s.type === 'review') html = `<div class="tf-q"><p class="tf-num">${tfQuestions.length + 1} <span>→</span></p><h2>${s.q}</h2><p class="tf-help">${s.help}</p><dl class="tf-review">${tfQuestions.map(q => `<div data-tfjump="${TF_STEPS.indexOf(q)}" tabindex="0" role="button"><dt>${tfEsc(tfQ(q).replace(/^(First, |And |Last one: )/, '').replace(/^./, c => c.toUpperCase()))}</dt><dd>${tfEsc(tfAns(q)) || '<span class="tf-skip">Skipped</span>'}</dd></div>`).join('')}</dl><label class="tf-consent"><input type="checkbox" id="tfConsent" ${TF.consent ? 'checked' : ''}><span>I agree to James Cubitt Interiors storing and using my details to respond to my brief, as set out in our <a href="#/privacy">privacy notice</a>. *</span></label><p class="tf-err" role="alert"></p><div class="tf-ok"><button class="tf-btn" data-tfsend>${TF.sending ? 'Sending…' : 'Send my brief'}</button><span class="tf-hint">press <b>Enter ↵</b></span></div></div>`;
    else {
      const v = TF.a[s.id];
      let field = '';
      if (s.type === 'choice' || s.type === 'multi') field = `<div class="tf-opts ${s.opts.length > 6 ? 'two' : ''}" role="${s.type === 'multi' ? 'group' : 'radiogroup'}">${s.opts.map((o, k) => { const on = s.type === 'multi' ? (v || []).includes(o) : v === o; return `<button class="tf-opt ${on ? 'on' : ''}" data-tfopt="${tfEsc(o)}" role="${s.type === 'multi' ? 'checkbox' : 'radio'}" aria-checked="${on}"><kbd>${keys[k]}</kbd><span>${tfEsc(o)}</span>${on ? '<i aria-hidden="true">✓</i>' : ''}</button>`; }).join('')}</div>`;
      else if (s.type === 'long') field = `<textarea class="tf-in" id="tfIn" rows="3" maxlength="4000" placeholder="${s.ph}">${tfEsc(v || '')}</textarea><p class="tf-hint" style="margin-top:8px"><b>Shift ↵</b> for a new line</p>`;
      else field = `<input class="tf-in" id="tfIn" type="${s.type}" placeholder="${s.ph}" value="${tfEsc(v || '')}" autocomplete="${s.ac || 'off'}" maxlength="200" ${s.type === 'tel' ? 'inputmode="tel"' : ''}>`;
      html = `<div class="tf-q"><p class="tf-num">${n} <span>→</span></p><h2>${tfQ(s)}${s.req ? '<sup>*</sup>' : ''}</h2>${s.help ? `<p class="tf-help">${s.help}</p>` : ''}${field}<p class="tf-err" role="alert"></p><div class="tf-ok"><button class="tf-btn" data-tfok>${s.type === 'multi' ? 'OK' : TF.i === TF_STEPS.length - 3 ? 'Review' : 'OK'} ✓</button><span class="tf-hint">press <b>Enter ↵</b></span></div></div>`;
    }
    stage.classList.remove('in'); stage.style.setProperty('--d', dir > 0 ? '40px' : '-40px');
    stage.innerHTML = html; void stage.offsetWidth; stage.classList.add('in');
    const inp = $('#tfIn', stage); if (inp) { setTimeout(() => { inp.focus({ preventScroll: true }); try { inp.setSelectionRange(inp.value.length, inp.value.length); } catch (e) {} }, 60); inp.oninput = () => { TF.a[s.id] = inp.value; tfSave(); $('.tf-err', stage).textContent = ''; }; }
    $$('[data-tfopt]', stage).forEach(b => b.onclick = () => tfPick(b.dataset.tfopt));
    $$('[data-tfjump]', stage).forEach(d => { d.onclick = () => tfGo(+d.dataset.tfjump); d.onkeydown = e => { if (e.key === 'Enter') { e.stopPropagation(); d.onclick(); } }; });
    $('[data-tfgo]', stage)?.addEventListener('click', () => tfGo(TF.i + 1));
    $('[data-tfok]', stage)?.addEventListener('click', tfNext);
    $('[data-tfsend]', stage)?.addEventListener('click', tfSend);
    const tfc = $('#tfConsent', stage); if (tfc) tfc.onchange = () => { TF.consent = tfc.checked; const e = $('.tf-err', stage); if (e) e.textContent = ''; };
  }
  function tfValid(s){
    const v = TF.a[s.id], err = m => { const e = $('.tf-err', app); if (e) e.textContent = m; return false; };
    if (s.req && (!v || (Array.isArray(v) ? !v.length : !String(v).trim()))) return err(s.type === 'multi' || s.type === 'choice' ? 'Please choose an option to continue.' : 'Please fill this in to continue.');
    if (s.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v || '').trim())) return err('Hmm, that email doesn’t look right.');
    if (s.type === 'tel' && v && String(v).replace(/\D/g, '').length < 7) return err('That phone number looks too short.');
    return true;
  }
  function tfGo(i){ const d = i > TF.i ? 1 : -1; TF.i = Math.max(0, Math.min(TF_STEPS.length - 2, i)); tfSave(); tfRender(d); }
  function tfNext(){ const s = TF_STEPS[TF.i]; if (['text', 'email', 'tel', 'long', 'choice', 'multi'].includes(s.type) && !tfValid(s)) return; if (s.type === 'review') return tfSend(); tfGo(TF.i + 1); }
  function tfPick(o){
    const s = TF_STEPS[TF.i];
    if (s.type === 'multi') { const cur = new Set(TF.a[s.id] || []); cur.has(o) ? cur.delete(o) : cur.add(o); TF.a[s.id] = [...cur]; tfSave(); tfRender(0); return; }
    TF.a[s.id] = o; tfSave(); tfRender(0); setTimeout(() => { if (TF_STEPS[TF.i] === s) tfGo(TF.i + 1); }, 380);
  }
  async function tfSend(){
    if (TF.sending) return;
    for (const q of tfQuestions) if (!tfValid(q)) { tfGo(TF_STEPS.indexOf(q)); setTimeout(() => tfValid(q), 80); return; }
    const tfc = $('#tfConsent', app); if (tfc && !tfc.checked) { const e = $('.tf-err', app); if (e) e.textContent = 'Please tick the box to agree to our privacy notice.'; tfc.focus(); return; }
    TF.sending = true; tfRender(0);
    const a = TF.a, details = { 'Type of space': a.sector, 'Services': (a.services || []).join(', '), 'Location': a.location, 'Size': a.size, 'Budget': a.budget, 'Start': a.timeline, 'Heard about us': a.source || '' };
    const ok = await sendEnquiry({ kind: 'brief', name: (a.name || '').trim(), company: (a.company || '').trim(), email: (a.email || '').trim(), phone: (a.phone || '').trim(), subject: `Project brief: ${a.sector} · ${a.location}`, message: (a.message || '').trim(), details });
    TF.sending = false; TF.sentOnline = ok;
    if (!ok) {
      const body = [`Name: ${a.name}`, `Company: ${a.company}`, `Email: ${a.email}`, `Phone: ${a.phone || ''}`, '', ...Object.entries(details).map(([k, v]) => `${k}: ${v}`), '', 'About the project:', a.message || ''].join('\n');
      TF.mailto = `mailto:info@jamescubittinteriors.com?subject=${encodeURIComponent('Project brief: ' + a.company)}&body=${encodeURIComponent(body)}`;
      if (FORM_DEMO()) TF.sentOnline = true;
    }
    TF.a = {}; try { sessionStorage.removeItem('jci-brief'); } catch (e) {}
    TF.i = TF_STEPS.length - 1; tfRender(1);
  }
  document.addEventListener('keydown', e => {
    if (!$('[data-tf]', app) || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
    const s = TF_STEPS[TF.i], t = e.target, typing = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA');
    if (e.key === 'Enter' && !(t.tagName === 'TEXTAREA' && e.shiftKey) && !(t.tagName === 'A') && !(t.closest && t.closest('[data-tfjump]'))) {
      if (t.tagName === 'BUTTON' && t.closest('.tf-opts')) return;
      e.preventDefault(); if (s.type === 'intro') tfGo(1); else if (s.type !== 'done') tfNext(); return;
    }
    if (!typing && (s.type === 'choice' || s.type === 'multi') && /^[a-j]$/i.test(e.key)) { const o = s.opts['ABCDEFGHIJ'.indexOf(e.key.toUpperCase())]; if (o) { e.preventDefault(); tfPick(o); } }
  });
  function initStartForm(){ const box = $('[data-tf]', app); if (!box) return; if (TF.i === TF_STEPS.length - 1) TF.i = 0; tfRender(1);
    $('[data-tfprev]', box).onclick = () => tfGo(TF.i - 1); $('[data-tfnext]', box).onclick = tfNext; }

  /* ---------- MOSAIC ---------- */
  let tiles = [], mVis = false, mObs;
  const pool = [];
  const makeLayer = (name, cls) => {
    if (name === 'logo') { const d = document.createElement('div'); d.className = 'layer logo-layer ' + (cls||''); d.innerHTML = `<img src="${IMG.logo}" alt=""><b>JAMES CUBITT<small>INTERIORS</small></b>`; return d; }
    const i = document.createElement('img'); i.className = 'layer ' + (cls||''); i.src = IMG[name]; i.alt = ''; return i;
  };
  function initMosaic(m){
    tiles = []; mVis = false; mObs && mObs.disconnect(); if (!m) return;
    [].forEach(def => {
      const [name, wide] = def.split(' ');
      const t = document.createElement('div'); t.className = 'tile' + (wide ? ' wide' : '');
      const l = makeLayer(name); t.appendChild(l); m.appendChild(t);
      tiles.push({ el: t, cur: l, name, busy: false });
    });
    mObs = new IntersectionObserver(es => es.forEach(e => mVis = e.isIntersecting), { threshold: .1 }); mObs.observe(m);
  }
  const dirs = ['l','r','t','b'], opp = { l:'r', r:'l', t:'b', b:'t' };
  setInterval(() => {
    if (!mVis || document.hidden) return;
    const free = tiles.filter(t => !t.busy); if (!free.length) return;
    const t = free[Math.floor(Math.random()*free.length)];
    const used = tiles.map(x => x.name), opts = pool.filter(c => !used.includes(c));
    const next = (t.name !== 'logo' && !used.includes('logo') && Math.random() < .18) ? 'logo' : opts[Math.floor(Math.random()*opts.length)];
    const d = dirs[Math.floor(Math.random()*4)];
    const n = makeLayer(next, 'enter-' + d); t.el.appendChild(n); t.busy = true;
    n.getBoundingClientRect(); n.classList.remove('enter-' + d); t.cur.classList.add('exit-' + opp[d]);
    const old = t.cur; setTimeout(() => { old.remove(); t.cur = n; t.name = next; t.busy = false; }, 1150);
  }, reduce ? 3600 : 900);

  try { document.documentElement.style.setProperty('--lup-bg', 'url("' + IMG.lup_hero + '")'); } catch (e) {}
  try { document.documentElement.style.setProperty('--tg-bg', 'url("' + IMG.tg_cover + '")'); } catch (e) {}
  /* ---------- CAPTION ---------- */
  const caps = ['Afreximbank, Abuja','Diageo, Lagos','Africa Energy Bank','Head Office Building','Head Office Extension'];
  let ci = 0;
  setInterval(() => {
    const cap = P.caption; if (!cap) return;
    cap.style.transform = 'translateY(-120%)'; cap.style.opacity = 0;
    setTimeout(() => { ci = (ci+1)%caps.length; cap.textContent = caps[ci]; cap.style.transition='none'; cap.style.transform='translateY(120%)';
      cap.getBoundingClientRect(); cap.style.transition=''; cap.style.transform=''; cap.style.opacity=1; }, 600);
  }, 3200);

  /* ---------- SCROLL LOOP ---------- */
  const nav = $('#nav'), totop = $('#totop'), ctaBg = $('#ctaBg');
  const footEl = $('.foot'); new IntersectionObserver(es => es.forEach(e => footEl.classList.toggle('in', e.isIntersecting)), { threshold: .25 }).observe(footEl);
  const clamp = (v,a,b) => Math.min(b, Math.max(a, v));
  let lastY = 0;
  function frame(){
    const y = window.scrollY, vh = innerHeight;
    if (y > 120 && y > lastY + 2) nav.classList.add('hide'); else if (y < lastY - 2 || y < 120) nav.classList.remove('hide');
    nav.classList.toggle('solid', y > 60);
    nav.classList.toggle('over-video', !!(P.hero && P.hero.classList.contains('has-video') && document.body.contains(P.hero)) && y < P.hero.offsetHeight - 90);
    totop.classList.toggle('show', y > (P.hero ? P.hero.offsetHeight * .7 : 600)); lastY = y;
    const now = performance.now(), dt = Math.min(.05, (now - lastT) / 1000); lastT = now;
    
    MQ.forEach(m => { if (!m.half) m.half = m.el.scrollWidth / 2; if (!m.half) return;
      m.speed += (m.target * (reduce ? .3 : 1) - m.speed) * .06;
      m.x -= m.speed * dt * m.dir;
      if (m.x <= -m.half) m.x += m.half; if (m.x > 0) m.x -= m.half;
      m.el.style.transform = `translate3d(${m.x}px,0,0)`; });
    const pb = $('#progress'); if (P.article) { const r = P.article.getBoundingClientRect(); pb.style.opacity = 1; pb.style.width = clamp((vh*.5 - r.top)/r.height, 0, 1)*100 + '%'; } else { pb.style.opacity = 0; }
    (P.fills||[]).forEach(b => { const r = b.el.getBoundingClientRect(); const n = Math.round(clamp((vh*.85 - r.top)/(r.height + vh*.35),0,1) * b.words.length); b.words.forEach((w,i) => w.classList.toggle('on', i < n)); });
    if (reduce) return;
    (P.bleeds||[]).forEach(({ s, img }) => { const r = s.getBoundingClientRect(); if (r.bottom > 0 && r.top < vh) { const p = (vh - r.top)/(vh + r.height); img.style.transform = s.classList.contains('proj-cover') ? `translate3d(0,${(p-.5)*-6}%,0)` : `translate3d(0,${(p-.5)*-18}%,0) scale(${1.08 - p*.06})`; } });
    (P.pins||[]).forEach(h => { const nx = h.nextElementSibling; if (!nx) return;
      h.style.top = Math.min(0, vh - h.offsetHeight) + 'px';
      const p = clamp(1 - nx.getBoundingClientRect().top / vh, 0, 1);
      h.style.transform = `translate3d(0,${-p * 40}px,0) scale(${1 - .07 * p})`; h.style.opacity = 1 - .65 * p; h.style.visibility = nx.getBoundingClientRect().top <= 0 ? 'hidden' : ''; });
    const pr = P.projs||[];
    pr.forEach((c,i) => { const nx = pr[i+1]; let s = 1, d = 0;
      if (nx) { const cr = c.getBoundingClientRect(), nr = nx.getBoundingClientRect(); const p = clamp(1 - (nr.top - cr.top)/cr.height, 0, 1); s = 1 - p*.06; d = p*.55; }
      c.style.transform = `scale(${s})`; c.querySelector('.dim').style.opacity = d; });
    const er = end.getBoundingClientRect();
    if (er.top < vh && er.bottom > 0) { const p = clamp((vh - er.top)/er.height,0,1); ctaBg.style.transform = `translate3d(0,${(p-.5)*14}%,0) scale(1.05)`; }
  }
  function raf(t){ if (lenis) lenis.raf(t); frame(); requestAnimationFrame(raf); }
  requestAnimationFrame(raf);
  totop.addEventListener('click', () => toTop());


  /* ---------- website content from the staff portal (CMS) ---------- */
  // On jamescubittinteriors.com, published content edited in the staff portal replaces the built-in content.
  const cleanHtml = v => typeof v !== 'string' ? v : v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/&lt;(\/?)(strong|b|em|i|br)\s*\/?&gt;/gi, '<$1$2>')
    .replace(/&lt;a href="(https?:\/\/[^"\s]+|mailto:[^"\s]+|#\/[^"\s]*)"&gt;([\s\S]*?)&lt;\/a&gt;/gi, '<a href="$1">$2</a>');
  const cleanDeep = v => Array.isArray(v) ? v.map(cleanDeep) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, cleanDeep(x)])) : cleanHtml(v);
  const cleanUrl = v => String(v || '').replace(/["'<>\s]/g, '');

  /* ---------- site settings from the CMS: contact details, social links, search text, announcement ---------- */
  let SITE_SEO = {};
  const SITE_DEF = { email: 'info@jamescubittinteriors.com', phone: '+234 704 577 1218', tel: 'tel:+2347045771218', address: '8th Floor, Leadway Marble House, Lagos',
    social: { facebook: 'https://www.facebook.com/james.cubitt.interiors', x: 'https://twitter.com/jamescubittint', linkedin: 'https://linkedin.com/company/jamescubittinteriors', youtube: 'https://www.youtube.com/@jamescubittinteriors', instagram: 'https://www.instagram.com/james.cubitt.interiors' } };
  function applySite(s){
    if (!s) return; SITE_SEO = s.seo || {};
    const pairs = [];
    if (s.email && s.email !== SITE_DEF.email) pairs.push([SITE_DEF.email, s.email]);
    if (s.phone && s.phone !== SITE_DEF.phone) pairs.push([SITE_DEF.tel, 'tel:' + s.phone.replace(/[^\d+]/g, '')], [SITE_DEF.phone, s.phone]);
    if (s.address && s.address !== SITE_DEF.address) pairs.push([SITE_DEF.address, s.address]);
    const soc = Object.entries(SITE_DEF.social).filter(([k, v]) => s.social && s.social[k] && s.social[k] !== v && /^https:\/\//.test(s.social[k])).map(([k, v]) => [v, s.social[k]]);
    const walk = root => {
      if (pairs.length) { const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n; while ((n = tw.nextNode())) { let v = n.nodeValue; const o = v; pairs.forEach(([a, b]) => { if (v.includes(a)) v = v.split(a).join(b); }); if (v !== o) n.nodeValue = v; } }
      root.querySelectorAll('a[href]').forEach(a => { let h = a.getAttribute('href'); const o = h; pairs.forEach(([x, y]) => { if (h.includes(x)) h = h.split(x).join(y); }); soc.forEach(([x, y]) => { if (h === x) h = y; }); if (h !== o) a.setAttribute('href', h); });
    };
    walk(document.body); document.querySelectorAll('template').forEach(t => walk(t.content));
    const an = s.announcement || {}, today = new Date().toISOString().slice(0, 10);
    if (an.enabled && an.text && (!an.from || an.from <= today) && (!an.until || an.until >= today)) {
      const key = 'jci-ann-' + [...(an.text + (an.link || ''))].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) | 0, 7);
      let gone = false; try { gone = sessionStorage.getItem(key) === '1'; } catch (e) {}
      if (!gone && !document.getElementById('annBar')) {
        const bar = document.createElement('div'); bar.id = 'annBar'; bar.className = 'ann-bar' + (an.style === 'dark' ? ' dark' : ''); bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', 'Announcement');
        const safe = /^(https?:\/\/|#\/|mailto:)/.test(an.link || '') ? an.link : '';
        const t = document.createElement('span'); t.textContent = an.text; bar.appendChild(t);
        if (safe && an.label) { const a = document.createElement('a'); a.href = safe; a.textContent = an.label; if (/^https?:/.test(safe)) { a.target = '_blank'; a.rel = 'noopener'; } bar.appendChild(a); }
        const x = document.createElement('button'); x.type = 'button'; x.setAttribute('aria-label', 'Close announcement'); x.textContent = '×'; bar.appendChild(x);
        x.onclick = () => { bar.remove(); document.body.classList.remove('has-ann'); document.documentElement.style.removeProperty('--ann-h'); try { sessionStorage.setItem(key, '1'); } catch (e) {} };
        document.body.prepend(bar); document.body.classList.add('has-ann');
        const fit = () => document.documentElement.style.setProperty('--ann-h', bar.offsetHeight + 'px'); fit(); addEventListener('resize', fit);
      }
    }
    if (SITE_SEO.home && !routeStr()) { if (SITE_SEO.home.title) document.title = SITE_SEO.home.title; }
  }
  async function loadCMS(){
    const c = window.JCI_SUPABASE; if (!c || !c.url || !c.key) return;
    try { const r = await fetch(`${c.url.replace(/\/$/, '')}/rest/v1/cms_site?select=*&id=eq.1`, { headers: { apikey: c.key } }); if (r.ok) applySite((await r.json())[0]); } catch (e) {}
    const get = t => fetch(`${c.url.replace(/\/$/, '')}/rest/v1/${t}?select=*&published=eq.true&order=sort.asc`, { headers: { apikey: c.key } }).then(r => r.ok ? r.json() : null).catch(() => null);
    const [arts, projs, jobs, press, testi, svcs] = await Promise.all(['cms_articles', 'cms_projects', 'cms_jobs', 'cms_press', 'cms_testimonials', 'cms_services'].map(get));
    const swap = (arr, rows) => { arr.length = 0; rows.forEach(r => arr.push(r)); };
    if (Array.isArray(projs) && projs.length) {
      swap(PROJECTS, projs.map(r => ({ id: r.slug, name: cleanHtml(r.name), client: cleanHtml(r.client || r.name), sector: r.sector, loc: cleanHtml(r.location), year: cleanHtml(r.year), duration: cleanHtml(r.duration), service: cleanHtml(r.service), tag: cleanHtml(r.tag || r.service), hero: cleanUrl(r.hero), gallery: (r.gallery || []).map(cleanUrl), text: (r.paragraphs || []).map(cleanHtml), video: r.video === 'IFFV' ? 'IFFV' : undefined, youtube: ((String(r.video || '').match(/(?:shorts\/|youtu\.be\/|[?&]v=|embed\/)([\w-]{11})/) || [])[1]) || undefined, leed: !!r.leed, awards: [] })));
      const hs = projs.filter(r => r.home_feature).sort((a, b) => a.home_sort - b.home_sort).map(r => r.slug); if (hs.length) HOME_STACK = hs;
    }
    if (Array.isArray(arts) && arts.length) swap(ARTICLES, arts.map(r => cleanDeep({ id: r.slug, series: r.series, edition: r.edition, topic: r.topic, cats: r.cats, title: r.title, standfirst: r.standfirst, author: r.author || {}, authors: r.authors || undefined, hero: cleanUrl(r.hero), heroAlt: r.hero_alt, body: r.body || [], cta: r.cta, ctaText: r.cta || undefined, ctaHref: r.cta_href || undefined, ctaLabel: r.cta_label || undefined, external: r.external_url || undefined })).map(a => { (a.body || []).forEach(b => { if (b[0] === 'img') b[1] = cleanUrl(b[1]); }); if (a.author) a.author.img = cleanUrl(a.author.img); (a.authors || []).forEach(x => x.img = cleanUrl(x.img)); return a; }));
    if (Array.isArray(jobs) && jobs.length) swap(JOBS, jobs.map(r => cleanDeep({ id: r.slug, title: r.title, dept: r.dept, reports: r.reports, loc: r.location, type: r.type, closed: r.closed, summary: r.summary, sections: r.sections || [] })));
    if (Array.isArray(press) && press.length) swap(PRESS, press.map(r => ({ src: cleanHtml(r.source), title: cleanHtml(r.title), url: cleanUrl(r.url) })));
    if (Array.isArray(svcs) && svcs.length) swap(SERVICES, svcs.map(r => ({ name: cleanHtml(r.name), img: cleanUrl(r.img), text: cleanHtml(r.text), items: (r.items || []).map(cleanHtml) })));
    if (Array.isArray(testi) && testi.length) swap(TESTI, testi.map(r => ({ q: cleanHtml(r.quote), n: cleanHtml(r.name), c: cleanHtml(r.company) })));
  }

  setLangUI(); chrome();
  (window.JCI_SUPABASE ? Promise.race([loadCMS(), new Promise(r => setTimeout(r, 3500))]) : Promise.resolve()).catch(() => {}).finally(() => navigate());
})();
