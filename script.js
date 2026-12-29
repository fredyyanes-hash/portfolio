/* =============================================================
   script.js – Fredy J Yanes Portfolio (Enhanced)
   ============================================================= */

// ==================== DATA ====================
const moreProjects = [
  {
    title: "HarborTrust Credit Union",
    description: "A fictional credit union website designed and built with my I-4 Studio team for the Advanced Interactive Design II class at Valencia College, then turned into a live, working prototype on GitHub Pages.",
    category: "Web Design",
    image: "images/harbortrust/cover-showcase.webp",
    imageAlt: "A HarborTrust website and digital platform showcase: the lighthouse logo above a desktop monitor and three more page previews",
    details: {
      overview: "HarborTrust Credit Union is a fictional client created for a class project, so it has no real members, accounts or products. My team, an agency we named I-4 Studio, designed its website in Figma. We chose a lighthouse as the brand mark, built a shared design system, and designed the screens for personal and business banking, loans, financial education, community pages, locations and appointments, and membership. After the design was done, I helped turn those screens into a live site you can click through.",
      role: "UX/UI Director on a team project – I helped lead the design team, ran the technical team's meetings, helped finish the design system, and designed and built high-fidelity screens. I then translated the final Figma design into the live HTML, CSS and JavaScript prototype, using Claude as a coding assistant.",
      tools: ["Figma", "HTML", "CSS", "JavaScript", "GitHub Pages", "Claude"],
      challenge: "The team had already designed the whole site, so the live version had to match the Figma design exactly. My job was not to redesign anything but to make a static design feel like a real website: forms that can be completed, menus that open, calculators that work and pages that respond as you move through them.",
      solution: "I built every page in plain HTML, CSS and JavaScript from the Figma design and published the site on GitHub Pages. I kept the team's colors, type and layouts as designed, and added behavior on top: pop-ups and flows that guide a visitor from \"Become a Member\" to an application, live loan calculators, a branch locator, an appointment scheduler and a rate comparison tool.",
      processTitle: "From Figma Screens to a Working Site",
      updates: [
        { title: "Designed as a team", text: "We worked as the I-4 Studio agency, with separate groups for the design system and the technical build. We picked the lighthouse as the primary logo direction, with an anchor and a sun as backups, and agreed on one design system for the whole site." },
        { title: "Built the pages from Figma", text: "I translated the finished screens one page at a time, matching spacing, color and type to the design. Every page has a version for desktop and one for phones." },
        { title: "Made the flows work", text: "Choosing \"Apply Now\" asks whether you are already a member, then leads to the right application form. There are forms for each account and loan, plus a membership sign-up. The forms are a prototype: nothing you type is sent or stored." },
        { title: "Added tools that respond", text: "The calculators update as you type, the locations page filters and gives directions, the appointment tool ends with a calendar file you can add to your own calendar, and the comparison tool can highlight the differences between accounts." },
        { title: "Added motion without changing the design", text: "Photos move slightly as you scroll, pages fade between each other, menus slide open and the leadership cards flip to show a short bio. Visitors who ask their device for less motion get a calmer version." },
        { title: "Checked accessibility", text: "I ran an automated accessibility check across the pages and fixed what it found: labeled form fields, one main area per page, keyboard focus in menus and pop-ups, and clearer text color where it was too light." },
        { title: "Published it", text: "The site lives in a GitHub repository and is served by GitHub Pages, so every update goes live and anyone can open the real site." }
      ],
      gallery: [
        { src: "images/harbortrust/devices-home.webp", alt: "The HarborTrust home page on a laptop and on a phone: the lighthouse logo, the headline Banking Built Around You and the secure login panel", caption: "The home page on a laptop and a phone." },
        { src: "images/harbortrust/devices-calculators.webp", alt: "The HarborTrust loan calculators page on a laptop next to the loans page on a phone", caption: "The loan calculators on a laptop and the loans page on a phone." },
        { src: "images/harbortrust/logo-in-office.webp", alt: "A concept mockup of the HarborTrust lighthouse logo on the brick wall of a bank office where two people shake hands, with the logo repeated on a laptop and a folder", caption: "Concept mockup: the logo on a branch wall, a laptop and a folder." },
        { src: "images/harbortrust/logo-team-wall.webp", alt: "A concept mockup of a group of smiling people giving a thumbs up in front of a large HarborTrust lighthouse logo on a wall", caption: "Concept mockup: the logo as a wall graphic behind a team." }
      ],
      outcome: "A complete, clickable prototype of a fictional credit union, live online. Built in a studio-style class (I-4 Studio) where our team worked like a small agency for a client. I turned the team's Figma design into a working website and adjusted it where the site needed it. HarborTrust is our fictional client for this class project, created to show what we can build together.",
      link: { href: "https://fredyyanes-hash.github.io/HarborTrust-Credit-Union/", label: "Visit the Live Site" },
    }
  },
  {
    title: "Corazón Cocina Mexicana",
    description: "Brand refresh and four-page website for Corazón Cocina Mexicana, a family-owned Mexican restaurant in Orlando, built for my Interactive Graphic Design classes at Valencia College and published live on GitHub Pages.",
    category: "Web Design",
    image: "images/corazon/cover-collage.webp",
    details: {
      overview: "Corazón Cocina Mexicana is a real family-owned restaurant in Orlando. I redesigned its website and refreshed its brand while keeping every piece of real content: the family story, hours, address and all 93 menu items. The finished site has four pages (Home, Lunch, Dinner and Bar menus) built on a new vector logo system, the restaurant's own warm colors and a bold, photo-led layout.",
      role: "Brand Designer & Front-End Developer – I set the project goals, art-directed the new logo and turned it into vector files, designed the layouts and a small design system, and built the site in hand-coded HTML, CSS and JavaScript.",
      tools: ["Adobe Photoshop", "Adobe Illustrator", "HTML", "CSS", "JavaScript", "SVG Vector Tracing", "GitHub Pages"],
      challenge: "The original site set thin blue text over busy photos and had no menu preview or ordering path, and the logo was a 484 × 340 px image in colors that didn't fit the food. My first redesign fixed the structure but looked like a template: rounded cards, serif and script type, and Aztec patterns everywhere. My goals were to make it feel high end and authentic without falling into cliché, use fewer images, keep animation light and make it accessible.",
      solution: "I rebuilt every page in plain CSS with no framework. Two typefaces (Oswald for headlines, DM Sans for text), the restaurant's original terracotta, gold, cream and dark brown, flat square cards and menus laid out like a printed menu replaced the template look. The Aztec greca pattern became one small accent line, so the agave and heart logo and real restaurant photos carry the culture.",
      processTitle: "From Template to Brand",
      stats: [
        { value: "PNG → SVG", label: "logo, from a 484 × 340 px image to vectors" },
        { value: "1 → 14", label: "logo files: color, black, white and horizontal" },
        { value: "2 → 0", label: "code libraries loaded from other sites" },
        { value: "0 → 4", label: "pages live online" }
      ],
      updates: [
        { title: "Started from my own goals", text: "I opened the project by listing what was wrong with my first version: it didn't look high end, the cards felt outdated, and I wasn't sure about the Aztec styling, the number of images, the animation or accessibility. Keeping all of the restaurant's real content was the one rule." },
        { title: "Kept the content, changed the look", text: "A script moved all 93 menu items from the old pages, so nothing was retyped. Each menu now reads like a printed menu: two columns, the price on the right and category tabs that stay on screen. Lunch, Dinner and Bar link from solid color blocks instead of more photos." },
        { title: "Redrew the logo", text: "The new mark keeps the agave and the heart, since corazón means heart, in agave gold and terracotta on dark brown. I traced it into vector paths and matched the artwork leaf by leaf, then made 14 files: color, black and white versions, stacked and horizontal, with transparent backgrounds." },
        { title: "Built a mini design system", text: "Six colors checked for contrast, two typefaces, square buttons, a five-star rating and one greca accent line. The horizontal logo fits the header bar, and the white logo anchors the footer next to Instagram, Facebook, Yelp and Google review links." },
        { title: "Put the brand in the restaurant", text: "I placed the logo on a framed wall sign behind a mariachi band, on a bartender's apron and on a server's apron and cap. The color version holds up on a dark wall and the one-color version reads clearly on fabric." },
        { title: "Added motion with restraint", text: "The Lunch and Dinner pages open with a slow, scrolling strip of restaurant photos behind a darker gradient that keeps the headline readable. The motion stops for visitors who ask their device for less motion, and dropping the outside code libraries made the pages lighter." },
        { title: "Published it", text: "I moved the site into a GitHub repository and launched it on GitHub Pages, so every update goes live and anyone can see the real site at any time." }
      ],
      gallery: [
        { src: "images/corazon/devices-mockup.webp", alt: "The Corazón homepage on a laptop and the Lunch menu page on a phone", caption: "The homepage on a laptop and the Lunch menu on a phone." },
        { src: "images/corazon/design-system.webp", alt: "Corazón mini design system: six brand colors with contrast ratios, Oswald and DM Sans type, buttons, a five-star rating, the greca accent and the logo on a server's and a bartender's apron", caption: "The mini design system: colors, type, buttons and the greca accent, with the brand on a server's and a bartender's apron." },
        { src: "images/corazon/logo-system.webp", alt: "Corazón logo system: stacked and horizontal logos in color, black and white on light and dark backgrounds", caption: "The logo system: stacked and horizontal versions in color, black and white." },
        { src: "images/corazon/phones.webp", alt: "Three phone screens of the Corazón site: the Lunch menu, the Dinner menu and the footer", caption: "On a phone: the Lunch and Dinner menus and the footer." }
      ],
      outcome: "A dated restaurant site became a branded, four-page website anyone can visit, with a logo system the restaurant can use from a favicon to a storefront sign. The project taught me that a brand depends on small details, and that setting clear goals at the start makes every later decision easier. Next I'd add online reservations, a Spanish version and a full accessibility audit.",
      link: { href: "https://fredyyanes-hash.github.io/Corazon/", label: "Visit the Live Site" },
    }
  },
  {
    title: "Voyageur Fine Wines",
    description: "eCommerce website for Voyageur Fine Wines, a fictional family winery in Temecula, California, designed for my User Interface Design class at Valencia College and redesigned and launched in 2026.",
    category: "Web Design",
    image: "images/voyageur/cover-collage.webp",
    details: {
      overview: "Voyageur Fine Wines is a fictional family winery in Temecula, California, founded in 1984 by Samuel Altavilla. I planned the brand and its online store in my User Interface Design class: a creative brief, two personas, wireframes and a prototype. In 2026 I compared the prototype with leading family winery sites and with my own plan, then redesigned it and published it. The site now has a homepage that shows the wines, a shop with filters, a product page for each of the 12 wines, a cart and checkout, a Wine Club, a Visit page, Our Story and a Blog.",
      role: "UX/UI Designer & Front-End Developer – I wrote the creative brief and personas, drew the wireframes, designed the screens in Figma, and directed the research, the redesign and the launch of the coded site.",
      tools: ["Figma", "Adobe Photoshop", "Adobe Illustrator", "React", "TypeScript", "Tailwind CSS", "Vite", "GitHub Pages"],
      challenge: "The prototype looked as polished as real winery sites, but the substance was missing. It named no founder or year, the About Us link reloaded the homepage, the homepage showed no bottles or prices, and product pages had only a description, notes and reviews. My personas needed more: Marissa, 28, wants to find a wine by price or occasion without the jargon, and Camilo, 54, wants pairings and expert recommendations. All of it was in my wireframes but had not been built.",
      solution: "I chose three changes, each tied to a persona and to my brief. First, tell the family story: a new hero line, \"Family grown in Temecula since 1984\", and an Our Story page. Second, show the wines early and make them easy to find, with four featured bottles on the homepage and shop filters for price and occasion. Third, give every bottle a richer page with Wine Facts, pairings, a winemaker's note and related wines, plus a Blog for wine education. A midnight blue, rust and ember palette with Cormorant Garamond, Lora and Jost type holds it together.",
      processTitle: "From Prototype to Live Store",
      stats: [
        { value: "1 → 3", label: "rows of shop filters: type, price and occasion" },
        { value: "7 → 9", label: "pages, adding Our Story and the Blog" },
        { value: "0 → 4", label: "wines shown on the homepage" },
        { value: "0 → 3", label: "blog articles, each with its own page" }
      ],
      updates: [
        { title: "Planned the brand", text: "I started with word association, color and typeface studies and a creative brief. The audience is affluent wine enthusiasts aged 21 to 55, from collectors to newcomers shopping for gifts, and the brief asks the site to build trust with a national audience." },
        { title: "Wrote two personas", text: "Marissa Lopez, 28, enjoys wine but is not an expert. She wants a price range, a search by occasion and plain language. Camilo Ricci, 54, loves to learn. He wants pairing suggestions, expert recommendations and details about each varietal." },
        { title: "Wireframed the store", text: "My wireframes set the structure: a homepage, a catalog, a product detail page with Wine Facts, Pairs Well With and Recommended Products, a cart and checkout, and a member area. The navigation planned Shop, Visit, Wine Club, About Us and Blog." },
        { title: "Compared it with real wineries", text: "I reviewed the prototype against family wineries such as Sokol Blosser, Wente, Jordan and B Cellars. They name the family and its history up front, show the wines early and keep the club in view. My prototype matched their look but not their substance, which gave me three priorities." },
        { title: "Led with the family and the wines", text: "The homepage now opens with the heritage line and two clear actions, Shop Wines and Join the Club. An Our Wines row shows four bottles with the price, the member price and an Add to Cart button. Full-width photo bands became image and text split layouts, and a generic vision block became \"A Family Story, Four Decades Deep\"." },
        { title: "Made the shop easy to search", text: "Filters grew from wine type alone to three rows: Type, Price and Occasion, with choices such as Dinner Party, Gift, Celebration and Everyday. A live count shows how many wines match, and each card adds a plain taste label such as \"Light and refreshing\" next to the formal notes." },
        { title: "Built a richer product page", text: "Every bottle now has Wine Facts cards for taste profile, blend and appellation, a Pairs Well With list, a winemaker's note, member reviews and a You May Also Like row. The buy box shows one clear price with the member price beside it." },
        { title: "Published and polished it", text: "I moved the design from a Figma file into a GitHub repository and published it on GitHub Pages, restoring and compressing 23 photos that the export had dropped. Every page and every wine has its own address, the club plans show real prices and bottle counts, and the footer links to real pages." }
      ],
      gallery: [
        { src: "images/voyageur/devices-mockup.webp", alt: "The Voyageur homepage on a laptop and the Pinot Noir product page on a phone", caption: "The homepage on a laptop and a product page on a phone." },
        { src: "images/voyageur/design-system.webp", alt: "Voyageur design system: six brand colors, the grape logo, Cormorant Garamond, Lora and Jost type, buttons, price filters and a wine card", caption: "The design system: colors, logo, type, buttons, filters and the wine card." },
        { src: "images/voyageur/product-page.webp", alt: "The Voyageur Pinot Noir product page with its Wine Facts, Pairs Well With list and winemaker's note", caption: "The product page: Wine Facts, pairings and the winemaker's note." },
        { src: "images/voyageur/phones.webp", alt: "Three phone screens of the Voyageur site: the shop with its filters, a product page and the Our Story page", caption: "On a phone: the shop filters, a product page and Our Story." }
      ],
      outcome: "A good-looking prototype became a live store that tells a family's story, lets a shopper find a bottle by price or occasion and explains every wine in plain words. The project taught me to check a finished design against my own brief and personas, because the gaps I found were features I had already planned. Next I'd add the Food and Gift Card sections from my catalog wireframe, an email signup for the Wine Club and a more refined phone layout.",
      link: { href: "https://fredyyanes-hash.github.io/Voyageur/", label: "Visit the Live Site" },
    }
  },
  {
    title: "Back 2 The Future",
    description: "Fan redesign of the Back to the Future movie poster, drawn in Illustrator for a 2024 vector class assignment and reworked in 2026 for my portfolio review class into a campaign with billboards and an 8 ft lobby standee.",
    category: "Vector Illustration",
    image: "images/bttf/cover-billboard.webp",
    details: {
      overview: "Back 2 The Future is my fan redesign of the Back to the Future movie poster. It began in 2024 as Job 02, Vector Movie Poster, in my Vector Illustration class (GRA2156). The assignment: design a poster for a movie of your choice while emulating the style of a designer from a set list. I paired Back to the Future with Morag Myerscough and drew Marty, Doc Brown, Einstein and the DeLorean in vector. In 2026 I reworked the poster for my portfolio review class with a new Myerscough-inspired palette, then carried it into a campaign: a city billboard, a street poster, a billboard at night and an 8 ft layered floor standee for a theater lobby.",
      role: "Illustrator & Designer – I drew the characters and the DeLorean in vector, recolored the poster with a palette inspired by Morag Myerscough, and extended it into billboards and an 8 ft layered floor standee.",
      tools: ["Adobe Illustrator", "Adobe Photoshop"],
      challenge: "The brief asked for a poster that looks more like the designer's style than the movie's and doesn't recreate an existing poster, but still reads as a real movie poster: the title, top billing, at least three lines of credits, a release date, and studio logos and a rating in vector. Everything had to be made in Illustrator, with no photos, Image Trace, pre-made artwork, drop shadows, glows or blend modes, and a limited palette of CMYK global swatches. In 2026 the same illustration also had to hold up from a poster to a billboard to an 8 ft standee.",
      solution: "I sat Marty on the hood of the DeLorean, with the gull-wing doors open and Doc and Einstein beside it, and set them on a road of bright stripes that leads to the title. The bold, geometric color comes from Morag Myerscough's public art, and the BACK 2 THE FUTURE title is set in a blocky 80s style, in perspective.",
      processTitle: "From Sketches to Campaign",
      stats: [
        { value: "15 → 5", label: "thumbnail sketches narrowed to refined layouts" },
        { value: "1 → 3", label: "formats: poster, billboard and floor standee" },
        { value: "8 ft", label: "layered floor standee for a theater lobby" },
        { value: "2024 → 2026", label: "from class assignment to portfolio review campaign" }
      ],
      updates: [
        { title: "Brainstormed the film", text: "I started with word association: time travel, flux, 88 mph, the clock tower, Hill Valley in 1955 and 1985, the lightning strike and the hoverboard chase. For the style I listed neon and metallic colors, lightning, clocks and wires, retro-futurism and blocky 80s type." },
        { title: "Studied the film and a designer", text: "I collected screenshots from the movie and noted what stood out: the neon time machine, Marty in a cap and in sunglasses, and how much the placement of the characters matters. For my designer study I chose Morag Myerscough, whose bold colors and geometric patterns gave the poster its energy." },
        { title: "Sketched 15 ideas, then 5", text: "The brief asked for 15 thumbnails, each a unique concept with the main image, the title and a block for credits. Mine used the DeLorean, Marty, the hoverboard and the clock tower. I refined my top 5 with clean lines, the full title and the credit block. The final layout grew out of those: Marty with the DeLorean, the gull-wing doors open and a bold title in perspective." },
        { title: "Drew it in vector", text: "Following the brief, I made the whole poster in Illustrator with no photos or effects. I drew Marty, Doc Brown, Einstein and the DeLorean with clean outlines, then built the striped road, the arrows and the title around them, with top billing, credits and studio logos laid out like a real movie poster." },
        { title: "Reworked it for portfolio review", text: "In 2026 I went back to the poster for my portfolio review class and changed only its color. I kept the drawing as it was, finished coloring the outlines and moved the palette closer to Myerscough: pink, orange, yellow, green and purple stripes behind a teal DeLorean." },
        { title: "Took it to the street", text: "In Photoshop I placed the poster on a city billboard, on a brick wall under a rail bridge and on a billboard at night, to see how it reads at street scale, by day and after dark." },
        { title: "Built an 8 ft lobby standee", text: "I split the artwork into layers for an 8 ft floor standee: a back panel, a raised layer with the DeLorean and the characters, a raised title, and a base with COMING SOON, SUMMER 2027 and Myerscough-style color bars. Then I placed it in a theater lobby mockup." }
      ],
      gallery: [
        { src: "images/bttf/lobby-standee.webp", alt: "The Back 2 The Future floor standee in a movie theater lobby, with the DeLorean and characters raised off the back panel and a purple base that reads Coming Soon, Summer 2027", caption: "The 8 ft layered floor standee in a theater lobby." },
        { src: "images/bttf/street-poster.webp", alt: "The Back 2 The Future poster on a brick wall under a rail bridge, with bicycles parked on the wet sidewalk below", caption: "The poster on a street wall." },
        { src: "images/bttf/night-billboard.webp", alt: "The Back 2 The Future poster lit up on a roadside billboard at night, with streetlights and passing cars", caption: "The billboard at night." },
        { src: "images/bttf/sketches.webp", alt: "Pencil sketches for the poster: a page of 15 numbered thumbnails and a page of 5 refined layouts with Marty and the DeLorean", caption: "The 15 thumbnail sketches and the 5 refined layouts that led to the final poster.", size: "small" },
        { src: "images/bttf/full-poster.webp", alt: "The full Back 2 The Future poster in a silver Coming Soon display frame: Marty sits on the hood of the DeLorean with Doc and Einstein beside it, under the title and cast names, with the credits and studio logos at the bottom", caption: "The finished poster in a Coming Soon frame.", size: "poster" }
      ],
      outcome: "A 2024 class assignment became a small campaign that shows one illustration working at every size, from a poster to a billboard to an 8 ft standee. Coming back to it two years later showed me how much color alone can change a finished piece, and building the standee made me think of the artwork in layers instead of as one flat image.",
    }
  },
  {
    title: "AllergyGuard Pro",
    description: "A mobile app that helps restaurant servers check a guest's allergies against the whole menu, explain each answer and keep a record. A solo UX/UI project for my Advanced Interactive Design II class in fall 2026, from interviews to 51 high-fidelity screens and a clickable prototype.",
    category: "UI/UX Design",
    image: "images/allergyguard/cover-phones.webp",
    imageAlt: "The AllergyGuard Pro app icon and wordmark next to three phone screens: the allergen picker, the results for 54 dishes and a dish detail",
    details: {
      overview: "AllergyGuard Pro is a mobile app for restaurant staff, with the tagline \"Allergy checks at the speed of service.\" When a guest names a food allergy, the server confirms it, taps the allergens, and the app checks every dish and sub-recipe on the menu. Each dish comes back Safe, Modify, Unsafe or Unverified, with the reason and the exact ingredient path, and the server logs a consult so the restaurant has a record of what the guest was told. It was the Freelance Job project in my Advanced Interactive Design II class in fall 2026, for AllergyGuard Technologies, a fictional food-safety startup in Orlando from the class brief. The sample restaurant, Harbor & Vine, is fictional too.",
      role: "UX/UI Designer (solo) – I did the research and interviews, the information architecture, wireframes, visual identity and design system, 51 high-fidelity screens for iPhone and an interactive Figma prototype with 7 flows.",
      tools: ["Figma", "Figma Make", "Adobe Photoshop", "Adobe Stock", "Phosphor Icons"],
      challenge: "During a busy service, a server has seconds to tell a guest which dishes are safe. The answer lives in a binder, sub-recipes, supplier labels and one chef's memory. Hidden sources like stocks, butters and oils get missed, and nothing records what the guest was told. It matters: about 1 in 10 U.S. adults has a food allergy (FARE; Gupta et al., 2019), and in a CDC study of 278 restaurants only 33% of servers had any food allergy training (Radke et al., 2017).",
      solution: "Servers are the primary users, and chefs and managers review what the app can't confirm. Every status pairs an icon, a word and a color, never color alone, and Unverified adds a dashed border so it reads even in grayscale. Each flagged dish shows the path, not just the verdict, like Tilefish › Seafood velouté › Shrimp stock, with the allergen marked in highlighter yellow. Unverified dishes go to a chef, with a script for the server to tell the guest, and every consult saves the table, seat, allergens, dishes, staff and time, then locks.",
      processTitle: "From the Guest's Question to a Saved Record",
      stats: [
        { value: "5", label: "interviews with kitchen staff" },
        { value: "18", label: "secondary sources, from the CDC and FDA to FARE" },
        { value: "48 → 51", label: "grayscale wireframes to high-fidelity screens" },
        { value: "7", label: "clickable flows in the Figma prototype" }
      ],
      updates: [
        { title: "Researched the problem", text: "I interviewed 5 kitchen staff, from an executive chef to a line cook, and read 18 secondary sources. A menu analysis of the client's 14 sample dishes showed that reading one dish's notes takes about 33 seconds before any cross-checking, and that 6 of the 14 share one chicken stock. I also audited 5 tools and practices, from the paper binder to Toast KDS, and none of them records the answer given to the guest." },
        { title: "Defined who it's for", text: "Eight insights shaped the product, among them: speed is safety, trust needs a reason, and no record means no defense. My primary persona is Maya Torres, a server who says \"I can't tell a guest 'I think it's fine'\". She is a composite built from the research, not a real participant. The goals were a full check in 3 taps or fewer and under 30 seconds, a reason for every flag and no guessing." },
        { title: "Mapped the structure", text: "I made a sitemap, a content outline and 3 user flows, then drew 48 grayscale wireframes. The app settled on five tabs: Service, Check, Consults, Menu and Profile. The main flow runs from Service to Allergens, Results, Dish detail and a saved consult, with error paths for missing fields, a check that didn't finish and an Unverified dish." },
        { title: "Cut the scope (Oct 15)", text: "After instructor feedback that the first plan was too big, I made servers the primary user, cut features like AI ingredient review, dark mode and camera label scanning, and started the main flow after the server confirms the allergens with the guest. Spanish moved into Profile." },
        { title: "Rebranded from amber to teal (Nov 7)", text: "The first visual direction was amber. I rebuilt the palette around teal (#0E7490), moved Modify from amber to violet so it could never be mistaken for a warning, and kept yellow only as a highlighter for allergens. The mark is a shield with a check on a teal app icon, set with Inter and DM Mono." },
        { title: "Reworked it after review (Nov 19)", text: "My instructor's note was that \"much of the app appears similar to a low-fidelity wireframe.\" I added teal header bands, solid status chips, tinted summary tiles, a status-colored edge on each dish card, icon tiles on menu rows, back links on Menu and Consults and a profile photo, and set 12 px as the minimum text size everywhere." },
        { title: "Planned the usability test", text: "I wrote a test plan for 3 participants, 2 servers and 1 sous chef, covering the check, explain, Unverified, log, search and settings tasks. The sessions haven't been run yet, so this case study reports no test results." }
      ],
      gallery: [
        { src: "images/allergyguard/welcome-in-hand.webp", alt: "A smiling server in a white apron holds up a phone showing the AllergyGuard Pro welcome screen, with the shield app icon, the line Every allergy answer, in seconds, and a Get started button", caption: "The Welcome screen in a Photoshop device mockup." },
        { src: "images/allergyguard/allergy-check-flow.webp", alt: "Five phone screens in a row: the Service home with a New allergy check button, the allergen picker with Sesame and Shellfish selected, results for 54 dishes split into Unsafe, Unverified, Modify and Safe, the dish detail for Coriander Scented Red Snapper, and a Consult saved confirmation for Table 12, Seat 3", caption: "The main flow, from the guest's question to a saved record." },
        { src: "images/allergyguard/key-screens.webp", alt: "Four phone screens: the Menu searched by dish or ingredient, tonight's Consults by table and seat, the Profile with account and preferences, and Accessibility settings with English or Spanish, text size, bold text and reduce motion", caption: "The Menu, Consults, Profile and Accessibility screens." },
        { src: "images/allergyguard/wireframes-to-hifi.webp", alt: "Three pairs of phone screens, each a grayscale wireframe next to its final teal version: the allergen picker, the results list and the dish detail", caption: "Grayscale wireframes next to the final screens." },
        { src: "images/allergyguard/design-system.webp", alt: "The AllergyGuard Pro design system: teal primary colors, a yellow highlighter, ink and background swatches, the Safe, Modify, Unsafe and Unverified status colors and chips, accessibility rules, the shield app icon and wordmark, and Inter and DM Mono type samples", caption: "The color palette, status chips, type and app icon." },
        { src: "images/allergyguard/instructor-review-iteration.webp", alt: "Before and after versions of the Results and Menu screens after the instructor review: the after versions add teal header bands, solid status chips, a colored edge on each dish card and icon tiles on menu rows", caption: "Results and Menu, before and after my instructor's review." }
      ],
      outcome: "A class brief became an app that answers a guest's allergy question for every dish on the menu, with a reason the server can repeat and a record the restaurant can stand behind. Working solo from interviews to prototype taught me to cut scope early and design for the floor, with gloves, glare and noise in mind, and the instructor review showed me that a clear structure only feels finished once color and hierarchy do the work at a glance.",
      link: { href: "https://www.figma.com/proto/n0TbeCpi74YtMMApfxGdsY/Freelance-Job?node-id=277-20&page-id=2%3A18&starting-point-node-id=379%3A2687&t=Iuy1u5hAeA2JDAcv-1", label: "View the Figma Prototype" },
    }
  },
  {
    title: "Cristo Republic Coffee",
    description: "Responsive website for a fictional Salvadoran coffee brand, built for my Interactive Graphic Design classes at Valencia College and refined in 2026 with a front-end shop, a design system pass and a live GitHub Pages launch.",
    category: "Web Design",
    image: "images/cristo/cover-imac-mockup.webp",
    details: {
      overview: "Cristo Republic Coffee is a fictional family coffee brand from the Salvadoran highlands. The six-page site (Home, Shop, Our Coffee, About Us, Blog and a Coffee Club page) tells the brand's story through photography and cultural storytelling, with a shop you can actually click through.",
      role: "UI/UX Designer & Developer – Designed the complete user experience in Figma and Photoshop, then built the site in hand-coded HTML, CSS and JavaScript.",
      tools: ["Figma", "Adobe Photoshop", "HTML/CSS", "JavaScript", "GitHub Pages"],
      challenge: "Create an engaging digital experience that honors Salvadoran coffee traditions while feeling like a real, modern coffee shop online.",
      solution: "Designed an immersive scrolling experience with rich photography, cultural narratives, and a warm earthy color palette inspired by coffee and Salvadoran landscapes.",
      processTitle: "From Critique to Redesign",
      stats: [
        { value: "0 → 12", label: "coffees you can add to a cart" },
        { value: "3.6 → 6.3:1", label: "button text contrast" },
        { value: "119 → 5 MB", label: "total photo weight" },
        { value: "8", label: "revision rounds" }
      ],
      updates: [
        { title: "Started with an honest critique", text: "I opened the redesign with a full UX/UI review of every page comp and the code. The site looked premium but couldn't sell coffee: no product could be added to a cart, white-on-rose text failed contrast at 3.6:1, photos weighed 3 to 16 MB each, and many links went nowhere. I ranked the problems by impact on sales and kept what was already working: the real photography, a consistent header and footer, and a short nav." },
        { title: "Made it shoppable", text: "I added a cart that remembers items between pages, one product template that serves all 12 coffees with grind and quantity options, and an Add to Cart button that is always visible instead of hover-only, which phones can't do. The shop gained category filters, a price sort and tasting-note chips, and a new Coffee Club page makes the case for the subscription using only facts from the site, with no invented reviews or terms." },
        { title: "Built a design system", text: "I cut the type to two faces, Bebas Neue for page titles and Montserrat for everything else, with one size per heading level. Buttons moved to a deeper rose with an espresso-on-gold hover, and both pass WCAG AA. Each page gets one photo-overlay hero, every other section puts the photo beside the text, every page shares one left edge, and one family of thin line icons runs throughout. All of it lives in its own stylesheet, so the original class work stays intact." },
        { title: "Designed for the phone", text: "Before, the nav links disappeared on small screens. Now a hamburger opens a full-screen menu, hero text sits on a soft shade so the photo stays visible, split sections stack cleanly, and everything was tested at phone, tablet and desktop widths." },
        { title: "Iterated, and reversed when it mattered", text: "The work ran in eight revision rounds, each one backed up first and tested in the browser after. In one round I replaced the Shop hero photo and put the headline in a frosted box. In the next I brought the original photo back and swapped the box for a side shade, because the text was covering the photography that makes the brand." },
        { title: "Shipped it", text: "I compressed the published photos from 119 MB to 5 MB and the Our Coffee hero video from 107 MB to 0.9 MB, then launched the site on GitHub Pages." }
      ],
      gallery: [
        { src: "images/cristo/design-system.webp", alt: "Cristo Republic Coffee design system: color palette with contrast checks, Bebas Neue and Montserrat type, pill buttons and layout rules", caption: "The design system: five brand colors checked for WCAG contrast, two typefaces, pill buttons and a short set of layout rules." },
        { src: "images/cristo/phone-mockups.webp", alt: "Three phone screens of the site: the home page, the full-screen menu and the shopping cart", caption: "On a phone: the home page, the full-screen menu and the cart." },
        { src: "images/cristo/hero-after-desktop.webp", alt: "The six pages of the finished site on desktop: Home, Shop, Coffee Club, Our Coffee, About Us and Blog", caption: "The finished site on desktop: Home, Shop, Coffee Club, Our Coffee, About Us and Blog." }
      ],
      outcome: "A good-looking brochure became a store people can shop. A first-time visitor now learns what the brand sells, why it's different and how to buy it on the first screen, on any device, and the site is live for anyone to try.",
      link: { href: "https://fredyyanes-hash.github.io/cristo-republic-coffee/", label: "Visit the Live Site" },
    }
  },
  {
    title: "VoteSource",
    description: "One-page, non-partisan infographic website that turns 2024 voting data into quick visual facts, designed and built for my Advanced Website Design class.",
    category: "Web Design",
    image: "images/votesource/cover-devices-mockup.webp",
    details: {
      overview: "VoteSource is a non-partisan voter education website I designed and built for my Advanced Website Design class. The brief asked for a one-page scrolling infographic that explains voting with neutral facts, encourages people to register and leans toward no party. The finished site walks visitors through five sections (Home, Your Impact, Elections, The Data and Register Now) and ends with a form that sends them a voter information packet.",
      role: "UX/UI Designer & Front-End Developer – I researched the audience, gathered inspiration, drew the desktop and mobile wireframes and comps, then built the site in hand-coded HTML, CSS and JavaScript.",
      tools: ["HTML", "CSS Grid & Flexbox", "CSS Animations", "JavaScript", "Font Awesome", "Adobe Express"],
      challenge: "Voting information is easy to read as political. I had to present turnout and demographic data so it feels neutral to every visitor, and make it quick enough for my audience: mostly 18 to 29 year olds, more than half of whom look for quick visual facts on their phones during commutes and breaks.",
      solution: "I built the page around short, visual facts from the U.S. Census Bureau and Pew Research Center, with the sources listed on the page. A purple gradient sits between red and blue so the color takes no side. Flip cards, hover effects and simple charts keep people scrolling, and the navigation keeps a Register Now button one tap away.",
      processTitle: "From Research to Responsive Site",
      stats: [
        { value: "5", label: "sections in one scrolling page" },
        { value: "2 → 3", label: "screen sizes, from wireframes to mockups" },
        { value: "3 → 1", label: "rows of hero stats on a phone" },
        { value: "3–5 min", label: "target time on the site" }
      ],
      updates: [
        { title: "Studied the audience", text: "I built a target market summary from U.S. Census Bureau 2024 voting and registration tables and Pew Research Center studies. Half of the audience is 18 to 29, and 55% want quick visual facts on social issues, the economy and civic education, read on their phones. That pointed me to a mobile-first design built from short reads." },
        { title: "Gathered inspiration", text: "I collected five pages of infographic references and noted what worked in each: icons paired with percentages, step-by-step timelines, percentage gauges, hover cards with a 3D feel and patriotic colors that add credibility." },
        { title: "Wireframed the story", text: "My desktop and mobile wireframes set the order of the page: a hero with turnout stats and a call to action, quick facts, why every vote matters, the types of elections on a ballot, the demographic charts, election facts, the registration form and a footer with sources." },
        { title: "Designed neutral comps", text: "In the comps, a purple gradient stands for the middle ground between red and blue. Each section gets its own visuals and hover effects, and the form sits on a patriotic backdrop meant to feel like civic duty." },
        { title: "Built it in code", text: "I hand-coded the page with CSS Grid for the layouts, Flexbox for the responsive pieces and CSS animations for subtle transitions. The quick-fact cards flip on hover on a computer and on tap on a phone, and the form has a state dropdown, a date-of-birth picker and a confirmation popup when it is sent." },
        { title: "Refined it after review", text: "After a design review I put the form on a white card with larger, darker labels, redrew the racial breakdown as bars sized to each share instead of four equal circles, fit the hero stats into one row on phones, gave the sections alternating backgrounds and set one heading scale across the page." }
      ],
      gallery: [
        { src: "images/votesource/phones.webp", alt: "Three phone screens of the finished VoteSource site: the hero, the Who Votes in America charts and the Why Every Single Vote Matters section", caption: "On a phone: the hero, the demographic charts and why every vote matters." },
        { src: "images/votesource/device-mockups.webp", alt: "VoteSource mockups on a tablet, a phone and a laptop, each held by a person at a table", caption: "Mockups from my report: the site on a tablet, a phone and a laptop." },
        { src: "images/votesource/target-market.webp", alt: "Target market summary infographic with bars for gender, age, income, marital status, ethnicity and residence, plus interests and a psychographic profile", caption: "The target market summary that shaped the design: who the audience is, what they want and how they browse." }
      ],
      outcome: "VoteSource turns a page of turnout data into a site someone can read on a phone in a few minutes. Every fact comes from a named source, the colors and wording take no side, and the page ends at a form that helps people take the next step. The project taught me to design from the audience out: who they are, how much time they have and what makes them trust the numbers.",
      link: { href: "https://fredyyanes-hash.github.io/VoteSource/", label: "Visit the Live Site" },
    }
  },
  {
    title: "VersaEmerge: Paint It Black",
    description: "Five-page band website redesigned around the song \"Paint It Black\" by VersaEmerge, built for my Interactive Graphic Design classes at Valencia College and published live on GitHub Pages.",
    category: "Web Design",
    image: "images/versaemerge/cover-devices-mockup.webp",
    details: {
      overview: "I redesigned the VersaEmerge band website around a single song, \"Paint It Black.\" The brief asked for a site that tells the song's story through imagery and is easy to navigate. The finished site has five connected pages (Home, The Story, The Band, Tours and a Merch store) in one gothic visual system: dark forest and corridor photography, red-to-pink gradients and glass panels.",
      role: "UI/UX Designer & Front-End Developer – I designed the layouts, type and color in Figma, then moved the code into its own GitHub repository and built each page in React and TypeScript.",
      tools: ["Figma", "Figma Make", "React", "TypeScript", "Tailwind CSS", "Vite", "GitHub Pages"],
      challenge: "The project started as a two-page prototype that only worked inside the Figma preview. The Story, Band and Merch links did nothing, several buttons were only for show, and some photos weighed up to 4.9 MB. I had to turn a good-looking mockup into a real website a fan could use on any device.",
      solution: "I kept the visual system the same on every page and designed each new page around what a fan does next: hear the song, meet the band, find a show or buy a shirt. Each page went in as its own reviewed update, and the site publishes itself to GitHub Pages every time I make a change.",
      processTitle: "From Prototype to Live Site",
      stats: [
        { value: "2 → 5", label: "pages live online" },
        { value: "6 → 17", label: "tour dates in one list" },
        { value: "0 → 3", label: "products you can add to a cart" },
        { value: "4.9 MB → 67 KB", label: "band photo size" }
      ],
      updates: [
        { title: "Published the site", text: "I exported the design from Figma to a GitHub repository and set up automatic publishing, so every update goes live on its own and my class can review the real site at any time." },
        { title: "Told the song's story", text: "The new Story page is built around the \"Paint It Black\" concept and the song's Rolling Stones roots: a forest hero, a Spotify player, a pull quote from the lyric that inspired the site and a paint-drip image frame that ties the visuals to the title. Before, the Story link fell back to the homepage." },
        { title: "Gave the band a page", text: "I grew the homepage's band section into a full Band page with member profiles, a timeline of nine milestones from 2006 to 2025 and a discography list." },
        { title: "Redesigned Tours", text: "Six identical ticket cards became a tour hub: a \"Paint It Black World Tour\" hero with a live countdown, 17 dates in one list with status badges, upcoming and past tabs, a region filter, a city search, three VIP packages and an FAQ. Dates and prices are placeholder content." },
        { title: "Opened a merch store", text: "The homepage's merch button used to do nothing. Now it opens a store with product cards, a quick-view window, a size guide and a working cart. The add-to-cart button shows the running price and asks for a size first, and checkout is labeled \"opens soon\" until a real shop is connected." },
        { title: "Put the logo on apparel", text: "I placed the new Halo Wings logo on a hoodie and a trucker hat to test it as a product graphic, large across a chest and small on a cap panel. It reads clearly at both sizes, so both mockups became the store's lead products." },
        { title: "Made it light and mobile", text: "Every new page works on phones. I converted the heaviest photos to WebP: the band photo went from 4.9 MB to 67 KB with no visible loss, and each product photo is 10 to 42 KB." }
      ],
      gallery: [
        { src: "images/versaemerge/phones.webp", alt: "Four phone screens of the VersaEmerge site: the Story, Band, Tours and Merch pages", caption: "On a phone: the Story, Band, Tours and Merch pages." },
        { src: "images/versaemerge/pages.webp", alt: "Four desktop pages of the VersaEmerge site: The Story, The Band, Tours and the Merch store", caption: "The new pages on desktop: The Story, The Band, Tours and the Merch store." },
        { src: "images/versaemerge/shop-flow.webp", alt: "Merch store quick-view window for the Halo Wings Hoodie next to the slide-out cart", caption: "The shopping flow: pick a color, size and quantity in quick view, then check the slide-out cart." },
        { src: "images/versaemerge/logo-apparel.webp", alt: "The Halo Wings logo on a white hoodie and a trucker hat, next to the logo on its own", caption: "The Halo Wings logo on a hoodie and a trucker hat, the store's lead products." }
      ],
      outcome: "A two-page prototype became a five-page website anyone can visit. Every navigation link now opens a real page, and a fan can find a show or fill a cart in a few taps. Building it for real taught me to plan for what a visitor does next, how each page works on a phone and how heavy each image is.",
      link: { href: "https://fredyyanes-hash.github.io/versaemerge/", label: "Visit the Live Site" },
    }
  },
  {
    title: "Blade Comic Cover",
    description: "Comic book cover painted in Photoshop for my Electronic Imaging class at Valencia College in 2023, inspired by the blood rave scene from the movie BLADE, and reworked in 2026 into a finished, shelf-ready first issue.",
    category: "Illustration",
    image: "images/blade/cover-magazine-mockup.webp",
    imageAlt: "The finished Blade comic cover printed on a comic book lying at an angle on a white surface",
    details: {
      overview: "Blade is a comic book cover I painted for Project 02 in my Electronic Imaging class at Valencia College in 2023. The assignment was to design a cover based on a movie and build it in Photoshop with custom brushes, a pattern, masks, adjustment layers and organized layer groups. I chose the blood rave that opens BLADE: Blade in his leather coat at the center, surrounded by fanged ravers dripping blood, under the caption \"When the hunters become the hunted.\" In 2026 I reworked the cover for my portfolio and placed it on a printed comic, a flat cover and a comic shelf.",
      role: "Illustrator & Designer – I researched the film, wrote the project brief, sketched three rough layouts, painted the cover in Photoshop, made my own brushes and pattern, and set the title and cover type. In 2026 I reworked the cover and presented it in mockups.",
      tools: ["Adobe Photoshop", "Adobe Illustrator"],
      challenge: "The brief asked for a full cover with a title, extra type, a price and logos, painted in color and made in Photoshop, with Illustrator allowed only for outlines. I had to create and use at least 3 custom brushes and 1 pattern, use at least 2 filters, adjustment layers or layer styles, use layer masks, and name and group every layer. The file had to be 8.25 × 10.75 in with an 8 × 10.5 in trim at 150 dpi, worked in RGB and converted to CMYK at the end.",
      solution: "I kept the scene gritty and semi-realistic, with no dialogue, so the image tells the story. Blade stands still at the center in gray and black while a crowd of red ravers closes in behind him, and a blood-spattered wall fills the background. My custom blood splatter brushes carry the blood across the whole cover, and the palette stays to red, black and gray so the title and caption read clearly.",
      processTitle: "From Movie Scene to Comic Shelf",
      stats: [
        { value: "10 + 10", label: "comic cover examples and movie screenshots collected" },
        { value: "3 → 1", label: "rough layouts narrowed to the final cover" },
        { value: "8 × 10.5 in", label: "trim size at 150 dpi, converted to CMYK" },
        { value: "2023 → 2026", label: "from class project to portfolio piece" }
      ],
      updates: [
        { title: "Studied the film and real covers", text: "I collected 10 screenshots from BLADE and 10 comic book covers as references. The opening blood rave gave me the scene: a club, a crowd of vampires and blood coming down from the sprinklers." },
        { title: "Wrote the brief", text: "My brief set the concept: Blade in his leather coat at the center, the ravers around him, a gritty and semi-realistic style, no dialogue, and one caption, \"When the hunters become the hunted,\" to show the role reversal." },
        { title: "Sketched three layouts", text: "I drew three rough layouts in pencil: Blade standing among the ravers, Blade crouched with his sword inside a ring of attackers, and a close-up of Blade swinging his sword. The first one became the final cover, because his calm stance against the crowd says the most about the story." },
        { title: "Painted it in Photoshop", text: "I painted the cover on separate, named layers in groups, so every part could be changed without damaging the rest. I made my own blood splatter brushes and a pattern, used layer masks to blend the figures into the background, and finished it with adjustment layers and layer styles." },
        { title: "Reworked it in 2026", text: "Back in Photoshop, I gave the cover the parts of a real first issue: a new BLADE masthead, glowing red eyes behind his glasses, a redrawn 50 Years badge, a First Issue seal, and a price and UPC box." },
        { title: "Put it in the real world", text: "I placed the finished cover on a printed comic, on a flat cover and on a shelf next to other Marvel comics, to see how it reads in a hand and next to real covers." }
      ],
      gallery: [
        { src: "images/blade/shelf-mockup.webp", alt: "The Blade comic on a white shelf in a clear display stand next to other Marvel comics, with more comics on the shelves above and below", caption: "On a shelf next to other Marvel comics.", size: "poster" },
        { src: "images/blade/flat-cover.webp", alt: "The finished 2026 Blade cover laid flat on a dark surface: Blade in a long black leather coat stands in front of a crowd of red vampire ravers, under a pink and red BLADE masthead, with a Marvel 50 Years badge, a First Issue seal, the caption When the Hunters Become the Hunted and a UPC box", caption: "The finished cover." },
        { src: "images/blade/before-after.webp", alt: "Two versions of the Blade cover side by side: on the left, the 2023 cover with Blade in a black coat in front of a crowd of red ravers on a spattered wall, under a pink BLADE title; on the right, the 2026 version with a new masthead, red eyes, a redrawn 50 Years badge, a First Issue seal and a UPC box", caption: "Left: the cover in 2023. Right: the 2026 rework." },
        { src: "images/blade/sketches.webp", alt: "Three pencil rough layouts for the cover: Blade standing among female vampire ravers, Blade crouched with a sword inside a ring of attackers, and a close-up of Blade swinging his sword", caption: "My three rough layouts. The first one became the final cover.", size: "small" }
      ],
      outcome: "A class assignment became a cover that looks ready for a comic shop shelf. My instructor, Michael Maguire, graded it with \"Excellent work, Fredy. Portfolio worthy!\" Painting it taught me to work in layers and masks instead of on one flat image, and reworking it later showed me how much the cover type and details make a painting read as a real comic.",
    }
  },
  {
    title: "Carbonella's Steakhouse",
    description: "Brand identity for Carbonella's, a French-inspired steakhouse in Orlando's Thornton Park. I first designed it in Illustrator for a 2024 vector class assignment and rebuilt it in 2026 with a new logo, two spot colors and 18 branded mockups.",
    category: "Restaurant Branding",
    image: "images/carbonellas/cover-moodboard.webp",
    imageAlt: "The Carbonella's brand mood board: a burgundy panel with the reversed logo, the color palette and Playfair Display and Jost type samples, next to ten mockups including a gold hot-stamped leather menu, a blade sign, a Bourgogne Blanc bottle, business cards, chef coats and aprons",
    details: {
      overview: "Carbonella's is a fictional French-inspired steakhouse in the Thornton Park neighborhood of Orlando, with the tagline \"Steaks · Wine · Friends.\" It began in fall 2024 as Job 01, Restaurant Branding, in my Vector Illustration class (GRA2156): design a pictographic and typographic logo in Illustrator, in spot colors, and carry it onto a menu cover, a coaster or napkin and one more branded item. In 2026 I came back to it for my portfolio, redesigned the logo, set up a full logo system and placed it on 18 pieces, from leather menu covers and a blade sign to business cards, a wine label and chef coats.",
      role: "Brand Designer – I designed the logo and its color and black versions, chose the type and spot colors, designed the menus and wine label, and placed the brand on signage, print, packaging and uniforms in Photoshop mockups.",
      tools: ["Adobe Illustrator", "Adobe Photoshop"],
      challenge: "The brief asked for a logo that is both a picture and a name, in spot colors only: one version in a single spot color and one in two spot colors plus black. It had to fit a French-inspired steakhouse that mixes a classic steakhouse with a modern, trendy room. In class, everything had to be made in Illustrator, with no Image Trace, AI tools, pre-made art, drop shadows or blend modes. For the portfolio, the logo also had to hold up from a small coaster to a street sign, and in gold foil on leather.",
      solution: "A wine glass forms the bull's face: the bowl is the face, the stem is the muzzle, and burgundy horns with fine gold filigree frame it. The wordmark is set in Playfair Display, a high-contrast serif with a French feel, over a spaced tagline with small horn-shaped swirls. The palette is two spot colors, Carbonellas Burgundy (#6B1917) and Carbonellas Gold (#CDA471), plus black for the one-color version.",
      processTitle: "From Class Logo to Restaurant Brand",
      stats: [
        { value: "2 + K", label: "spot colors, Burgundy and Gold, plus black" },
        { value: "9", label: "logo files: mark, stacked, horizontal and wordmark" },
        { value: "18", label: "branded mockups, from menus to signage" },
        { value: "2024 → 2026", label: "from class assignment to portfolio piece" }
      ],
      updates: [
        { title: "Started from the 2024 logo", text: "My first version was a gold bull head with a red wine glass for a face, next to a tall Bodoni wordmark in rust. I built it in Illustrator in ten steps, from a pencil draft and a traced outline to color studies and two final options. The idea worked, but the mark was flat and the type felt heavy for a French room." },
        { title: "Let the glass become the face", text: "For the new mark, the glass is no longer inside the bull's head. It is the head: the bowl forms the face, the stem runs down to a pointed foot, and the horns curve up from the rim. Gold filigree on the horns and the ears adds the detail of an engraved wine label." },
        { title: "Gave it depth without effects", text: "After the first redraw looked flat, I added a darker burgundy along the outer edges of the horns, a heavier gold outline on the glass, a gold line on the surface of the wine and a wine color that deepens toward the top. All of it is flat color, so it still prints in spot inks." },
        { title: "Set the type and the colors", text: "I replaced Bodoni with Playfair Display and spaced out the tagline, with thin gold rules that end in a small horn-shaped swirl. Then I set the two spot swatches, Carbonellas Burgundy and Carbonellas Gold, and a 100% black for the one-color version." },
        { title: "Built the logo system", text: "The final Illustrator file has nine artboards: the mark in color and black, a stacked logo in color and reversed on burgundy, a horizontal logo in color and black, and the wordmark alone in color, black and reversed." },
        { title: "Designed the menus", text: "For the leather menu covers I designed a Prix Fixe page with four courses and a wine pairing for each, and for the bar a Social Hour card, \"Le Cinq à Sept.\" Both share a gold frame with the same horn swirls in the corners. The dishes and prices are sample content." },
        { title: "Made the mockups feel real", text: "I built the mockups as layered Photoshop files with the logo in Smart Objects. The menu cover logo is hot-stamped in gold foil, pressed into the leather with the grain showing through. The logos on the chef coats and aprons follow the folds of the fabric, and the house white wine got its own label, a Bourgogne Blanc." }
      ],
      gallery: [
        { src: "images/carbonellas/blade-sign.webp", alt: "A cream blade sign with a black frame hanging over a wooden restaurant doorway, showing the Carbonella's bull and wine glass mark above the wordmark and tagline", caption: "The blade sign over the front door." },
        { src: "images/carbonellas/before-after.webp", alt: "Two versions of the Carbonella's logo side by side: on the left, the 2024 logo with a gold bull head holding a red wine glass next to a tall rust Bodoni wordmark; on the right, the 2026 logo where a wine glass forms the burgundy bull's face, next to a Playfair Display wordmark and a tagline with gold swirls", caption: "Left: the logo in 2024. Right: the 2026 redesign." },
        { src: "images/carbonellas/logo-system.webp", alt: "The Carbonella's brand sheet: nine logo versions in color, black and reversed, a palette of Carbonellas Burgundy #6B1917 and Carbonellas Gold #CDA471 spot colors with black, Burgundy Dark, Cream and Cream Shade, and type samples of Playfair Display and Jost", caption: "The logo system, color palette and typography." },
        { src: "images/carbonellas/business-cards.webp", alt: "Two Carbonella's business cards on a pale wood surface: a burgundy back with the gold mark on top of a stack, and a white front with the logo and contact details", caption: "Business cards with the gold mark on a burgundy back." },
        { src: "images/carbonellas/prix-fixe-menu.webp", alt: "A Prix Fixe menu page inside the leather cover, with a gold horn-swirl frame and four courses, each paired with a French wine", caption: "The Prix Fixe page inside the menu cover. Dishes and prices are sample content.", size: "poster" },
        { src: "images/carbonellas/wine-bottle.webp", alt: "A green glass wine bottle with a cream Carbonella's label that reads Bourgogne Blanc, Chardonnay, Réserve de la Maison 2023", caption: "The house white: a Bourgogne Blanc label.", size: "poster" },
        { src: "images/carbonellas/chef-coats.webp", alt: "A black chef coat with the gold logo and a white chef coat with the color logo, side by side on a dark background", caption: "Chef coats with the logo on the chest." },
        { src: "images/carbonellas/social-hour-menu.webp", alt: "A Social Hour bar menu card in a wooden stand, with the Carbonella's logo at the top and a gold frame", caption: "The Social Hour card for the bar." },
        { src: "images/carbonellas/aprons.webp", alt: "Three aprons, gray, white and black, each with the Carbonella's logo on the chest", caption: "Server aprons in three colors." },
        { src: "images/carbonellas/coaster-napkin.webp", alt: "A stack of white square coasters with the color Carbonella's logo next to a folded dark cloth napkin with a tan stripe and the mark in a corner", caption: "A coaster and a cloth napkin for the table." },
        { src: "images/carbonellas/logo-development-2024.webp", alt: "My 2024 logo development in Illustrator, in eight numbered steps: a pencil draft, a traced outline, line variations, color studies, the final mark with color and type studies with Bodoni", caption: "My 2024 logo development, from a pencil draft to type studies with Bodoni.", size: "small" }
      ],
      outcome: "A class logo became a restaurant brand that holds up from a coaster to a street sign and from spot ink to gold foil on leather. Coming back to it two years later taught me to judge a logo by where it will live, not only by how it looks on the artboard, and that depth can come from flat color instead of effects.",
    }
  },
  {
    title: "Nacho Daddy's Taqueria",
    description: "Logo redesign and brand kit for Nacho Daddy's, a Tex-Mex food truck in Orlando. I first designed the badge in 2023 for my Graphic Design Essentials class and rebuilt it in 2026 as a full-color logo system with stationery, a truck wrap and apparel.",
    category: "Restaurant Branding",
    image: "images/nachodaddys/cover-truck-mockup.webp",
    imageAlt: "A black Nacho Daddy's food truck parked on a brick plaza at dusk, wrapped with lime and gold brush strokes, the color mascot badge on the side, the words Tex-Mex Taqueria, Orlando, FL and nachodaddys.com",
    details: {
      overview: "Nacho Daddy's Taqueria is a fictional Tex-Mex food truck in Orlando, Florida, from a class brief. I first designed its logo in spring 2023 in my Graphic Design Essentials class: a black-and-white chef mascot with a mustache, holding a taco and a spatula inside a yellow-green ring. In 2026 I came back to it for my portfolio and turned it into a full-color logo system with a brand kit, a stationery set, a truck wrap and apparel mockups.",
      role: "Brand Designer – I redesigned the logo, built the logo system and brand kit, chose the colors and type, and placed the brand on stationery, a food truck and apparel in Illustrator and Photoshop.",
      tools: ["Adobe Illustrator", "Adobe Photoshop", "Adobe Stock"],
      challenge: "The 2023 badge had a strong character, but it didn't hold up. It was black and white, the ring type was uneven, the circles were slightly oval, and the fine detail got lost at small sizes. Early versions even misspelled the name as \"NACHOS DADDY'S.\" A food truck brand has to read from across the street and still work as a small social icon or a browser favicon.",
      solution: "I kept what worked: the chef, the lone star on the apron, the taco and spatula, the round badge and the mustache. The mascot is now in full color, with white hair and beard, a black shirt and a white apron, inside a true circle with a lime ring, ring type in 8-Heavy and a brush \"Taqueria\" banner. The palette is Charcoal #231F20, Lime #D7E271, Sunny Yellow #F9EC31, Taco Gold #F9B608, Chili Red #DC1113 and Cream #FCF1D9, with Helvetica Neue for body text.",
      processTitle: "From Class Badge to Food Truck Brand",
      stats: [
        { value: "2023 → 2026", label: "from class logo to portfolio redesign" },
        { value: "8", label: "colorways explored, then set aside" },
        { value: "6", label: "logo files, from the badge to a taco favicon" },
        { value: "6", label: "brand colors, from Charcoal to Cream" }
      ],
      updates: [
        { title: "Reviewed the 2023 logo", text: "I put the original badge next to new color versions and listed what to keep and what to change. I kept the chef concept, the lone star, the taco and spatula and the badge format. I changed the uneven arc type, the oval circles and the detail that was too fine to read at small sizes." },
        { title: "Tried eight colorways", text: "I tested eight true-circle versions, from Lone Star navy and Chile Rojo red to Rosa Mexicano pink, each with a different ring font, plus four favicon ideas. I set them all aside and went back to the lime and yellow badge, now with a black shirt, a yellow star and the original 8-Heavy ring type." },
        { title: "Built the logo system", text: "The final set has a primary badge in color, a one-color black badge, a horizontal logo in color and in black with the name over a lime brush banner, a mascot head icon and a taco favicon. For the favicon I took the taco from the mascot's hand and turned it into a vector, so even the smallest mark comes from the logo." },
        { title: "Made a brand kit", text: "One sheet holds the primary logo with its clear space rules, the logo variations, the six colors with hex values, the type, and applications from social avatars to favicons at 48, 32 and 16 pixels." },
        { title: "Rebranded a stationery set", text: "I licensed a vector stationery mockup from Adobe Stock and rebranded it in Illustrator: a folder, letterhead, envelopes, business cards for the owner, a notebook, an ID badge, a phone case, pencils, glasses, a USB drive and round stickers with the badge, the head icon and the taco favicon. The contact details come from the class brief." },
        { title: "Wrapped the truck", text: "For the truck I designed street-style wrap graphics: lime and gold brush strokes, paint splatter, the badge on the side, a Find Us panel with the head icon and the handle @nachodaddys, and the web address on a lime brush stroke. Then I placed them on a food truck mockup." },
        { title: "Put it on apparel", text: "In Photoshop I printed the badge on a cap and a T-shirt, smaller on the cap and larger on the shirt, using blend modes and a displacement map so the print follows the folds and texture of the fabric." }
      ],
      gallery: [
        { src: "images/nachodaddys/before-after.webp", alt: "Two versions of the Nacho Daddy's badge side by side: on the left, the 2023 logo with a black-and-white chef mascot in a yellow-green ring with thin ring type; on the right, the 2026 logo with a full-color mascot, bold 8-Heavy ring type and a brush Taqueria banner", caption: "Left: the logo in 2023. Right: the 2026 redesign." },
        { src: "images/nachodaddys/brand-kit.webp", alt: "The Nacho Daddy's brand kit: a header with the badge, the horizontal logo and the line Tex-Mex Taqueria, Orlando, FL, then the primary logo with clear space notes, logo variations, six color swatches from Charcoal to Cream, 8-Heavy and Helvetica Neue type samples, and applications", caption: "The brand kit: logos, colors, type and applications." },
        { src: "images/nachodaddys/truck-wrap-graphics.webp", alt: "The truck wrap graphics laid out flat: the color badge, a black banner reading Tex-Mex Taqueria, Orlando, FL, a gold Find Us panel with the head icon and @nachodaddys, a lime brush stroke with nachodaddys.com, gold brush strokes and paint splatter", caption: "The wrap graphics before they went on the truck." },
        { src: "images/nachodaddys/stationery-set.webp", alt: "The Nacho Daddy's stationery set on a tan background: a folder, letterhead, envelopes, a phone case, an ID badge, a spiral notebook with the badge, business cards for Sean O'Brian, glasses, a USB drive, pencils and round stickers with the badge, head icon and taco favicon", caption: "The stationery set. The contact details come from the class brief." },
        { src: "images/nachodaddys/cap-and-shirt.webp", alt: "A bearded man adjusting a black cap with a small Nacho Daddy's badge on the front, wearing a black T-shirt with a larger badge printed on the chest", caption: "The badge on a cap and a T-shirt.", size: "poster" },
        { src: "images/nachodaddys/colorway-explorations.webp", alt: "Eight colorways of the Nacho Daddy's badge in navy, red, orange, blue, green, black, pink and brown rings, each with a different font, and four favicon ideas: two mascot heads, an ND monogram and a lone star", caption: "Eight colorways and four favicon ideas I explored and set aside.", size: "small" }
      ],
      outcome: "A black-and-white class logo became a food truck brand that works from the side of a truck to a 16-pixel favicon. Coming back to it three years later taught me to keep what a logo already does well, like its character and its badge shape, and fix what holds it back, like the type, the shape and how it reads at small sizes.",
    }
  }
];

// ==================== UTILITY ====================
function qs(sel, ctx = document) { return ctx.querySelector(sel); }
function qsa(sel, ctx = document) { return [...ctx.querySelectorAll(sel)]; }

// Sizes the glow outline in real pixels so the moving highlight runs along
// each pill's own border line (SVG attributes work in every browser, including Safari).
const GLOW_OFFSET = 100; // matches --container-offset in style.css

function sizeGlow(button) {
  const w = button.offsetWidth;
  const h = button.offsetHeight;
  if (!w || !h) return;
  const style = getComputedStyle(button);
  const radius = parseFloat(style.borderTopLeftRadius) || 0;
  // The SVG is positioned from the padding edge, so step back over the border.
  const borderLeft = parseFloat(style.borderLeftWidth) || 0;
  const borderTop = parseFloat(style.borderTopWidth) || 0;
  // Centre the line on the border itself (not outside it, not inside the pill).
  const inset = (borderLeft || 1) / 2;
  const GLOW_OUTSET = -inset;
  const rw = w + GLOW_OUTSET * 2;
  const rh = h + GLOW_OUTSET * 2;
  const rx = Math.min(radius + GLOW_OUTSET, rh / 2, rw / 2);
  qsa('rect', button).forEach(rect => {
    rect.setAttribute('x', GLOW_OFFSET / 2 - GLOW_OUTSET - borderLeft);
    rect.setAttribute('y', GLOW_OFFSET / 2 - GLOW_OUTSET - borderTop);
    rect.setAttribute('width', rw);
    rect.setAttribute('height', rh);
    rect.setAttribute('rx', rx);
    rect.setAttribute('ry', rx);
  });
}

const glowResizeObserver = 'ResizeObserver' in window
  ? new ResizeObserver(entries => entries.forEach(entry => sizeGlow(entry.target)))
  : null;

function setGlowEffectRx(ctx = document) {
  qsa('.glow', ctx).forEach(element => {
    sizeGlow(element);
    glowResizeObserver?.observe(element);
  });
}

function enhanceGlowButtons(ctx = document) {
  qsa('.btn-primary, .btn-secondary', ctx).forEach(button => {
    button.classList.add('glow');
    if (!button.querySelector('.glow-container')) {
      button.insertAdjacentHTML('beforeend', `
        <svg class="glow-container" aria-hidden="true">
          <rect pathLength="100" stroke-linecap="round" class="glow-blur"></rect>
          <rect pathLength="100" stroke-linecap="round" class="glow-line"></rect>
        </svg>
      `);
    }
  });
  setGlowEffectRx(ctx);
}

(function initGlowEffectRx() {
  setGlowEffectRx();
})();

// ==================== THEME TOGGLE ====================
var currentLanguage = 'en';
const themeToggle = qs('#theme-toggle');
const savedTheme = localStorage.getItem('portfolio-theme');

function setTheme(theme) {
  const isLight = theme === 'light';
  const lang = typeof currentLanguage !== 'undefined' ? currentLanguage : 'en';
  document.body.classList.toggle('light-theme', isLight);
  themeToggle?.setAttribute('aria-pressed', String(isLight));
  themeToggle?.setAttribute(
    'aria-label',
    lang === 'es'
      ? (isLight ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro')
      : (isLight ? 'Switch to dark mode' : 'Switch to light mode')
  );
}

setTheme(savedTheme || 'dark');

themeToggle?.addEventListener('click', () => {
  const nextTheme = document.body.classList.contains('light-theme') ? 'dark' : 'light';
  localStorage.setItem('portfolio-theme', nextTheme);
  setTheme(nextTheme);
});

// ==================== LANGUAGE TOGGLE ====================
const languageToggle = qs('#language-toggle');
const savedLanguage = localStorage.getItem('portfolio-language') || 'en';

const enToEs = {
  'Home': 'Inicio',
  'About': 'Acerca',
  'Projects': 'Proyectos',
  'Contact': 'Contacto',
  'Resume': 'Résumé',
  'View Resume': 'Ver Résumé',
  "HI, I'M FREDY J YANES": 'HOLA, SOY FREDY J YANES',
  "I'm an Interactive Graphic Designer and former Chef de Cuisine. I create branding, menus, promotions and websites for the hospitality industry.": 'Soy Diseñador Gráfico Interactivo y ex Chef de Cuisine. Creo branding, menús, promociones y sitios web para la industria de la hospitalidad.',
  'Selected Work': 'Trabajos Seleccionados',
  'Featured Case Study': 'Caso de Estudio Destacado',
  'from class assignment to portfolio piece': 'de tarea de clase a pieza de portafolio',
  'One project fully documented from problem to solution.': 'Un proyecto documentado por completo, del problema a la solución.',
  'GRAPHIC': 'DISEÑADOR',
  'DESIGNER': 'GRÁFICO',
  'From fine dining kitchens to digital interfaces — I bring the same precision, systems thinking, and obsession with craft to every brief.': 'De cocinas de alta gastronomía a interfaces digitales: llevo la misma precisión, pensamiento de sistemas y obsesión por el oficio a cada proyecto.',
  'See My Work': 'Ver Mi Trabajo',
  'Get in Touch': 'Hablemos',
  'scroll': 'desplazar',
  'About': 'Acerca',
  'me.': 'de mí.',
  "I built my career in professional kitchens — working my way from entry-level roles to Chef de Cuisine across high-volume and fine dining environments. Precision, consistency, and execution under pressure weren't soft skills. They were survival.": 'Construí mi carrera en cocinas profesionales, avanzando desde puestos iniciales hasta Chef de Cuisine en entornos de alto volumen y alta gastronomía. La precisión, la consistencia y la ejecución bajo presión no eran habilidades blandas. Eran supervivencia.',
  "The pivot to design was intentional, not accidental. After years in leadership I wanted a creative challenge that matched my standards. Graphic & Interactive Design at Valencia College gave me that — and it turns out a kitchen and a design system aren't that different. Both run on prep, structure, refinement, and delivery.": 'El cambio hacia el diseño fue intencional, no accidental. Después de años liderando equipos, quería un reto creativo que estuviera a la altura de mis estándares. Graphic & Interactive Design en Valencia College me dio eso, y resulta que una cocina y un sistema de diseño no son tan distintos. Ambos funcionan con preparación, estructura, refinamiento y entrega.',
  'I approach design the same way I approached the kitchen: with discipline, clarity, and a focus on delivering work that performs.': 'Abordo el diseño de la misma forma en que abordé la cocina: con disciplina, claridad y enfoque en entregar trabajo que funcione.',
  "Let's Work Together": 'Trabajemos Juntos',
  'Copy email address': 'Copiar dirección de correo',
  'What I Work With': 'Herramientas y Enfoques',
  'Brand Identity': 'Identidad de Marca',
  'Typography': 'Tipografía',
  'Print Design': 'Diseño Impreso',
  'Digital Design': 'Diseño Digital',
  'Illustration': 'Ilustración',
  'What I Bring': 'Lo Que Aporto',
  'Systems Thinking': 'Pensamiento Sistémico',
  'Execution Under Pressure': 'Ejecución Bajo Presión',
  'Precision': 'Precisión',
  'Leadership': 'Liderazgo',
  'Process-Driven': 'Orientado al Proceso',
  'Adaptability': 'Adaptabilidad',
  'Calm in Complexity': 'Calma en la Complejidad',
  'Featured Project': 'Proyecto Destacado',
  'Selected case study — UX to front-end': 'Caso de estudio seleccionado: de UX a front-end',
  'Web Design · Advanced Web Design · Valencia College': 'Diseño Web · Diseño Web Avanzado · Valencia College',
  'E-commerce Redesign': 'Rediseño E-commerce',
  'Read the Case Study': 'Leer el Caso de Estudio',
  'More Projects': 'Más Proyectos',
  'A range of work across branding, illustration, packaging, and UI — built while learning to think like a designer.': 'Una variedad de trabajos en branding, ilustración, empaque e UI, desarrollados mientras aprendía a pensar como diseñador.',
  'Scroll left': 'Desplazar a la izquierda',
  'Scroll right': 'Desplazar a la derecha',
  "Let's Build Something.": 'Construyamos Algo.',
  "I'm actively looking for junior design roles and internships in Orlando and beyond — particularly in agencies, hospitality brands, lifestyle brands, or digital product teams where strong process matters as much as the final deliverable.": 'Estoy buscando activamente roles junior de diseño e internships en Orlando y más allá, especialmente en agencias, marcas de hospitalidad, marcas lifestyle o equipos de producto digital donde un proceso sólido importe tanto como el resultado final.',
  'I respond fast and I come prepared.': 'Respondo rápido y llego preparado.',
  'Graphic & Interactive Design': 'Diseño Gráfico e Interactivo',
  'Close modal': 'Cerrar modal',
  'Close project': 'Cerrar proyecto',
  'Toggle menu': 'Abrir o cerrar menú',
  'Display settings': 'Opciones de visualización',
  'Go to project 1': 'Ir al proyecto 1',
  'Go to project 2': 'Ir al proyecto 2',
  'Go to project 3': 'Ir al proyecto 3',
  'Go to project 4': 'Ir al proyecto 4',
  'Go to project 5': 'Ir al proyecto 5',
  'Go to project 6': 'Ir al proyecto 6',
  'Go to project 7': 'Ir al proyecto 7',
  'Go to project 8': 'Ir al proyecto 8',
  'Go to project 9': 'Ir al proyecto 9',
  'Go to project 10': 'Ir al proyecto 10',
  'Branding & Promotional': 'Branding y Promoción',
  'Web Design': 'Diseño Web',
  'UI/UX Design': 'Diseño UI/UX',
  'Print Design': 'Diseño Impreso',
  'Branding': 'Branding',
  'Vector Illustration': 'Ilustración Vectorial',
  'Restaurant Branding': 'Branding de Restaurante',
  'Comprehensive promotional campaign for a romantic comedy film featuring vibrant poster design, social media ads, and billboard campaign.': 'Campaña promocional integral para una comedia romántica con pósters vibrantes, anuncios para redes sociales y vallas publicitarias.',
  "Logo redesign and brand kit for Nacho Daddy's, a Tex-Mex food truck in Orlando. I first designed the badge in 2023 for my Graphic Design Essentials class and rebuilt it in 2026 as a full-color logo system with stationery, a truck wrap and apparel.": "Rediseño de logo y kit de marca para Nacho Daddy's, un food truck Tex-Mex en Orlando. Diseñé la insignia en 2023 para mi clase de Graphic Design Essentials y la reconstruí en 2026 como un sistema de logos a todo color, con papelería, rotulación del camión y ropa.",
  "Nacho Daddy's Taqueria is a fictional Tex-Mex food truck in Orlando, Florida, from a class brief. I first designed its logo in spring 2023 in my Graphic Design Essentials class: a black-and-white chef mascot with a mustache, holding a taco and a spatula inside a yellow-green ring. In 2026 I came back to it for my portfolio and turned it into a full-color logo system with a brand kit, a stationery set, a truck wrap and apparel mockups.": "Nacho Daddy's Taqueria es un food truck Tex-Mex ficticio en Orlando, Florida, de un brief de clase. Diseñé su logo en la primavera de 2023 en mi clase de Graphic Design Essentials: una mascota de chef en blanco y negro con bigote, que sostiene un taco y una espátula dentro de un anillo amarillo verdoso. En 2026 volví a él para mi portafolio y lo convertí en un sistema de logos a todo color con kit de marca, papelería, rotulación del camión y mockups de ropa.",
  "Brand Designer – I redesigned the logo, built the logo system and brand kit, chose the colors and type, and placed the brand on stationery, a food truck and apparel in Illustrator and Photoshop.": "Diseñador de Marca – Rediseñé el logo, armé el sistema de logos y el kit de marca, elegí los colores y la tipografía, y apliqué la marca en papelería, un food truck y ropa en Illustrator y Photoshop.",
  "The 2023 badge had a strong character, but it didn't hold up. It was black and white, the ring type was uneven, the circles were slightly oval, and the fine detail got lost at small sizes. Early versions even misspelled the name as \"NACHOS DADDY'S.\" A food truck brand has to read from across the street and still work as a small social icon or a browser favicon.": "La insignia de 2023 tenía un personaje fuerte, pero no funcionaba del todo. Era en blanco y negro, el texto del anillo era desigual, los círculos eran algo ovalados y el detalle fino se perdía en tamaños pequeños. Las primeras versiones incluso escribían mal el nombre como \"NACHOS DADDY'S.\" La marca de un food truck tiene que leerse desde el otro lado de la calle y seguir funcionando como un ícono pequeño en redes o como favicon del navegador.",
  "I kept what worked: the chef, the lone star on the apron, the taco and spatula, the round badge and the mustache. The mascot is now in full color, with white hair and beard, a black shirt and a white apron, inside a true circle with a lime ring, ring type in 8-Heavy and a brush \"Taqueria\" banner. The palette is Charcoal #231F20, Lime #D7E271, Sunny Yellow #F9EC31, Taco Gold #F9B608, Chili Red #DC1113 and Cream #FCF1D9, with Helvetica Neue for body text.": "Mantuve lo que funcionaba: el chef, la estrella solitaria en el delantal, el taco y la espátula, la insignia redonda y el bigote. La mascota ahora es a todo color, con cabello y barba blancos, camisa negra y delantal blanco, dentro de un círculo perfecto con anillo lima, texto del anillo en 8-Heavy y una banda de pincel con \"Taqueria\". La paleta es Charcoal #231F20, Lime #D7E271, Sunny Yellow #F9EC31, Taco Gold #F9B608, Chili Red #DC1113 y Cream #FCF1D9, con Helvetica Neue para el texto.",
  "From Class Badge to Food Truck Brand": "De la insignia de clase a la marca del food truck",
  "from class logo to portfolio redesign": "del logo de clase al rediseño para el portafolio",
  "colorways explored, then set aside": "combinaciones de color exploradas y descartadas",
  "logo files, from the badge to a taco favicon": "archivos de logo, de la insignia al favicon del taco",
  "brand colors, from Charcoal to Cream": "colores de marca, de Charcoal a Cream",
  "Reviewed the 2023 logo": "Revisé el logo de 2023",
  "I put the original badge next to new color versions and listed what to keep and what to change. I kept the chef concept, the lone star, the taco and spatula and the badge format. I changed the uneven arc type, the oval circles and the detail that was too fine to read at small sizes.": "Puse la insignia original junto a nuevas versiones a color y anoté qué mantener y qué cambiar. Mantuve el concepto del chef, la estrella solitaria, el taco y la espátula y el formato de insignia. Cambié el texto en arco desigual, los círculos ovalados y el detalle demasiado fino para leerse en tamaños pequeños.",
  "Tried eight colorways": "Probé ocho combinaciones de color",
  "I tested eight true-circle versions, from Lone Star navy and Chile Rojo red to Rosa Mexicano pink, each with a different ring font, plus four favicon ideas. I set them all aside and went back to the lime and yellow badge, now with a black shirt, a yellow star and the original 8-Heavy ring type.": "Probé ocho versiones en círculo perfecto, del azul marino Lone Star y el rojo Chile Rojo al rosa Rosa Mexicano, cada una con otra fuente en el anillo, más cuatro ideas de favicon. Las descarté todas y volví a la insignia lima y amarilla, ahora con camisa negra, estrella amarilla y el texto original en 8-Heavy.",
  "Built the logo system": "Armé el sistema de logos",
  "The final set has a primary badge in color, a one-color black badge, a horizontal logo in color and in black with the name over a lime brush banner, a mascot head icon and a taco favicon. For the favicon I took the taco from the mascot's hand and turned it into a vector, so even the smallest mark comes from the logo.": "El conjunto final tiene una insignia principal a color, una insignia negra a una tinta, un logo horizontal a color y en negro con el nombre sobre una banda de pincel lima, un ícono con la cabeza de la mascota y un favicon de taco. Para el favicon tomé el taco de la mano de la mascota y lo convertí en vector, así hasta la marca más pequeña sale del logo.",
  "Made a brand kit": "Hice un kit de marca",
  "One sheet holds the primary logo with its clear space rules, the logo variations, the six colors with hex values, the type, and applications from social avatars to favicons at 48, 32 and 16 pixels.": "Una sola hoja reúne el logo principal con sus reglas de espacio libre, las variaciones del logo, los seis colores con sus valores hex, la tipografía y aplicaciones desde avatares para redes hasta favicons de 48, 32 y 16 píxeles.",
  "Rebranded a stationery set": "Rediseñé un set de papelería",
  "I licensed a vector stationery mockup from Adobe Stock and rebranded it in Illustrator: a folder, letterhead, envelopes, business cards for the owner, a notebook, an ID badge, a phone case, pencils, glasses, a USB drive and round stickers with the badge, the head icon and the taco favicon. The contact details come from the class brief.": "Licencié un mockup vectorial de papelería en Adobe Stock y le apliqué la marca en Illustrator: carpeta, hoja membretada, sobres, tarjetas de presentación para el dueño, libreta, credencial, funda de teléfono, lápices, lentes, una memoria USB y stickers redondos con la insignia, el ícono de la cabeza y el favicon del taco. Los datos de contacto vienen del brief de clase.",
  "Wrapped the truck": "Rotulé el camión",
  "For the truck I designed street-style wrap graphics: lime and gold brush strokes, paint splatter, the badge on the side, a Find Us panel with the head icon and the handle @nachodaddys, and the web address on a lime brush stroke. Then I placed them on a food truck mockup.": "Para el camión diseñé gráficos de rotulación de estilo urbano: trazos de pincel lima y dorados, salpicaduras de pintura, la insignia en el costado, un panel Find Us con el ícono de la cabeza y el usuario @nachodaddys, y la dirección web sobre un trazo lima. Luego los coloqué en un mockup de food truck.",
  "Put it on apparel": "Lo llevé a la ropa",
  "In Photoshop I printed the badge on a cap and a T-shirt, smaller on the cap and larger on the shirt, using blend modes and a displacement map so the print follows the folds and texture of the fabric.": "En Photoshop estampé la insignia en una gorra y una camiseta, más pequeña en la gorra y más grande en la camiseta, con modos de fusión y un mapa de desplazamiento para que la impresión siga los pliegues y la textura de la tela.",
  "Left: the logo in 2023. Right: the 2026 redesign.": "Izquierda: el logo en 2023. Derecha: el rediseño de 2026.",
  "The brand kit: logos, colors, type and applications.": "El kit de marca: logos, colores, tipografía y aplicaciones.",
  "The wrap graphics before they went on the truck.": "Los gráficos de rotulación antes de pasar al camión.",
  "The stationery set. The contact details come from the class brief.": "El set de papelería. Los datos de contacto vienen del brief de clase.",
  "The badge on a cap and a T-shirt.": "La insignia en una gorra y una camiseta.",
  "Eight colorways and four favicon ideas I explored and set aside.": "Ocho combinaciones de color y cuatro ideas de favicon que exploré y descarté.",
  "A black-and-white class logo became a food truck brand that works from the side of a truck to a 16-pixel favicon. Coming back to it three years later taught me to keep what a logo already does well, like its character and its badge shape, and fix what holds it back, like the type, the shape and how it reads at small sizes.": "Un logo de clase en blanco y negro se convirtió en la marca de un food truck que funciona desde el costado del camión hasta un favicon de 16 píxeles. Volver a él tres años después me enseñó a mantener lo que un logo ya hace bien, como su personaje y su forma de insignia, y corregir lo que lo frena, como la tipografía, la forma y cómo se lee en tamaños pequeños.",
  'Overview': 'Resumen',
  'My Role': 'Mi Rol',
  'Tools': 'Herramientas',
  'The Challenge': 'El Reto',
  'The Solution': 'La Solución',
  'Outcome': 'Resultado',
};

Object.assign(enToEs, {
  'A complete integrated marketing campaign for the romantic comedy film "Alpha Beta Gamma". The project encompassed multiple deliverables including theatrical posters, social media content, and outdoor advertising to build anticipation and drive ticket sales.': 'Una campaña integral de marketing para la comedia romántica "Alpha Beta Gamma". El proyecto incluyó múltiples entregables, como pósters teatrales, contenido para redes sociales y publicidad exterior para generar expectativa e impulsar ventas.',
  'Lead Designer – Responsible for developing the visual identity, creating all promotional materials, and ensuring brand consistency across all touchpoints.': 'Diseñador líder: responsable de desarrollar la identidad visual, crear todos los materiales promocionales y asegurar consistencia de marca en cada punto de contacto.',
  'Create a cohesive visual identity that captures the playful yet romantic tone of the film while standing out in a crowded entertainment market.': 'Crear una identidad visual cohesiva que capture el tono juguetón y romántico de la película mientras destaca en un mercado de entretenimiento saturado.',
  "Developed a vibrant color palette and dynamic composition style featuring the main characters in engaging scenarios. Used bold typography and energetic layouts to convey the film's comedic nature.": 'Desarrollé una paleta vibrante y un estilo de composición dinámico con los personajes principales en escenarios llamativos. Usé tipografía audaz y layouts enérgicos para comunicar el carácter cómico de la película.',
  'The campaign successfully generated buzz across social media platforms and contributed to strong opening weekend attendance.': 'La campaña generó conversación en redes sociales y contribuyó a una asistencia sólida durante el fin de semana de estreno.',
  'Designed an immersive scrolling experience with rich photography, cultural narratives, and a warm earthy color palette inspired by coffee and Salvadoran landscapes.': 'Diseñé una experiencia inmersiva con fotografía rica, narrativa cultural y una paleta cálida inspirada en el café y los paisajes salvadoreños.',
});

Object.assign(enToEs, {
  'Web Design · UX · Front-End': 'Diseño Web · UX · Front-End',
  'Discount Beds Belfast': 'Discount Beds Belfast',
  'A local bed shop with a dated website that was hard to use on phones and gave shoppers little reason to trust it.': 'Una tienda local de camas con un sitio web anticuado, difícil de usar en el teléfono y que daba pocos motivos a los compradores para confiar.',
  'I first redesigned it as a ten-week class project at Valencia College, from research and Figma mockups to a coded prototype. In 2026 I rebuilt it as a complete nine-page responsive site, with a new shop menu, fuller product pages, and delivery, returns and FAQ pages.': 'Primero lo rediseñé como un proyecto de clase de diez semanas en Valencia College, desde la investigación y los mockups en Figma hasta un prototipo codificado. En 2026 lo reconstruí como un sitio responsivo completo de nueve páginas, con un nuevo menú de tienda, páginas de producto más completas y páginas de entregas, devoluciones y preguntas frecuentes.'
});

Object.assign(enToEs, {
  'Responsive website for a fictional Salvadoran coffee brand, built for my Interactive Graphic Design classes at Valencia College and refined in 2026 with a front-end shop, a design system pass and a live GitHub Pages launch.': 'Sitio web responsive para una marca ficticia de café salvadoreño, creado en mis clases de Diseño Gráfico Interactivo en Valencia College y mejorado en 2026 con una tienda front-end, un sistema de diseño y su publicación en GitHub Pages.',
  'Cristo Republic Coffee is a fictional family coffee brand from the Salvadoran highlands. The six-page site (Home, Shop, Our Coffee, About Us, Blog and a Coffee Club page) tells the brand\'s story through photography and cultural storytelling, with a shop you can actually click through.': 'Cristo Republic Coffee es una marca familiar ficticia de café de las montañas de El Salvador. El sitio de seis páginas (Inicio, Tienda, Nuestro Café, Nosotros, Blog y Coffee Club) cuenta la historia de la marca con fotografía y narrativa cultural, y tiene una tienda que se puede recorrer de verdad.',
  'UI/UX Designer & Developer – Designed the complete user experience in Figma and Photoshop, then built the site in hand-coded HTML, CSS and JavaScript.': 'Diseñador UI/UX y desarrollador: diseñé la experiencia completa en Figma y Photoshop y luego construí el sitio a mano en HTML, CSS y JavaScript.',
  'Create an engaging digital experience that honors Salvadoran coffee traditions while feeling like a real, modern coffee shop online.': 'Crear una experiencia digital atractiva que honre las tradiciones del café salvadoreño y se sienta como una tienda de café moderna y real en línea.',
  'Visit the Live Site': 'Ver el sitio en vivo',
  'View the Figma Prototype': 'Ver el prototipo en Figma'
});

Object.assign(enToEs, {
  'From Critique to Redesign': 'De la crítica al rediseño',
  'The Process': 'El proceso',
  'coffees you can add to a cart': 'cafés que puedes agregar al carrito',
  'button text contrast': 'contraste del texto en botones',
  'total photo weight': 'peso total de las fotos',
  'revision rounds': 'rondas de revisión',
  'Started with an honest critique': 'Empecé con una crítica honesta',
  'I opened the redesign with a full UX/UI review of every page comp and the code. The site looked premium but couldn\'t sell coffee: no product could be added to a cart, white-on-rose text failed contrast at 3.6:1, photos weighed 3 to 16 MB each, and many links went nowhere. I ranked the problems by impact on sales and kept what was already working: the real photography, a consistent header and footer, and a short nav.': 'Comencé el rediseño con una revisión UX/UI completa de cada página y del código. El sitio se veía premium pero no podía vender café: ningún producto se podía agregar al carrito, el texto blanco sobre rosa no pasaba el contraste con 3.6:1, las fotos pesaban de 3 a 16 MB cada una y muchos enlaces no llevaban a ninguna parte. Ordené los problemas según su impacto en las ventas y conservé lo que ya funcionaba: la fotografía real, un encabezado y pie de página consistentes y un menú corto.',
  'Made it shoppable': 'Lo hice comprable',
  'I added a cart that remembers items between pages, one product template that serves all 12 coffees with grind and quantity options, and an Add to Cart button that is always visible instead of hover-only, which phones can\'t do. The shop gained category filters, a price sort and tasting-note chips, and a new Coffee Club page makes the case for the subscription using only facts from the site, with no invented reviews or terms.': 'Agregué un carrito que recuerda los productos entre páginas, una sola plantilla de producto para los 12 cafés con opciones de molienda y cantidad, y un botón Agregar al carrito siempre visible en lugar de solo al pasar el cursor, algo que los teléfonos no pueden hacer. La tienda ganó filtros por categoría, orden por precio y etiquetas de notas de sabor, y una nueva página del Coffee Club presenta la suscripción usando solo datos del sitio, sin reseñas ni condiciones inventadas.',
  'Built a design system': 'Creé un sistema de diseño',
  'I cut the type to two faces, Bebas Neue for page titles and Montserrat for everything else, with one size per heading level. Buttons moved to a deeper rose with an espresso-on-gold hover, and both pass WCAG AA. Each page gets one photo-overlay hero, every other section puts the photo beside the text, every page shares one left edge, and one family of thin line icons runs throughout. All of it lives in its own stylesheet, so the original class work stays intact.': 'Reduje la tipografía a dos familias, Bebas Neue para los títulos de página y Montserrat para todo lo demás, con un solo tamaño por nivel de encabezado. Los botones pasaron a un rosa más profundo con hover café sobre dorado, y ambos cumplen WCAG AA. Cada página tiene una sola portada con foto de fondo, las demás secciones ponen la foto junto al texto, todas las páginas comparten el mismo margen izquierdo y una sola familia de íconos de línea recorre el sitio. Todo vive en su propia hoja de estilos, así el trabajo original de la clase queda intacto.',
  'Designed for the phone': 'Diseñado para el teléfono',
  'Before, the nav links disappeared on small screens. Now a hamburger opens a full-screen menu, hero text sits on a soft shade so the photo stays visible, split sections stack cleanly, and everything was tested at phone, tablet and desktop widths.': 'Antes, los enlaces del menú desaparecían en pantallas pequeñas. Ahora un menú hamburguesa abre un menú a pantalla completa, el texto de la portada descansa sobre una sombra suave para que la foto siga visible, las secciones divididas se apilan bien y todo se probó en teléfono, tableta y computadora.',
  'Iterated, and reversed when it mattered': 'Iteré, y di marcha atrás cuando importaba',
  'The work ran in eight revision rounds, each one backed up first and tested in the browser after. In one round I replaced the Shop hero photo and put the headline in a frosted box. In the next I brought the original photo back and swapped the box for a side shade, because the text was covering the photography that makes the brand.': 'El trabajo se hizo en ocho rondas de revisión, cada una respaldada antes y probada en el navegador después. En una ronda cambié la foto de portada de la Tienda y puse el título en una caja esmerilada. En la siguiente recuperé la foto original y cambié la caja por una sombra lateral, porque el texto tapaba la fotografía que define la marca.',
  'Shipped it': 'Lo publiqué',
  'I compressed the published photos from 119 MB to 5 MB and the Our Coffee hero video from 107 MB to 0.9 MB, then launched the site on GitHub Pages.': 'Comprimí las fotos publicadas de 119 MB a 5 MB y el video de portada de Nuestro Café de 107 MB a 0.9 MB, y luego publiqué el sitio en GitHub Pages.',
  'A good-looking brochure became a store people can shop. A first-time visitor now learns what the brand sells, why it\'s different and how to buy it on the first screen, on any device, and the site is live for anyone to try.': 'Un folleto bonito se convirtió en una tienda donde la gente puede comprar. Quien visita por primera vez ahora entiende qué vende la marca, qué la hace distinta y cómo comprar desde la primera pantalla, en cualquier dispositivo, y el sitio está en línea para que cualquiera lo pruebe.'
});

Object.assign(enToEs, {
  'The design system: five brand colors checked for WCAG contrast, two typefaces, pill buttons and a short set of layout rules.': 'El sistema de diseño: cinco colores de marca verificados con el contraste WCAG, dos tipografías, botones redondeados y un conjunto breve de reglas de diseño.',
  'On a phone: the home page, the full-screen menu and the cart.': 'En el teléfono: la página de inicio, el menú a pantalla completa y el carrito.',
  'The finished site on desktop: Home, Shop, Coffee Club, Our Coffee, About Us and Blog.': 'El sitio terminado en computadora: Inicio, Tienda, Coffee Club, Nuestro Café, Nosotros y Blog.'
});

Object.assign(enToEs, {
  'VersaEmerge: Paint It Black': 'VersaEmerge: Paint It Black',
  'Five-page band website redesigned around the song "Paint It Black" by VersaEmerge, built for my Interactive Graphic Design classes at Valencia College and published live on GitHub Pages.': 'Sitio web de cinco páginas para una banda, rediseñado en torno a la canción "Paint It Black" de VersaEmerge, creado en mis clases de Diseño Gráfico Interactivo en Valencia College y publicado en GitHub Pages.',
  'I redesigned the VersaEmerge band website around a single song, "Paint It Black." The brief asked for a site that tells the song\'s story through imagery and is easy to navigate. The finished site has five connected pages (Home, The Story, The Band, Tours and a Merch store) in one gothic visual system: dark forest and corridor photography, red-to-pink gradients and glass panels.': 'Rediseñé el sitio web de la banda VersaEmerge en torno a una sola canción, "Paint It Black". El encargo pedía un sitio que contara la historia de la canción a través de imágenes y que fuera fácil de navegar. El sitio terminado tiene cinco páginas conectadas (Inicio, La Historia, La Banda, Giras y una tienda de Merch) con un solo sistema visual gótico: fotografía de bosques y pasillos oscuros, degradados de rojo a rosa y paneles de vidrio.',
  'UI/UX Designer & Front-End Developer – I designed the layouts, type and color in Figma, then moved the code into its own GitHub repository and built each page in React and TypeScript.': 'Diseñador UI/UX y desarrollador front-end: diseñé las composiciones, la tipografía y el color en Figma, luego pasé el código a su propio repositorio de GitHub y construí cada página en React y TypeScript.',
  'The project started as a two-page prototype that only worked inside the Figma preview. The Story, Band and Merch links did nothing, several buttons were only for show, and some photos weighed up to 4.9 MB. I had to turn a good-looking mockup into a real website a fan could use on any device.': 'El proyecto empezó como un prototipo de dos páginas que solo funcionaba dentro de la vista previa de Figma. Los enlaces de Story, Band y Merch no hacían nada, varios botones eran solo decorativos y algunas fotos pesaban hasta 4.9 MB. Tenía que convertir una maqueta atractiva en un sitio web real que un fan pudiera usar en cualquier dispositivo.',
  'I kept the visual system the same on every page and designed each new page around what a fan does next: hear the song, meet the band, find a show or buy a shirt. Each page went in as its own reviewed update, and the site publishes itself to GitHub Pages every time I make a change.': 'Mantuve el mismo sistema visual en todas las páginas y diseñé cada página nueva en torno a lo siguiente que hace un fan: escuchar la canción, conocer a la banda, encontrar un concierto o comprar una camiseta. Cada página entró como una actualización revisada por separado, y el sitio se publica solo en GitHub Pages cada vez que hago un cambio.',
  'From Prototype to Live Site': 'Del prototipo al sitio en vivo',
  'pages live online': 'páginas publicadas en línea',
  'tour dates in one list': 'fechas de gira en una sola lista',
  'products you can add to a cart': 'productos que puedes agregar al carrito',
  'band photo size': 'peso de la foto de la banda',
  'Published the site': 'Publiqué el sitio',
  'I exported the design from Figma to a GitHub repository and set up automatic publishing, so every update goes live on its own and my class can review the real site at any time.': 'Exporté el diseño de Figma a un repositorio de GitHub y configuré la publicación automática, así cada actualización sale en vivo por sí sola y mi clase puede revisar el sitio real en cualquier momento.',
  'Told the song\'s story': 'Conté la historia de la canción',
  'The new Story page is built around the "Paint It Black" concept and the song\'s Rolling Stones roots: a forest hero, a Spotify player, a pull quote from the lyric that inspired the site and a paint-drip image frame that ties the visuals to the title. Before, the Story link fell back to the homepage.': 'La nueva página Story gira en torno al concepto de "Paint It Black" y a las raíces de la canción en los Rolling Stones: un encabezado con un bosque, un reproductor de Spotify, una cita destacada de la letra que inspiró el sitio y un marco de pintura que gotea y conecta las imágenes con el título. Antes, el enlace de Story regresaba a la página de inicio.',
  'Gave the band a page': 'Le di una página a la banda',
  'I grew the homepage\'s band section into a full Band page with member profiles, a timeline of nine milestones from 2006 to 2025 and a discography list.': 'Convertí la sección de la banda de la página de inicio en una página completa con perfiles de los integrantes, una línea de tiempo de nueve momentos clave de 2006 a 2025 y una discografía.',
  'Redesigned Tours': 'Rediseñé la página de giras',
  'Six identical ticket cards became a tour hub: a "Paint It Black World Tour" hero with a live countdown, 17 dates in one list with status badges, upcoming and past tabs, a region filter, a city search, three VIP packages and an FAQ. Dates and prices are placeholder content.': 'Seis tarjetas de boletos idénticas se convirtieron en un centro de giras: un encabezado de la "Paint It Black World Tour" con cuenta regresiva en vivo, 17 fechas en una sola lista con etiquetas de estado, pestañas de próximos y pasados, un filtro por región, una búsqueda por ciudad, tres paquetes VIP y preguntas frecuentes. Las fechas y los precios son contenido de muestra.',
  'Opened a merch store': 'Abrí una tienda de merch',
  'The homepage\'s merch button used to do nothing. Now it opens a store with product cards, a quick-view window, a size guide and a working cart. The add-to-cart button shows the running price and asks for a size first, and checkout is labeled "opens soon" until a real shop is connected.': 'El botón de merch de la página de inicio antes no hacía nada. Ahora abre una tienda con tarjetas de producto, una ventana de vista rápida, una guía de tallas y un carrito que funciona. El botón de agregar al carrito muestra el precio total y pide primero una talla, y el pago dice "abre pronto" hasta que se conecte una tienda real.',
  'Put the logo on apparel': 'Llevé el logo a la ropa',
  'I placed the new Halo Wings logo on a hoodie and a trucker hat to test it as a product graphic, large across a chest and small on a cap panel. It reads clearly at both sizes, so both mockups became the store\'s lead products.': 'Coloqué el nuevo logo Halo Wings en una sudadera y una gorra trucker para probarlo como gráfico de producto, grande en el pecho y pequeño en el frente de la gorra. Se lee con claridad en ambos tamaños, así que las dos maquetas se convirtieron en los productos principales de la tienda.',
  'Made it light and mobile': 'Lo hice ligero y móvil',
  'Every new page works on phones. I converted the heaviest photos to WebP: the band photo went from 4.9 MB to 67 KB with no visible loss, and each product photo is 10 to 42 KB.': 'Cada página nueva funciona en el teléfono. Convertí las fotos más pesadas a WebP: la foto de la banda pasó de 4.9 MB a 67 KB sin pérdida visible, y cada foto de producto pesa entre 10 y 42 KB.',
  'On a phone: the Story, Band, Tours and Merch pages.': 'En el teléfono: las páginas Story, Band, Tours y Merch.',
  'The new pages on desktop: The Story, The Band, Tours and the Merch store.': 'Las páginas nuevas en computadora: The Story, The Band, Tours y la tienda de Merch.',
  'The shopping flow: pick a color, size and quantity in quick view, then check the slide-out cart.': 'El flujo de compra: eliges color, talla y cantidad en la vista rápida y luego revisas el carrito lateral.',
  'The Halo Wings logo on a hoodie and a trucker hat, the store\'s lead products.': 'El logo Halo Wings en una sudadera y una gorra trucker, los productos principales de la tienda.',
  'A two-page prototype became a five-page website anyone can visit. Every navigation link now opens a real page, and a fan can find a show or fill a cart in a few taps. Building it for real taught me to plan for what a visitor does next, how each page works on a phone and how heavy each image is.': 'Un prototipo de dos páginas se convirtió en un sitio web de cinco páginas que cualquiera puede visitar. Cada enlace de navegación ahora abre una página real, y un fan puede encontrar un concierto o llenar un carrito en pocos toques. Construirlo de verdad me enseñó a planear lo siguiente que hace un visitante, cómo funciona cada página en el teléfono y cuánto pesa cada imagen.'
});

Object.assign(enToEs, {
  'VoteSource': 'VoteSource',
  'One-page, non-partisan infographic website that turns 2024 voting data into quick visual facts, designed and built for my Advanced Website Design class.': 'Sitio web infográfico de una sola página y no partidista que convierte los datos de votación de 2024 en datos visuales rápidos, diseñado y construido para mi clase de Diseño Web Avanzado.',
  'VoteSource is a non-partisan voter education website I designed and built for my Advanced Website Design class. The brief asked for a one-page scrolling infographic that explains voting with neutral facts, encourages people to register and leans toward no party. The finished site walks visitors through five sections (Home, Your Impact, Elections, The Data and Register Now) and ends with a form that sends them a voter information packet.': 'VoteSource es un sitio web no partidista de educación electoral que diseñé y construí para mi clase de Diseño Web Avanzado. El encargo pedía una infografía de una sola página con desplazamiento que explicara el voto con datos neutrales, animara a la gente a registrarse y no se inclinara por ningún partido. El sitio terminado guía al visitante por cinco secciones (Inicio, Tu impacto, Elecciones, Los datos y Regístrate) y termina con un formulario que le envía un paquete de información electoral.',
  'UX/UI Designer & Front-End Developer – I researched the audience, gathered inspiration, drew the desktop and mobile wireframes and comps, then built the site in hand-coded HTML, CSS and JavaScript.': 'Diseñador UX/UI y desarrollador front-end: investigué al público, reuní inspiración, dibujé los wireframes y las composiciones para computadora y teléfono, y luego construí el sitio a mano en HTML, CSS y JavaScript.',
  'CSS Animations': 'Animaciones CSS',
  'Voting information is easy to read as political. I had to present turnout and demographic data so it feels neutral to every visitor, and make it quick enough for my audience: mostly 18 to 29 year olds, more than half of whom look for quick visual facts on their phones during commutes and breaks.': 'La información sobre el voto se interpreta fácilmente como política. Tenía que presentar los datos de participación y demográficos de forma que se sintieran neutrales para cualquier visitante, y lo bastante rápidos para mi público: en su mayoría jóvenes de 18 a 29 años, más de la mitad de los cuales buscan datos visuales rápidos en el teléfono durante sus trayectos y descansos.',
  'I built the page around short, visual facts from the U.S. Census Bureau and Pew Research Center, with the sources listed on the page. A purple gradient sits between red and blue so the color takes no side. Flip cards, hover effects and simple charts keep people scrolling, and the navigation keeps a Register Now button one tap away.': 'Construí la página alrededor de datos breves y visuales de la Oficina del Censo de EE. UU. y del Pew Research Center, con las fuentes citadas en la página. Un degradado morado se ubica entre el rojo y el azul para que el color no tome partido. Tarjetas que se voltean, efectos al pasar el cursor y gráficos sencillos mantienen a la gente desplazándose, y la navegación deja el botón Regístrate a un toque de distancia.',
  'From Research to Responsive Site': 'De la investigación al sitio adaptable',
  'sections in one scrolling page': 'secciones en una sola página con desplazamiento',
  'screen sizes, from wireframes to mockups': 'tamaños de pantalla, de los wireframes a los mockups',
  'rows of hero stats on a phone': 'filas de cifras principales en el teléfono',
  'target time on the site': 'tiempo objetivo en el sitio',
  'Studied the audience': 'Estudié al público',
  'I built a target market summary from U.S. Census Bureau 2024 voting and registration tables and Pew Research Center studies. Half of the audience is 18 to 29, and 55% want quick visual facts on social issues, the economy and civic education, read on their phones. That pointed me to a mobile-first design built from short reads.': 'Armé un resumen del mercado objetivo con las tablas de votación y registro de 2024 de la Oficina del Censo de EE. UU. y estudios del Pew Research Center. La mitad del público tiene entre 18 y 29 años, y el 55% quiere datos visuales rápidos sobre temas sociales, economía y educación cívica, leídos en el teléfono. Eso me llevó a un diseño pensado primero para el móvil y hecho de lecturas cortas.',
  'Gathered inspiration': 'Reuní inspiración',
  'I collected five pages of infographic references and noted what worked in each: icons paired with percentages, step-by-step timelines, percentage gauges, hover cards with a 3D feel and patriotic colors that add credibility.': 'Reuní cinco páginas de referencias de infografías y anoté lo que funcionaba en cada una: íconos junto a porcentajes, líneas de tiempo paso a paso, indicadores de porcentaje, tarjetas con efecto 3D al pasar el cursor y colores patrios que aportan credibilidad.',
  'Wireframed the story': 'Hice los wireframes de la historia',
  'My desktop and mobile wireframes set the order of the page: a hero with turnout stats and a call to action, quick facts, why every vote matters, the types of elections on a ballot, the demographic charts, election facts, the registration form and a footer with sources.': 'Mis wireframes para computadora y teléfono definieron el orden de la página: una portada con cifras de participación y una llamada a la acción, datos rápidos, por qué importa cada voto, los tipos de elecciones en una boleta, los gráficos demográficos, datos electorales, el formulario de registro y un pie de página con las fuentes.',
  'Designed neutral comps': 'Diseñé composiciones neutrales',
  'In the comps, a purple gradient stands for the middle ground between red and blue. Each section gets its own visuals and hover effects, and the form sits on a patriotic backdrop meant to feel like civic duty.': 'En las composiciones, un degradado morado representa el punto medio entre el rojo y el azul. Cada sección tiene sus propios elementos visuales y efectos al pasar el cursor, y el formulario está sobre un fondo patrio pensado para transmitir deber cívico.',
  'Built it in code': 'Lo construí en código',
  'I hand-coded the page with CSS Grid for the layouts, Flexbox for the responsive pieces and CSS animations for subtle transitions. The quick-fact cards flip on hover on a computer and on tap on a phone, and the form has a state dropdown, a date-of-birth picker and a confirmation popup when it is sent.': 'Programé la página a mano con CSS Grid para los diseños, Flexbox para las piezas adaptables y animaciones CSS para transiciones sutiles. Las tarjetas de datos rápidos se voltean al pasar el cursor en la computadora y al tocarlas en el teléfono, y el formulario tiene un menú de estados, un selector de fecha de nacimiento y una ventana de confirmación al enviarlo.',
  'Refined it after review': 'Lo refiné después de la revisión',
  'After a design review I put the form on a white card with larger, darker labels, redrew the racial breakdown as bars sized to each share instead of four equal circles, fit the hero stats into one row on phones, gave the sections alternating backgrounds and set one heading scale across the page.': 'Después de una revisión de diseño puse el formulario sobre una tarjeta blanca con etiquetas más grandes y oscuras, rehice el desglose racial como barras proporcionales a cada porcentaje en lugar de cuatro círculos iguales, acomodé las cifras principales en una sola fila en el teléfono, di a las secciones fondos alternados y fijé una sola escala de títulos en toda la página.',
  'On a phone: the hero, the demographic charts and why every vote matters.': 'En el teléfono: la portada, los gráficos demográficos y por qué importa cada voto.',
  'Mockups from my report: the site on a tablet, a phone and a laptop.': 'Mockups de mi informe: el sitio en una tableta, un teléfono y una laptop.',
  'The target market summary that shaped the design: who the audience is, what they want and how they browse.': 'El resumen del mercado objetivo que guió el diseño: quién es el público, qué quiere y cómo navega.',
  'VoteSource turns a page of turnout data into a site someone can read on a phone in a few minutes. Every fact comes from a named source, the colors and wording take no side, and the page ends at a form that helps people take the next step. The project taught me to design from the audience out: who they are, how much time they have and what makes them trust the numbers.': 'VoteSource convierte una página de datos de participación en un sitio que alguien puede leer en el teléfono en pocos minutos. Cada dato viene de una fuente citada, los colores y las palabras no toman partido, y la página termina en un formulario que ayuda a la gente a dar el siguiente paso. El proyecto me enseñó a diseñar desde el público: quiénes son, cuánto tiempo tienen y qué les hace confiar en los números.'
});

Object.assign(enToEs, {
  'Brand refresh and four-page website for Corazón Cocina Mexicana, a family-owned Mexican restaurant in Orlando, built for my Interactive Graphic Design classes at Valencia College and published live on GitHub Pages.': 'Renovación de marca y sitio web de cuatro páginas para Corazón Cocina Mexicana, un restaurante mexicano familiar en Orlando, creado en mis clases de Diseño Gráfico Interactivo en Valencia College y publicado en GitHub Pages.',
  'Corazón Cocina Mexicana is a real family-owned restaurant in Orlando. I redesigned its website and refreshed its brand while keeping every piece of real content: the family story, hours, address and all 93 menu items. The finished site has four pages (Home, Lunch, Dinner and Bar menus) built on a new vector logo system, the restaurant\'s own warm colors and a bold, photo-led layout.': 'Corazón Cocina Mexicana es un restaurante familiar real en Orlando. Rediseñé su sitio web y renové su marca manteniendo todo el contenido real: la historia de la familia, el horario, la dirección y los 93 platillos del menú. El sitio terminado tiene cuatro páginas (Inicio y los menús de Almuerzo, Cena y Bar) construidas sobre un nuevo sistema de logo vectorial, los colores cálidos del propio restaurante y un diseño audaz guiado por la fotografía.',
  'Brand Designer & Front-End Developer – I set the project goals, art-directed the new logo and turned it into vector files, designed the layouts and a small design system, and built the site in hand-coded HTML, CSS and JavaScript.': 'Diseñador de Marca y Desarrollador Front-End – Definí los objetivos del proyecto, dirigí el arte del nuevo logo y lo convertí en archivos vectoriales, diseñé las páginas y un pequeño sistema de diseño, y construí el sitio a mano en HTML, CSS y JavaScript.',
  'The original site set thin blue text over busy photos and had no menu preview or ordering path, and the logo was a 484 × 340 px image in colors that didn\'t fit the food. My first redesign fixed the structure but looked like a template: rounded cards, serif and script type, and Aztec patterns everywhere. My goals were to make it feel high end and authentic without falling into cliché, use fewer images, keep animation light and make it accessible.': 'El sitio original ponía texto azul delgado sobre fotos recargadas y no tenía vista previa del menú ni forma de ordenar, y el logo era una imagen de 484 × 340 px en colores que no iban con la comida. Mi primer rediseño arregló la estructura pero parecía una plantilla: tarjetas redondeadas, tipografía con serifa y cursiva, y patrones aztecas por todas partes. Mis objetivos eran que se sintiera de alto nivel y auténtico sin caer en el cliché, usar menos imágenes, mantener la animación ligera y hacerlo accesible.',
  'I rebuilt every page in plain CSS with no framework. Two typefaces (Oswald for headlines, DM Sans for text), the restaurant\'s original terracotta, gold, cream and dark brown, flat square cards and menus laid out like a printed menu replaced the template look. The Aztec greca pattern became one small accent line, so the agave and heart logo and real restaurant photos carry the culture.': 'Reconstruí cada página en CSS puro, sin framework. Dos tipografías (Oswald para los títulos y DM Sans para el texto), los colores originales del restaurante (terracota, dorado, crema y café oscuro), tarjetas planas y cuadradas, y menús organizados como un menú impreso reemplazaron el aspecto de plantilla. El patrón azteca de grecas quedó como una sola línea de acento, para que el logo del agave y el corazón y las fotos reales del restaurante transmitan la cultura.',
  'From Template to Brand': 'De la plantilla a la marca',
  'logo, from a 484 × 340 px image to vectors': 'logo, de una imagen de 484 × 340 px a vectores',
  'logo files: color, black, white and horizontal': 'archivos de logo: color, negro, blanco y horizontal',
  'code libraries loaded from other sites': 'librerías de código cargadas desde otros sitios',
  'pages live online': 'páginas publicadas en línea',
  'Started from my own goals': 'Empecé con mis propios objetivos',
  'I opened the project by listing what was wrong with my first version: it didn\'t look high end, the cards felt outdated, and I wasn\'t sure about the Aztec styling, the number of images, the animation or accessibility. Keeping all of the restaurant\'s real content was the one rule.': 'Abrí el proyecto haciendo una lista de lo que fallaba en mi primera versión: no se veía de alto nivel, las tarjetas se sentían anticuadas y no estaba seguro del estilo azteca, la cantidad de imágenes, la animación ni la accesibilidad. La única regla era conservar todo el contenido real del restaurante.',
  'Kept the content, changed the look': 'Conservé el contenido y cambié el aspecto',
  'A script moved all 93 menu items from the old pages, so nothing was retyped. Each menu now reads like a printed menu: two columns, the price on the right and category tabs that stay on screen. Lunch, Dinner and Bar link from solid color blocks instead of more photos.': 'Un script pasó los 93 platillos de las páginas anteriores, así que no se volvió a escribir nada. Cada menú ahora se lee como un menú impreso: dos columnas, el precio a la derecha y pestañas de categorías que se quedan en pantalla. Almuerzo, Cena y Bar se enlazan desde bloques de color sólido en lugar de más fotos.',
  'Redrew the logo': 'Redibujé el logo',
  'The new mark keeps the agave and the heart, since corazón means heart, in agave gold and terracotta on dark brown. I traced it into vector paths and matched the artwork leaf by leaf, then made 14 files: color, black and white versions, stacked and horizontal, with transparent backgrounds.': 'La nueva marca conserva el agave y el corazón, en dorado agave y terracota sobre café oscuro. La tracé en trazos vectoriales y la igualé al arte hoja por hoja, y luego creé 14 archivos: versiones a color, en negro y en blanco, apiladas y horizontales, con fondos transparentes.',
  'Built a mini design system': 'Creé un mini sistema de diseño',
  'Six colors checked for contrast, two typefaces, square buttons, a five-star rating and one greca accent line. The horizontal logo fits the header bar, and the white logo anchors the footer next to Instagram, Facebook, Yelp and Google review links.': 'Seis colores verificados por contraste, dos tipografías, botones cuadrados, una calificación de cinco estrellas y una sola línea de grecas como acento. El logo horizontal cabe en la barra del encabezado, y el logo blanco ancla el pie de página junto a los enlaces de Instagram, Facebook, Yelp y reseñas de Google.',
  'Put the brand in the restaurant': 'Llevé la marca al restaurante',
  'I placed the logo on a framed wall sign behind a mariachi band, on a bartender\'s apron and on a server\'s apron and cap. The color version holds up on a dark wall and the one-color version reads clearly on fabric.': 'Coloqué el logo en un letrero enmarcado en la pared detrás de un grupo de mariachis, en el delantal de una bartender y en el delantal y la gorra de un mesero. La versión a color se sostiene sobre una pared oscura y la versión de un solo color se lee con claridad sobre la tela.',
  'Added motion with restraint': 'Agregué movimiento con medida',
  'The Lunch and Dinner pages open with a slow, scrolling strip of restaurant photos behind a darker gradient that keeps the headline readable. The motion stops for visitors who ask their device for less motion, and dropping the outside code libraries made the pages lighter.': 'Las páginas de Almuerzo y Cena abren con una franja lenta de fotos del restaurante detrás de un degradado más oscuro que mantiene legible el título. El movimiento se detiene para quienes piden menos movimiento en su dispositivo, y quitar las librerías externas hizo las páginas más ligeras.',
  'Published it': 'Lo publiqué',
  'I moved the site into a GitHub repository and launched it on GitHub Pages, so every update goes live and anyone can see the real site at any time.': 'Pasé el sitio a un repositorio de GitHub y lo lancé en GitHub Pages, así cada actualización se publica sola y cualquiera puede ver el sitio real en cualquier momento.',
  'The homepage on a laptop and the Lunch menu on a phone.': 'La página de inicio en una laptop y el menú de Almuerzo en un teléfono.',
  'The mini design system: colors, type, buttons and the greca accent, with the brand on a server\'s and a bartender\'s apron.': 'El mini sistema de diseño: colores, tipografía, botones y el acento de grecas, con la marca en el delantal de un mesero y de una bartender.',
  'The logo system: stacked and horizontal versions in color, black and white.': 'El sistema de logo: versiones apiladas y horizontales a color, en negro y en blanco.',
  'On a phone: the Lunch and Dinner menus and the footer.': 'En el teléfono: los menús de Almuerzo y Cena y el pie de página.',
  'A dated restaurant site became a branded, four-page website anyone can visit, with a logo system the restaurant can use from a favicon to a storefront sign. The project taught me that a brand depends on small details, and that setting clear goals at the start makes every later decision easier. Next I\'d add online reservations, a Spanish version and a full accessibility audit.': 'Un sitio de restaurante anticuado se convirtió en un sitio web de cuatro páginas con marca propia que cualquiera puede visitar, con un sistema de logo que el restaurante puede usar desde un favicon hasta un letrero de fachada. El proyecto me enseñó que una marca depende de los pequeños detalles, y que fijar objetivos claros al inicio facilita cada decisión posterior. Lo siguiente sería agregar reservaciones en línea, una versión en español y una auditoría completa de accesibilidad.',
  'SVG Vector Tracing': 'Vectorización en SVG'
});

Object.assign(enToEs, {
  'A finished comic cover that carries the look of a film scene into a single printed image. It taught me how much lighting and a limited palette can set the mood of a piece.': 'Una portada de cómic terminada que lleva el estilo de una escena de cine a una sola imagen impresa. Me enseñó cuánto pueden definir el ambiente de una pieza la iluminación y una paleta limitada.',
  'A brand identity for a restaurant concept, from the logo to the color palette and collateral. It was practice in building a system that works across a menu, a sign and a screen.': 'Una identidad de marca para un concepto de restaurante, desde el logo hasta la paleta de colores y las piezas impresas. Fue práctica para crear un sistema que funcione en un menú, un letrero y una pantalla.',
});

Object.assign(enToEs, {
  "eCommerce website for Voyageur Fine Wines, a fictional family winery in Temecula, California, designed for my User Interface Design class at Valencia College and redesigned and launched in 2026.": "Sitio de comercio electrónico para Voyageur Fine Wines, una bodega familiar ficticia en Temecula, California, diseñado para mi clase de Diseño de Interfaz de Usuario en Valencia College y rediseñado y publicado en 2026.",
  "Voyageur Fine Wines is a fictional family winery in Temecula, California, founded in 1984 by Samuel Altavilla. I planned the brand and its online store in my User Interface Design class: a creative brief, two personas, wireframes and a prototype. In 2026 I compared the prototype with leading family winery sites and with my own plan, then redesigned it and published it. The site now has a homepage that shows the wines, a shop with filters, a product page for each of the 12 wines, a cart and checkout, a Wine Club, a Visit page, Our Story and a Blog.": "Voyageur Fine Wines es una bodega familiar ficticia en Temecula, California, fundada en 1984 por Samuel Altavilla. Planifiqué la marca y su tienda en línea en mi clase de Diseño de Interfaz de Usuario: un brief creativo, dos personas, wireframes y un prototipo. En 2026 comparé el prototipo con los sitios de bodegas familiares líderes y con mi propio plan, luego lo rediseñé y lo publiqué. El sitio ahora tiene una página de inicio que muestra los vinos, una tienda con filtros, una página de producto para cada uno de los 12 vinos, carrito y pago, un Club de Vinos, una página de Visitas, Nuestra Historia y un Blog.",
  "UX/UI Designer & Front-End Developer – I wrote the creative brief and personas, drew the wireframes, designed the screens in Figma, and directed the research, the redesign and the launch of the coded site.": "Diseñador UX/UI y desarrollador front-end: escribí el brief creativo y las personas, dibujé los wireframes, diseñé las pantallas en Figma y dirigí la investigación, el rediseño y el lanzamiento del sitio en código.",
  "The prototype looked as polished as real winery sites, but the substance was missing. It named no founder or year, the About Us link reloaded the homepage, the homepage showed no bottles or prices, and product pages had only a description, notes and reviews. My personas needed more: Marissa, 28, wants to find a wine by price or occasion without the jargon, and Camilo, 54, wants pairings and expert recommendations. All of it was in my wireframes but had not been built.": "El prototipo se veía tan pulido como los sitios de bodegas reales, pero le faltaba contenido. No nombraba a ningún fundador ni año, el enlace Nosotros recargaba la página de inicio, la página de inicio no mostraba botellas ni precios, y las páginas de producto solo tenían una descripción, notas y reseñas. Mis personas necesitaban más: Marissa, de 28 años, quiere encontrar un vino por precio u ocasión sin tecnicismos, y Camilo, de 54, quiere maridajes y recomendaciones de expertos. Todo eso estaba en mis wireframes, pero no se había construido.",
  "I chose three changes, each tied to a persona and to my brief. First, tell the family story: a new hero line, \"Family grown in Temecula since 1984\", and an Our Story page. Second, show the wines early and make them easy to find, with four featured bottles on the homepage and shop filters for price and occasion. Third, give every bottle a richer page with Wine Facts, pairings, a winemaker's note and related wines, plus a Blog for wine education. A midnight blue, rust and ember palette with Cormorant Garamond, Lora and Jost type holds it together.": "Elegí tres cambios, cada uno ligado a una persona y a mi brief. Primero, contar la historia de la familia: una nueva frase principal, \"Family grown in Temecula since 1984\", y una página Nuestra Historia. Segundo, mostrar los vinos desde el inicio y hacerlos fáciles de encontrar, con cuatro botellas destacadas en la página de inicio y filtros de tienda por precio y ocasión. Tercero, dar a cada botella una página más completa con Datos del Vino, maridajes, una nota del enólogo y vinos relacionados, además de un Blog de educación sobre vino. Una paleta de azul medianoche, óxido y naranja brasa con las tipografías Cormorant Garamond, Lora y Jost lo une todo.",
  "From Prototype to Live Store": "Del prototipo a la tienda en línea",
  "rows of shop filters: type, price and occasion": "filas de filtros en la tienda: tipo, precio y ocasión",
  "pages, adding Our Story and the Blog": "páginas, al sumar Nuestra Historia y el Blog",
  "wines shown on the homepage": "vinos visibles en la página de inicio",
  "blog articles, each with its own page": "artículos de blog, cada uno con su propia página",
  "Planned the brand": "Planifiqué la marca",
  "I started with word association, color and typeface studies and a creative brief. The audience is affluent wine enthusiasts aged 21 to 55, from collectors to newcomers shopping for gifts, and the brief asks the site to build trust with a national audience.": "Empecé con asociación de palabras, estudios de color y tipografía y un brief creativo. La audiencia son aficionados al vino de buen poder adquisitivo, de 21 a 55 años, desde coleccionistas hasta principiantes que buscan regalos, y el brief pide que el sitio genere confianza en una audiencia nacional.",
  "Wrote two personas": "Escribí dos personas",
  "Marissa Lopez, 28, enjoys wine but is not an expert. She wants a price range, a search by occasion and plain language. Camilo Ricci, 54, loves to learn. He wants pairing suggestions, expert recommendations and details about each varietal.": "Marissa Lopez, de 28 años, disfruta el vino pero no es experta. Quiere un rango de precios, una búsqueda por ocasión y lenguaje sencillo. Camilo Ricci, de 54, ama aprender. Quiere sugerencias de maridaje, recomendaciones de expertos y detalles sobre cada varietal.",
  "Wireframed the store": "Hice los wireframes de la tienda",
  "My wireframes set the structure: a homepage, a catalog, a product detail page with Wine Facts, Pairs Well With and Recommended Products, a cart and checkout, and a member area. The navigation planned Shop, Visit, Wine Club, About Us and Blog.": "Mis wireframes definieron la estructura: una página de inicio, un catálogo, una página de detalle de producto con Datos del Vino, Marida Bien Con y Productos Recomendados, carrito y pago, y un área de miembros. La navegación contemplaba Tienda, Visitas, Club de Vinos, Nosotros y Blog.",
  "Compared it with real wineries": "Lo comparé con bodegas reales",
  "I reviewed the prototype against family wineries such as Sokol Blosser, Wente, Jordan and B Cellars. They name the family and its history up front, show the wines early and keep the club in view. My prototype matched their look but not their substance, which gave me three priorities.": "Revisé el prototipo frente a bodegas familiares como Sokol Blosser, Wente, Jordan y B Cellars. Ellas nombran a la familia y su historia desde el inicio, muestran los vinos pronto y mantienen el club a la vista. Mi prototipo igualaba su apariencia pero no su contenido, y eso me dio tres prioridades.",
  "Led with the family and the wines": "Puse primero a la familia y los vinos",
  "The homepage now opens with the heritage line and two clear actions, Shop Wines and Join the Club. An Our Wines row shows four bottles with the price, the member price and an Add to Cart button. Full-width photo bands became image and text split layouts, and a generic vision block became \"A Family Story, Four Decades Deep\".": "La página de inicio ahora abre con la frase de herencia y dos acciones claras, Shop Wines y Join the Club. Una fila Our Wines muestra cuatro botellas con el precio, el precio para miembros y un botón Add to Cart. Las franjas de foto a todo el ancho pasaron a ser diseños divididos de imagen y texto, y un bloque genérico de visión se convirtió en \"A Family Story, Four Decades Deep\".",
  "Made the shop easy to search": "Hice la tienda fácil de explorar",
  "Filters grew from wine type alone to three rows: Type, Price and Occasion, with choices such as Dinner Party, Gift, Celebration and Everyday. A live count shows how many wines match, and each card adds a plain taste label such as \"Light and refreshing\" next to the formal notes.": "Los filtros pasaron de solo el tipo de vino a tres filas: Tipo, Precio y Ocasión, con opciones como Dinner Party, Gift, Celebration y Everyday. Un contador en vivo muestra cuántos vinos coinciden, y cada tarjeta suma una etiqueta de sabor sencilla, como \"Light and refreshing\", junto a las notas formales.",
  "Built a richer product page": "Construí una página de producto más completa",
  "Every bottle now has Wine Facts cards for taste profile, blend and appellation, a Pairs Well With list, a winemaker's note, member reviews and a You May Also Like row. The buy box shows one clear price with the member price beside it.": "Cada botella ahora tiene tarjetas de Datos del Vino con perfil de sabor, mezcla y denominación, una lista Marida Bien Con, una nota del enólogo, reseñas de miembros y una fila También Te Puede Gustar. El recuadro de compra muestra un precio claro con el precio para miembros al lado.",
  "Published and polished it": "Lo publiqué y lo pulí",
  "I moved the design from a Figma file into a GitHub repository and published it on GitHub Pages, restoring and compressing 23 photos that the export had dropped. Every page and every wine has its own address, the club plans show real prices and bottle counts, and the footer links to real pages.": "Pasé el diseño de un archivo de Figma a un repositorio de GitHub y lo publiqué en GitHub Pages, restaurando y comprimiendo 23 fotos que la exportación había omitido. Cada página y cada vino tiene su propia dirección, los planes del club muestran precios reales y cantidad de botellas, y el pie de página enlaza a páginas reales.",
  "The homepage on a laptop and a product page on a phone.": "La página de inicio en una laptop y una página de producto en un teléfono.",
  "The design system: colors, logo, type, buttons, filters and the wine card.": "El sistema de diseño: colores, logo, tipografía, botones, filtros y la tarjeta de vino.",
  "The product page: Wine Facts, pairings and the winemaker's note.": "La página de producto: Datos del Vino, maridajes y la nota del enólogo.",
  "On a phone: the shop filters, a product page and Our Story.": "En el teléfono: los filtros de la tienda, una página de producto y Nuestra Historia.",
  "A good-looking prototype became a live store that tells a family's story, lets a shopper find a bottle by price or occasion and explains every wine in plain words. The project taught me to check a finished design against my own brief and personas, because the gaps I found were features I had already planned. Next I'd add the Food and Gift Card sections from my catalog wireframe, an email signup for the Wine Club and a more refined phone layout.": "Un prototipo atractivo se convirtió en una tienda en línea que cuenta la historia de una familia, permite encontrar una botella por precio u ocasión y explica cada vino con palabras sencillas. El proyecto me enseñó a comparar un diseño terminado con mi propio brief y mis personas, porque los vacíos que encontré eran funciones que ya había planificado. Lo siguiente sería agregar las secciones de Comida y Tarjetas de Regalo de mi wireframe de catálogo, un registro por correo para el Club de Vinos y un diseño más refinado para teléfonos."
});

Object.assign(enToEs, {
  "Fan redesign of the Back to the Future movie poster, drawn in Illustrator for a 2024 vector class assignment and reworked in 2026 for my portfolio review class into a campaign with billboards and an 8 ft lobby standee.": "Rediseño de fan del póster de Volver al Futuro, dibujado en Illustrator para un proyecto de mi clase de vector en 2024 y retrabajado en 2026 para mi clase de revisión de portafolio como una campaña con vallas publicitarias y un standee de 8 pies para el vestíbulo de un cine.",
  "Back 2 The Future is my fan redesign of the Back to the Future movie poster. It began in 2024 as Job 02, Vector Movie Poster, in my Vector Illustration class (GRA2156). The assignment: design a poster for a movie of your choice while emulating the style of a designer from a set list. I paired Back to the Future with Morag Myerscough and drew Marty, Doc Brown, Einstein and the DeLorean in vector. In 2026 I reworked the poster for my portfolio review class with a new Myerscough-inspired palette, then carried it into a campaign: a city billboard, a street poster, a billboard at night and an 8 ft layered floor standee for a theater lobby.": "Back 2 The Future es mi rediseño de fan del póster de Volver al Futuro. Empezó en 2024 como el Job 02, Vector Movie Poster, de mi clase de Ilustración Vectorial (GRA2156). La tarea: diseñar el póster de una película a elección emulando el estilo de un diseñador de una lista. Combiné Volver al Futuro con Morag Myerscough y dibujé en vector a Marty, Doc Brown, Einstein y el DeLorean. En 2026 retrabajé el póster para mi clase de revisión de portafolio con una nueva paleta inspirada en Myerscough y lo llevé a una campaña: una valla en la ciudad, un póster en la calle, una valla de noche y un standee de piso de 8 pies, en capas, para el vestíbulo de un cine.",
  "Illustrator & Designer – I drew the characters and the DeLorean in vector, recolored the poster with a palette inspired by Morag Myerscough, and extended it into billboards and an 8 ft layered floor standee.": "Ilustrador y diseñador: dibujé en vector los personajes y el DeLorean, cambié el color del póster con una paleta inspirada en Morag Myerscough y lo extendí a vallas publicitarias y a un standee de piso de 8 pies en capas.",
  "The brief asked for a poster that looks more like the designer's style than the movie's and doesn't recreate an existing poster, but still reads as a real movie poster: the title, top billing, at least three lines of credits, a release date, and studio logos and a rating in vector. Everything had to be made in Illustrator, with no photos, Image Trace, pre-made artwork, drop shadows, glows or blend modes, and a limited palette of CMYK global swatches. In 2026 the same illustration also had to hold up from a poster to a billboard to an 8 ft standee.": "La tarea pedía un póster que se pareciera más al estilo del diseñador que al de la película y que no recreara un póster existente, pero que se leyera como un póster de cine real: el título, los actores principales, al menos tres líneas de créditos, una fecha de estreno, y logos de estudio y una clasificación en vector. Todo debía hacerse en Illustrator, sin fotos, Image Trace, arte prediseñado, sombras, resplandores ni modos de fusión, y con una paleta limitada de muestras globales CMYK. En 2026 la misma ilustración también tenía que funcionar en un póster, en una valla y en un standee de 8 pies.",
  "I sat Marty on the hood of the DeLorean, with the gull-wing doors open and Doc and Einstein beside it, and set them on a road of bright stripes that leads to the title. The bold, geometric color comes from Morag Myerscough's public art, and the BACK 2 THE FUTURE title is set in a blocky 80s style, in perspective.": "Senté a Marty sobre el capó del DeLorean, con las puertas de ala de gaviota abiertas y Doc y Einstein a su lado, sobre un camino de franjas brillantes que lleva al título. El color audaz y geométrico viene del arte público de Morag Myerscough, y el título BACK 2 THE FUTURE usa un estilo de bloques de los años 80, en perspectiva.",
  "From Sketches to Campaign": "De los bocetos a la campaña",
  "thumbnail sketches narrowed to refined layouts": "bocetos en miniatura reducidos a diseños refinados",
  "formats: poster, billboard and floor standee": "formatos: póster, valla y standee de piso",
  "layered floor standee for a theater lobby": "standee de piso en capas para el vestíbulo de un cine",
  "from class assignment to portfolio review campaign": "de la tarea de clase a la campaña para la revisión de portafolio",
  "Brainstormed the film": "Hice una lluvia de ideas sobre la película",
  "I started with word association: time travel, flux, 88 mph, the clock tower, Hill Valley in 1955 and 1985, the lightning strike and the hoverboard chase. For the style I listed neon and metallic colors, lightning, clocks and wires, retro-futurism and blocky 80s type.": "Empecé con asociación de palabras: viaje en el tiempo, flujo, 88 mph, la torre del reloj, Hill Valley en 1955 y 1985, el rayo y la persecución en patineta voladora. Para el estilo anoté colores neón y metálicos, rayos, relojes y cables, retrofuturismo y tipografía de bloques de los años 80.",
  "Studied the film and a designer": "Estudié la película y a una diseñadora",
  "I collected screenshots from the movie and noted what stood out: the neon time machine, Marty in a cap and in sunglasses, and how much the placement of the characters matters. For my designer study I chose Morag Myerscough, whose bold colors and geometric patterns gave the poster its energy.": "Reuní capturas de la película y anoté lo que destacaba: la máquina del tiempo en neón, Marty con gorra y con gafas de sol, y lo mucho que importa la posición de los personajes. Para mi estudio de diseñadores elegí a Morag Myerscough, cuyos colores audaces y patrones geométricos le dieron su energía al póster.",
  "Sketched 15 ideas, then 5": "Bocetos: 15 ideas, luego 5",
  "The brief asked for 15 thumbnails, each a unique concept with the main image, the title and a block for credits. Mine used the DeLorean, Marty, the hoverboard and the clock tower. I refined my top 5 with clean lines, the full title and the credit block. The final layout grew out of those: Marty with the DeLorean, the gull-wing doors open and a bold title in perspective.": "La tarea pedía 15 miniaturas, cada una un concepto distinto con la imagen principal, el título y un bloque para los créditos. Las mías usaban el DeLorean, a Marty, la patineta voladora y la torre del reloj. Refiné mis 5 mejores con líneas limpias, el título completo y el bloque de créditos. El diseño final salió de ellas: Marty con el DeLorean, las puertas de ala de gaviota abiertas y un título audaz en perspectiva.",
  "Drew it in vector": "Lo dibujé en vector",
  "Following the brief, I made the whole poster in Illustrator with no photos or effects. I drew Marty, Doc Brown, Einstein and the DeLorean with clean outlines, then built the striped road, the arrows and the title around them, with top billing, credits and studio logos laid out like a real movie poster.": "Siguiendo la tarea, hice todo el póster en Illustrator, sin fotos ni efectos. Dibujé a Marty, Doc Brown, Einstein y el DeLorean con contornos limpios, y construí a su alrededor el camino de franjas, las flechas y el título, con los actores principales, los créditos y los logos de estudio como en un póster de cine real.",
  "Reworked it for portfolio review": "Lo retrabajé para la revisión de portafolio",
  "In 2026 I went back to the poster for my portfolio review class and changed only its color. I kept the drawing as it was, finished coloring the outlines and moved the palette closer to Myerscough: pink, orange, yellow, green and purple stripes behind a teal DeLorean.": "En 2026 volví al póster para mi clase de revisión de portafolio y solo cambié su color. Mantuve el dibujo como estaba, terminé de colorear los contornos y acerqué la paleta a Myerscough: franjas rosas, naranjas, amarillas, verdes y moradas detrás de un DeLorean turquesa.",
  "Took it to the street": "Lo llevé a la calle",
  "In Photoshop I placed the poster on a city billboard, on a brick wall under a rail bridge and on a billboard at night, to see how it reads at street scale, by day and after dark.": "En Photoshop coloqué el póster en una valla de la ciudad, en una pared de ladrillo bajo un puente de tren y en una valla de noche, para ver cómo se lee a escala de calle, de día y de noche.",
  "Built an 8 ft lobby standee": "Creé un standee de 8 pies para el vestíbulo",
  "I split the artwork into layers for an 8 ft floor standee: a back panel, a raised layer with the DeLorean and the characters, a raised title, and a base with COMING SOON, SUMMER 2027 and Myerscough-style color bars. Then I placed it in a theater lobby mockup.": "Dividí la ilustración en capas para un standee de piso de 8 pies: un panel de fondo, una capa elevada con el DeLorean y los personajes, un título elevado y una base con COMING SOON, SUMMER 2027 y barras de color al estilo de Myerscough. Luego lo coloqué en un mockup del vestíbulo de un cine.",
  "The 8 ft layered floor standee in a theater lobby.": "El standee de piso de 8 pies, en capas, en el vestíbulo de un cine.",
  "The poster on a street wall.": "El póster en una pared de la calle.",
  "The billboard at night.": "La valla de noche.",
  "The finished poster in a Coming Soon frame.": "El póster terminado en un marco de Coming Soon.",
  "The 15 thumbnail sketches and the 5 refined layouts that led to the final poster.": "Los 15 bocetos en miniatura y los 5 diseños refinados que llevaron al póster final.",
  "A 2024 class assignment became a small campaign that shows one illustration working at every size, from a poster to a billboard to an 8 ft standee. Coming back to it two years later showed me how much color alone can change a finished piece, and building the standee made me think of the artwork in layers instead of as one flat image.": "Una tarea de clase de 2024 se convirtió en una pequeña campaña que muestra una ilustración funcionando en todos los tamaños, del póster a la valla y a un standee de 8 pies. Volver a ella dos años después me mostró cuánto puede cambiar una pieza terminada solo con el color, y crear el standee me hizo pensar la ilustración en capas en vez de como una imagen plana."
});

Object.assign(enToEs, {
  "Comic book cover painted in Photoshop for my Electronic Imaging class at Valencia College in 2023, inspired by the blood rave scene from the movie BLADE, and reworked in 2026 into a finished, shelf-ready first issue.": "Portada de cómic pintada en Photoshop para mi clase de Electronic Imaging en Valencia College en 2023, inspirada en la escena del blood rave de la película BLADE, y retrabajada en 2026 como un primer número terminado y listo para el estante.",
  "Blade is a comic book cover I painted for Project 02 in my Electronic Imaging class at Valencia College in 2023. The assignment was to design a cover based on a movie and build it in Photoshop with custom brushes, a pattern, masks, adjustment layers and organized layer groups. I chose the blood rave that opens BLADE: Blade in his leather coat at the center, surrounded by fanged ravers dripping blood, under the caption \"When the hunters become the hunted.\" In 2026 I reworked the cover for my portfolio and placed it on a printed comic, a flat cover and a comic shelf.": "Blade es una portada de cómic que pinté para el Proyecto 02 de mi clase de Electronic Imaging en Valencia College en 2023. La tarea era diseñar una portada basada en una película y crearla en Photoshop con pinceles propios, un patrón, máscaras, capas de ajuste y grupos de capas organizados. Elegí el blood rave con el que empieza BLADE: Blade con su abrigo de cuero en el centro, rodeado de ravers con colmillos que gotean sangre, bajo la frase \"When the hunters become the hunted\" (cuando los cazadores se vuelven la presa). En 2026 retrabajé la portada para mi portafolio y la coloqué en un cómic impreso, en una portada plana y en un estante de cómics.",
  "Illustrator & Designer – I researched the film, wrote the project brief, sketched three rough layouts, painted the cover in Photoshop, made my own brushes and pattern, and set the title and cover type. In 2026 I reworked the cover and presented it in mockups.": "Ilustrador y diseñador: investigué la película, escribí el brief del proyecto, dibujé tres bocetos, pinté la portada en Photoshop, creé mis propios pinceles y patrón, y compuse el título y los textos de la portada. En 2026 retrabajé la portada y la presenté en mockups.",
  "The brief asked for a full cover with a title, extra type, a price and logos, painted in color and made in Photoshop, with Illustrator allowed only for outlines. I had to create and use at least 3 custom brushes and 1 pattern, use at least 2 filters, adjustment layers or layer styles, use layer masks, and name and group every layer. The file had to be 8.25 × 10.75 in with an 8 × 10.5 in trim at 150 dpi, worked in RGB and converted to CMYK at the end.": "El brief pedía una portada completa con título, textos adicionales, precio y logos, pintada a color y hecha en Photoshop, con Illustrator permitido solo para los contornos. Tenía que crear y usar al menos 3 pinceles propios y 1 patrón, usar al menos 2 filtros, capas de ajuste o estilos de capa, usar máscaras de capa, y nombrar y agrupar todas las capas. El archivo debía medir 8.25 × 10.75 in con un corte de 8 × 10.5 in a 150 dpi, trabajado en RGB y convertido a CMYK al final.",
  "I kept the scene gritty and semi-realistic, with no dialogue, so the image tells the story. Blade stands still at the center in gray and black while a crowd of red ravers closes in behind him, and a blood-spattered wall fills the background. My custom blood splatter brushes carry the blood across the whole cover, and the palette stays to red, black and gray so the title and caption read clearly.": "Mantuve la escena cruda y semirrealista, sin diálogo, para que la imagen cuente la historia. Blade está quieto en el centro, en gris y negro, mientras una multitud de ravers en rojo se le acerca por detrás y una pared salpicada de sangre llena el fondo. Mis pinceles de salpicaduras de sangre llevan la sangre por toda la portada, y la paleta se queda en rojo, negro y gris para que el título y la frase se lean con claridad.",
  "From Movie Scene to Comic Shelf": "De la escena de la película al estante de cómics",
  "comic cover examples and movie screenshots collected": "portadas de cómic y capturas de la película reunidas",
  "rough layouts narrowed to the final cover": "bocetos reducidos a la portada final",
  "trim size at 150 dpi, converted to CMYK": "tamaño de corte a 150 dpi, convertido a CMYK",
  "from class project to portfolio piece": "de proyecto de clase a pieza de portafolio",
  "Studied the film and real covers": "Estudié la película y portadas reales",
  "I collected 10 screenshots from BLADE and 10 comic book covers as references. The opening blood rave gave me the scene: a club, a crowd of vampires and blood coming down from the sprinklers.": "Reuní 10 capturas de BLADE y 10 portadas de cómic como referencia. El blood rave del inicio me dio la escena: un club, una multitud de vampiros y sangre cayendo de los rociadores.",
  "Wrote the brief": "Escribí el brief",
  "My brief set the concept: Blade in his leather coat at the center, the ravers around him, a gritty and semi-realistic style, no dialogue, and one caption, \"When the hunters become the hunted,\" to show the role reversal.": "Mi brief definió el concepto: Blade con su abrigo de cuero en el centro, los ravers a su alrededor, un estilo crudo y semirrealista, sin diálogo, y una sola frase, \"When the hunters become the hunted\", para mostrar el cambio de papeles.",
  "Sketched three layouts": "Dibujé tres bocetos",
  "I drew three rough layouts in pencil: Blade standing among the ravers, Blade crouched with his sword inside a ring of attackers, and a close-up of Blade swinging his sword. The first one became the final cover, because his calm stance against the crowd says the most about the story.": "Dibujé tres bocetos a lápiz: Blade de pie entre los ravers, Blade agachado con su espada dentro de un círculo de atacantes, y un primer plano de Blade blandiendo la espada. El primero se convirtió en la portada final, porque su postura tranquila frente a la multitud es la que más dice de la historia.",
  "Painted it in Photoshop": "La pinté en Photoshop",
  "I painted the cover on separate, named layers in groups, so every part could be changed without damaging the rest. I made my own blood splatter brushes and a pattern, used layer masks to blend the figures into the background, and finished it with adjustment layers and layer styles.": "Pinté la portada en capas separadas, con nombre y en grupos, para poder cambiar cada parte sin dañar el resto. Creé mis propios pinceles de salpicaduras de sangre y un patrón, usé máscaras de capa para integrar las figuras con el fondo, y la terminé con capas de ajuste y estilos de capa.",
  "Reworked it in 2026": "La retrabajé en 2026",
  "Back in Photoshop, I gave the cover the parts of a real first issue: a new BLADE masthead, glowing red eyes behind his glasses, a redrawn 50 Years badge, a First Issue seal, and a price and UPC box.": "De vuelta en Photoshop, le di a la portada las partes de un primer número real: un nuevo logotipo de BLADE, ojos rojos que brillan detrás de sus lentes, una insignia de 50 Years redibujada, un sello de First Issue y un recuadro con el precio y el código UPC.",
  "Put it in the real world": "La llevé al mundo real",
  "I placed the finished cover on a printed comic, on a flat cover and on a shelf next to other Marvel comics, to see how it reads in a hand and next to real covers.": "Coloqué la portada terminada en un cómic impreso, en una portada plana y en un estante junto a otros cómics de Marvel, para ver cómo se lee en la mano y junto a portadas reales.",
  "The finished cover.": "La portada terminada.",
  "On a shelf next to other Marvel comics.": "En un estante junto a otros cómics de Marvel.",
  "Left: the cover in 2023. Right: the 2026 rework.": "Izquierda: la portada en 2023. Derecha: la versión retrabajada en 2026.",
  "My three rough layouts. The first one became the final cover.": "Mis tres bocetos. El primero se convirtió en la portada final.",
  "A class assignment became a cover that looks ready for a comic shop shelf. My instructor, Michael Maguire, graded it with \"Excellent work, Fredy. Portfolio worthy!\" Painting it taught me to work in layers and masks instead of on one flat image, and reworking it later showed me how much the cover type and details make a painting read as a real comic.": "Una tarea de clase se convirtió en una portada que parece lista para el estante de una tienda de cómics. Mi instructor, Michael Maguire, la calificó con \"Excellent work, Fredy. Portfolio worthy!\" (Excelente trabajo, Fredy. ¡Digna de portafolio!). Pintarla me enseñó a trabajar con capas y máscaras en lugar de una sola imagen plana, y retrabajarla después me mostró cuánto hacen los textos y detalles de la portada para que una pintura se lea como un cómic real."
});

Object.assign(enToEs, {
  "Brand identity for Carbonella's, a French-inspired steakhouse in Orlando's Thornton Park. I first designed it in Illustrator for a 2024 vector class assignment and rebuilt it in 2026 with a new logo, two spot colors and 18 branded mockups.": "Identidad de marca para Carbonella's, un steakhouse de inspiración francesa en Thornton Park, Orlando. La diseñé primero en Illustrator para un proyecto de mi clase de vector en 2024 y la reconstruí en 2026 con un nuevo logo, dos colores directos y 18 mockups de marca.",
  "Carbonella's is a fictional French-inspired steakhouse in the Thornton Park neighborhood of Orlando, with the tagline \"Steaks · Wine · Friends.\" It began in fall 2024 as Job 01, Restaurant Branding, in my Vector Illustration class (GRA2156): design a pictographic and typographic logo in Illustrator, in spot colors, and carry it onto a menu cover, a coaster or napkin and one more branded item. In 2026 I came back to it for my portfolio, redesigned the logo, set up a full logo system and placed it on 18 pieces, from leather menu covers and a blade sign to business cards, a wine label and chef coats.": "Carbonella's es un steakhouse ficticio de inspiración francesa en el barrio de Thornton Park, en Orlando, con el lema \"Steaks · Wine · Friends\". Empezó en otoño de 2024 como el Job 01, Restaurant Branding, de mi clase de Ilustración Vectorial (GRA2156): diseñar en Illustrator un logo pictográfico y tipográfico, en colores directos, y llevarlo a la portada de un menú, a un posavasos o servilleta y a una pieza de marca más. En 2026 volví a él para mi portafolio, rediseñé el logo, armé un sistema completo de logos y lo apliqué en 18 piezas, desde portadas de menú en cuero y un letrero de bandera hasta tarjetas de presentación, una etiqueta de vino y chaquetas de chef.",
  "Brand Designer – I designed the logo and its color and black versions, chose the type and spot colors, designed the menus and wine label, and placed the brand on signage, print, packaging and uniforms in Photoshop mockups.": "Diseñador de marca: diseñé el logo y sus versiones a color y en negro, elegí la tipografía y los colores directos, diseñé los menús y la etiqueta de vino, y apliqué la marca en letreros, impresos, empaques y uniformes en mockups de Photoshop.",
  "The brief asked for a logo that is both a picture and a name, in spot colors only: one version in a single spot color and one in two spot colors plus black. It had to fit a French-inspired steakhouse that mixes a classic steakhouse with a modern, trendy room. In class, everything had to be made in Illustrator, with no Image Trace, AI tools, pre-made art, drop shadows or blend modes. For the portfolio, the logo also had to hold up from a small coaster to a street sign, and in gold foil on leather.": "El brief pedía un logo que fuera imagen y nombre a la vez, solo en colores directos: una versión en un solo color directo y otra en dos colores directos más negro. Tenía que encajar con un steakhouse de inspiración francesa que mezcla el steakhouse clásico con un ambiente moderno. En clase, todo debía hacerse en Illustrator, sin Calco de imagen, herramientas de IA, arte prediseñado, sombras paralelas ni modos de fusión. Para el portafolio, el logo además tenía que funcionar desde un posavasos pequeño hasta un letrero en la calle, y en foil dorado sobre cuero.",
  "A wine glass forms the bull's face: the bowl is the face, the stem is the muzzle, and burgundy horns with fine gold filigree frame it. The wordmark is set in Playfair Display, a high-contrast serif with a French feel, over a spaced tagline with small horn-shaped swirls. The palette is two spot colors, Carbonellas Burgundy (#6B1917) and Carbonellas Gold (#CDA471), plus black for the one-color version.": "Una copa de vino forma la cara del toro: la copa es la cara, el tallo es el hocico, y unos cuernos burdeos con fina filigrana dorada la enmarcan. El nombre está en Playfair Display, una serif de alto contraste con aire francés, sobre un lema espaciado con pequeños remolinos en forma de cuerno. La paleta son dos colores directos, Carbonellas Burgundy (#6B1917) y Carbonellas Gold (#CDA471), más negro para la versión de un color.",
  "From Class Logo to Restaurant Brand": "Del logo de clase a la marca del restaurante",
  "spot colors, Burgundy and Gold, plus black": "colores directos, Burgundy y Gold, más negro",
  "logo files: mark, stacked, horizontal and wordmark": "archivos de logo: símbolo, vertical, horizontal y nombre",
  "branded mockups, from menus to signage": "mockups de marca, de menús a letreros",
  "Started from the 2024 logo": "Empecé desde el logo de 2024",
  "My first version was a gold bull head with a red wine glass for a face, next to a tall Bodoni wordmark in rust. I built it in Illustrator in ten steps, from a pencil draft and a traced outline to color studies and two final options. The idea worked, but the mark was flat and the type felt heavy for a French room.": "Mi primera versión era una cabeza de toro dorada con una copa de vino tinto por cara, junto a un nombre alto en Bodoni color óxido. La construí en Illustrator en diez pasos, desde un borrador a lápiz y un contorno calcado hasta estudios de color y dos opciones finales. La idea funcionaba, pero el símbolo era plano y la tipografía se sentía pesada para un lugar francés.",
  "Let the glass become the face": "Hice que la copa fuera la cara",
  "For the new mark, the glass is no longer inside the bull's head. It is the head: the bowl forms the face, the stem runs down to a pointed foot, and the horns curve up from the rim. Gold filigree on the horns and the ears adds the detail of an engraved wine label.": "En el nuevo símbolo la copa ya no está dentro de la cabeza del toro. Es la cabeza: la copa forma la cara, el tallo baja hasta un pie en punta y los cuernos se curvan desde el borde. La filigrana dorada en los cuernos y las orejas añade el detalle de una etiqueta de vino grabada.",
  "Gave it depth without effects": "Le di profundidad sin efectos",
  "After the first redraw looked flat, I added a darker burgundy along the outer edges of the horns, a heavier gold outline on the glass, a gold line on the surface of the wine and a wine color that deepens toward the top. All of it is flat color, so it still prints in spot inks.": "Cuando el primer redibujo se veía plano, agregué un burdeos más oscuro en los bordes exteriores de los cuernos, un contorno dorado más grueso en la copa, una línea dorada en la superficie del vino y un color de vino que se oscurece hacia arriba. Todo es color plano, así que se sigue imprimiendo en tintas directas.",
  "Set the type and the colors": "Definí la tipografía y los colores",
  "I replaced Bodoni with Playfair Display and spaced out the tagline, with thin gold rules that end in a small horn-shaped swirl. Then I set the two spot swatches, Carbonellas Burgundy and Carbonellas Gold, and a 100% black for the one-color version.": "Cambié Bodoni por Playfair Display y espacié el lema, con finas líneas doradas que terminan en un pequeño remolino en forma de cuerno. Luego definí las dos muestras de color directo, Carbonellas Burgundy y Carbonellas Gold, y un negro al 100% para la versión de un color.",
  "Built the logo system": "Armé el sistema de logos",
  "The final Illustrator file has nine artboards: the mark in color and black, a stacked logo in color and reversed on burgundy, a horizontal logo in color and black, and the wordmark alone in color, black and reversed.": "El archivo final de Illustrator tiene nueve mesas de trabajo: el símbolo a color y en negro, un logo vertical a color e invertido sobre burdeos, un logo horizontal a color y en negro, y el nombre solo a color, en negro e invertido.",
  "Designed the menus": "Diseñé los menús",
  "For the leather menu covers I designed a Prix Fixe page with four courses and a wine pairing for each, and for the bar a Social Hour card, \"Le Cinq à Sept.\" Both share a gold frame with the same horn swirls in the corners. The dishes and prices are sample content.": "Para las portadas de menú en cuero diseñé una página de Prix Fixe con cuatro tiempos y un vino para cada uno, y para el bar una carta de Social Hour, \"Le Cinq à Sept\". Las dos comparten un marco dorado con los mismos remolinos de cuerno en las esquinas. Los platos y precios son contenido de ejemplo.",
  "Made the mockups feel real": "Hice que los mockups se vieran reales",
  "I built the mockups as layered Photoshop files with the logo in Smart Objects. The menu cover logo is hot-stamped in gold foil, pressed into the leather with the grain showing through. The logos on the chef coats and aprons follow the folds of the fabric, and the house white wine got its own label, a Bourgogne Blanc.": "Construí los mockups como archivos de Photoshop en capas, con el logo en Objetos Inteligentes. El logo de la portada del menú está estampado en caliente con foil dorado, hundido en el cuero y con la textura visible. Los logos de las chaquetas de chef y los delantales siguen los pliegues de la tela, y el vino blanco de la casa tiene su propia etiqueta, un Bourgogne Blanc.",
  "The blade sign over the front door.": "El letrero de bandera sobre la puerta principal.",
  "Left: the logo in 2024. Right: the 2026 redesign.": "Izquierda: el logo en 2024. Derecha: el rediseño de 2026.",
  "The logo system, color palette and typography.": "El sistema de logos, la paleta de color y la tipografía.",
  "Business cards with the gold mark on a burgundy back.": "Tarjetas de presentación con el símbolo dorado sobre un reverso burdeos.",
  "The Prix Fixe page inside the menu cover. Dishes and prices are sample content.": "La página de Prix Fixe dentro de la portada del menú. Los platos y precios son contenido de ejemplo.",
  "The house white: a Bourgogne Blanc label.": "El vino blanco de la casa: una etiqueta de Bourgogne Blanc.",
  "Chef coats with the logo on the chest.": "Chaquetas de chef con el logo en el pecho.",
  "The Social Hour card for the bar.": "La carta de Social Hour para el bar.",
  "Server aprons in three colors.": "Delantales de mesero en tres colores.",
  "A coaster and a cloth napkin for the table.": "Un posavasos y una servilleta de tela para la mesa.",
  "My 2024 logo development, from a pencil draft to type studies with Bodoni.": "El desarrollo de mi logo en 2024, desde un borrador a lápiz hasta estudios de tipografía con Bodoni.",
  "A class logo became a restaurant brand that holds up from a coaster to a street sign and from spot ink to gold foil on leather. Coming back to it two years later taught me to judge a logo by where it will live, not only by how it looks on the artboard, and that depth can come from flat color instead of effects.": "Un logo de clase se convirtió en una marca de restaurante que funciona desde un posavasos hasta un letrero en la calle, y desde la tinta directa hasta el foil dorado sobre cuero. Volver a él dos años después me enseñó a juzgar un logo por el lugar donde va a vivir, no solo por cómo se ve en la mesa de trabajo, y que la profundidad puede venir del color plano en lugar de los efectos.",
  "A mobile app that helps restaurant servers check a guest's allergies against the whole menu, explain each answer and keep a record. A solo UX/UI project for my Advanced Interactive Design II class in fall 2026, from interviews to 51 high-fidelity screens and a clickable prototype.": "Una app móvil que ayuda a los meseros a revisar las alergias de un cliente contra todo el menú, explicar cada respuesta y guardar un registro. Un proyecto UX/UI individual para mi clase de Advanced Interactive Design II en otoño de 2026, desde entrevistas hasta 51 pantallas de alta fidelidad y un prototipo interactivo.",
  "AllergyGuard Pro is a mobile app for restaurant staff, with the tagline \"Allergy checks at the speed of service.\" When a guest names a food allergy, the server confirms it, taps the allergens, and the app checks every dish and sub-recipe on the menu. Each dish comes back Safe, Modify, Unsafe or Unverified, with the reason and the exact ingredient path, and the server logs a consult so the restaurant has a record of what the guest was told. It was the Freelance Job project in my Advanced Interactive Design II class in fall 2026, for AllergyGuard Technologies, a fictional food-safety startup in Orlando from the class brief. The sample restaurant, Harbor & Vine, is fictional too.": "AllergyGuard Pro es una app móvil para el personal de restaurantes, con el lema \"Allergy checks at the speed of service\" (revisiones de alergias a la velocidad del servicio). Cuando un cliente menciona una alergia, el mesero la confirma, marca los alérgenos y la app revisa cada plato y sub-receta del menú. Cada plato vuelve como Seguro, Modificar, No seguro o Sin verificar, con la razón y la ruta exacta de ingredientes, y el mesero registra una consulta para que el restaurante tenga constancia de lo que se le dijo al cliente. Fue el proyecto Freelance Job de mi clase de Advanced Interactive Design II en otoño de 2026, para AllergyGuard Technologies, una startup ficticia de seguridad alimentaria en Orlando del brief de la clase. El restaurante de ejemplo, Harbor & Vine, también es ficticio.",
  "UX/UI Designer (solo) – I did the research and interviews, the information architecture, wireframes, visual identity and design system, 51 high-fidelity screens for iPhone and an interactive Figma prototype with 7 flows.": "Diseñador UX/UI (individual) – Hice la investigación y las entrevistas, la arquitectura de información, los wireframes, la identidad visual y el sistema de diseño, 51 pantallas de alta fidelidad para iPhone y un prototipo interactivo en Figma con 7 flujos.",
  "During a busy service, a server has seconds to tell a guest which dishes are safe. The answer lives in a binder, sub-recipes, supplier labels and one chef's memory. Hidden sources like stocks, butters and oils get missed, and nothing records what the guest was told. It matters: about 1 in 10 U.S. adults has a food allergy (FARE; Gupta et al., 2019), and in a CDC study of 278 restaurants only 33% of servers had any food allergy training (Radke et al., 2017).": "Durante un servicio lleno, un mesero tiene segundos para decirle a un cliente qué platos son seguros. La respuesta vive en una carpeta, en sub-recetas, en etiquetas de proveedores y en la memoria de un chef. Las fuentes escondidas como fondos, mantequillas y aceites se pasan por alto, y nada registra lo que se le dijo al cliente. Importa: alrededor de 1 de cada 10 adultos en EE. UU. tiene una alergia alimentaria (FARE; Gupta et al., 2019), y en un estudio de los CDC en 278 restaurantes solo el 33% de los meseros tenía alguna capacitación sobre alergias alimentarias (Radke et al., 2017).",
  "Servers are the primary users, and chefs and managers review what the app can't confirm. Every status pairs an icon, a word and a color, never color alone, and Unverified adds a dashed border so it reads even in grayscale. Each flagged dish shows the path, not just the verdict, like Tilefish › Seafood velouté › Shrimp stock, with the allergen marked in highlighter yellow. Unverified dishes go to a chef, with a script for the server to tell the guest, and every consult saves the table, seat, allergens, dishes, staff and time, then locks.": "Los meseros son los usuarios principales, y los chefs y gerentes revisan lo que la app no puede confirmar. Cada estado combina un ícono, una palabra y un color, nunca solo color, y Sin verificar agrega un borde punteado para que se lea incluso en escala de grises. Cada plato marcado muestra la ruta, no solo el veredicto, como Tilefish › Seafood velouté › Shrimp stock, con el alérgeno marcado en amarillo resaltador. Los platos Sin verificar van a un chef, con un guion para que el mesero le hable al cliente, y cada consulta guarda la mesa, el asiento, los alérgenos, los platos, el personal y la hora, y luego se bloquea.",
  "From the Guest's Question to a Saved Record": "De la Pregunta del Cliente a un Registro Guardado",
  "interviews with kitchen staff": "entrevistas con personal de cocina",
  "secondary sources, from the CDC and FDA to FARE": "fuentes secundarias, desde los CDC y la FDA hasta FARE",
  "grayscale wireframes to high-fidelity screens": "wireframes en escala de grises a pantallas de alta fidelidad",
  "clickable flows in the Figma prototype": "flujos interactivos en el prototipo de Figma",
  "Researched the problem": "Investigué el problema",
  "I interviewed 5 kitchen staff, from an executive chef to a line cook, and read 18 secondary sources. A menu analysis of the client's 14 sample dishes showed that reading one dish's notes takes about 33 seconds before any cross-checking, and that 6 of the 14 share one chicken stock. I also audited 5 tools and practices, from the paper binder to Toast KDS, and none of them records the answer given to the guest.": "Entrevisté a 5 personas de cocina, desde un chef ejecutivo hasta un cocinero de línea, y leí 18 fuentes secundarias. Un análisis de los 14 platos de ejemplo del cliente mostró que leer las notas de un plato toma unos 33 segundos antes de revisar nada, y que 6 de los 14 comparten un mismo fondo de pollo. También analicé 5 herramientas y prácticas, desde la carpeta de papel hasta Toast KDS, y ninguna registra la respuesta que se le da al cliente.",
  "Defined who it's for": "Definí para quién es",
  "Eight insights shaped the product, among them: speed is safety, trust needs a reason, and no record means no defense. My primary persona is Maya Torres, a server who says \"I can't tell a guest 'I think it's fine'\". She is a composite built from the research, not a real participant. The goals were a full check in 3 taps or fewer and under 30 seconds, a reason for every flag and no guessing.": "Ocho hallazgos dieron forma al producto, entre ellos: la velocidad es seguridad, la confianza necesita una razón y sin registro no hay defensa. Mi persona principal es Maya Torres, una mesera que dice \"I can't tell a guest 'I think it's fine'\" (no le puedo decir a un cliente \"creo que está bien\"). Es un personaje compuesto a partir de la investigación, no una participante real. Las metas eran una revisión completa en 3 toques o menos y en menos de 30 segundos, una razón para cada alerta y nada de adivinar.",
  "Mapped the structure": "Tracé la estructura",
  "I made a sitemap, a content outline and 3 user flows, then drew 48 grayscale wireframes. The app settled on five tabs: Service, Check, Consults, Menu and Profile. The main flow runs from Service to Allergens, Results, Dish detail and a saved consult, with error paths for missing fields, a check that didn't finish and an Unverified dish.": "Hice un mapa del sitio, un esquema de contenido y 3 flujos de usuario, y luego dibujé 48 wireframes en escala de grises. La app quedó con cinco pestañas: Servicio, Revisar, Consultas, Menú y Perfil. El flujo principal va de Servicio a Alérgenos, Resultados, Detalle del plato y una consulta guardada, con rutas de error para campos vacíos, una revisión que no terminó y un plato Sin verificar.",
  "Cut the scope (Oct 15)": "Recorté el alcance (15 de octubre)",
  "After instructor feedback that the first plan was too big, I made servers the primary user, cut features like AI ingredient review, dark mode and camera label scanning, and started the main flow after the server confirms the allergens with the guest. Spanish moved into Profile.": "Después de que mi instructor me dijera que el primer plan era demasiado grande, hice de los meseros el usuario principal, recorté funciones como la revisión de ingredientes con IA, el modo oscuro y el escaneo de etiquetas con la cámara, y empecé el flujo principal después de que el mesero confirma los alérgenos con el cliente. El español pasó a Perfil.",
  "Rebranded from amber to teal (Nov 7)": "Cambié la marca de ámbar a verde azulado (7 de noviembre)",
  "The first visual direction was amber. I rebuilt the palette around teal (#0E7490), moved Modify from amber to violet so it could never be mistaken for a warning, and kept yellow only as a highlighter for allergens. The mark is a shield with a check on a teal app icon, set with Inter and DM Mono.": "La primera dirección visual era ámbar. Reconstruí la paleta alrededor del verde azulado (#0E7490), cambié Modificar de ámbar a violeta para que nunca se confundiera con una advertencia y dejé el amarillo solo como resaltador de alérgenos. El símbolo es un escudo con una marca de verificación sobre un ícono de app verde azulado, con Inter y DM Mono.",
  "Reworked it after review (Nov 19)": "Lo retrabajé después de la revisión (19 de noviembre)",
  "My instructor's note was that \"much of the app appears similar to a low-fidelity wireframe.\" I added teal header bands, solid status chips, tinted summary tiles, a status-colored edge on each dish card, icon tiles on menu rows, back links on Menu and Consults and a profile photo, and set 12 px as the minimum text size everywhere.": "El comentario de mi instructor fue que \"much of the app appears similar to a low-fidelity wireframe\" (gran parte de la app parece un wireframe de baja fidelidad). Agregué bandas de encabezado en verde azulado, etiquetas de estado sólidas, recuadros de resumen con tinte, un borde del color del estado en cada tarjeta de plato, íconos en las filas del menú, enlaces para volver en Menú y Consultas y una foto de perfil, y fijé 12 px como el tamaño mínimo de texto en todas partes.",
  "Planned the usability test": "Planifiqué la prueba de usabilidad",
  "I wrote a test plan for 3 participants, 2 servers and 1 sous chef, covering the check, explain, Unverified, log, search and settings tasks. The sessions haven't been run yet, so this case study reports no test results.": "Escribí un plan de prueba para 3 participantes, 2 meseros y 1 sous chef, con las tareas de revisar, explicar, Sin verificar, registrar, buscar y ajustes. Las sesiones todavía no se han hecho, así que este caso de estudio no reporta resultados de pruebas.",
  "The Welcome screen in a Photoshop device mockup.": "La pantalla de bienvenida en un mockup de dispositivo hecho en Photoshop.",
  "The main flow, from the guest's question to a saved record.": "El flujo principal, desde la pregunta del cliente hasta un registro guardado.",
  "The Menu, Consults, Profile and Accessibility screens.": "Las pantallas de Menú, Consultas, Perfil y Accesibilidad.",
  "Grayscale wireframes next to the final screens.": "Wireframes en escala de grises junto a las pantallas finales.",
  "The color palette, status chips, type and app icon.": "La paleta de color, las etiquetas de estado, la tipografía y el ícono de la app.",
  "Results and Menu, before and after my instructor's review.": "Resultados y Menú, antes y después de la revisión de mi instructor.",
  "A class brief became an app that answers a guest's allergy question for every dish on the menu, with a reason the server can repeat and a record the restaurant can stand behind. Working solo from interviews to prototype taught me to cut scope early and design for the floor, with gloves, glare and noise in mind, and the instructor review showed me that a clear structure only feels finished once color and hierarchy do the work at a glance.": "Un brief de clase se convirtió en una app que responde la pregunta de un cliente sobre alergias para cada plato del menú, con una razón que el mesero puede repetir y un registro que respalda al restaurante. Trabajar solo desde las entrevistas hasta el prototipo me enseñó a recortar el alcance temprano y a diseñar para la sala, pensando en guantes, reflejos y ruido, y la revisión de mi instructor me mostró que una estructura clara solo se siente terminada cuando el color y la jerarquía hacen el trabajo a primera vista.",
});

Object.assign(enToEs, {
  "A fictional credit union website designed and built with my I-4 Studio team for the Advanced Interactive Design II class at Valencia College, then turned into a live, working prototype on GitHub Pages.": "El sitio web de una cooperativa de crédito ficticia, diseñado y construido con mi equipo I-4 Studio para la clase Advanced Interactive Design II de Valencia College, y convertido después en un prototipo en vivo y funcional en GitHub Pages.",
  "HarborTrust Credit Union is a fictional client created for a class project, so it has no real members, accounts or products. My team, an agency we named I-4 Studio, designed its website in Figma. We chose a lighthouse as the brand mark, built a shared design system, and designed the screens for personal and business banking, loans, financial education, community pages, locations and appointments, and membership. After the design was done, I helped turn those screens into a live site you can click through.": "HarborTrust Credit Union es un cliente ficticio creado para un proyecto de clase, así que no tiene socios, cuentas ni productos reales. Mi equipo, una agencia a la que llamamos I-4 Studio, diseñó su sitio web en Figma. Elegimos un faro como marca, creamos un sistema de diseño compartido y diseñamos las pantallas de banca personal y empresarial, préstamos, educación financiera, páginas de comunidad, sucursales y citas, y membresía. Cuando el diseño estuvo listo, ayudé a convertir esas pantallas en un sitio en vivo por el que se puede navegar.",
  "UX/UI Director on a team project – I helped lead the design team, ran the technical team's meetings, helped finish the design system, and designed and built high-fidelity screens. I then translated the final Figma design into the live HTML, CSS and JavaScript prototype, using Claude as a coding assistant.": "Director de UX/UI en un proyecto de equipo: ayudé a dirigir al equipo de diseño, dirigí las reuniones del equipo técnico, ayudé a terminar el sistema de diseño y diseñé y construí pantallas de alta fidelidad. Después traduje el diseño final de Figma al prototipo en vivo en HTML, CSS y JavaScript, usando a Claude como asistente de programación.",
  "The team had already designed the whole site, so the live version had to match the Figma design exactly. My job was not to redesign anything but to make a static design feel like a real website: forms that can be completed, menus that open, calculators that work and pages that respond as you move through them.": "El equipo ya había diseñado todo el sitio, así que la versión en vivo tenía que coincidir exactamente con el diseño de Figma. Mi trabajo no era rediseñar nada, sino lograr que un diseño estático se sintiera como un sitio web real: formularios que se pueden completar, menús que se abren, calculadoras que funcionan y páginas que responden mientras uno avanza.",
  "I built every page in plain HTML, CSS and JavaScript from the Figma design and published the site on GitHub Pages. I kept the team's colors, type and layouts as designed, and added behavior on top: pop-ups and flows that guide a visitor from \"Become a Member\" to an application, live loan calculators, a branch locator, an appointment scheduler and a rate comparison tool.": "Construí cada página con HTML, CSS y JavaScript simples a partir del diseño de Figma y publiqué el sitio en GitHub Pages. Mantuve los colores, la tipografía y los diseños del equipo tal como fueron creados, y añadí comportamiento encima: ventanas emergentes y flujos que guían al visitante desde \"Become a Member\" hasta una solicitud, calculadoras de préstamos en vivo, un localizador de sucursales, un agendador de citas y una herramienta para comparar tasas.",
  "From Figma Screens to a Working Site": "De las pantallas de Figma a un sitio funcional",
  "Designed as a team": "Diseñado en equipo",
  "We worked as the I-4 Studio agency, with separate groups for the design system and the technical build. We picked the lighthouse as the primary logo direction, with an anchor and a sun as backups, and agreed on one design system for the whole site.": "Trabajamos como la agencia I-4 Studio, con grupos separados para el sistema de diseño y la construcción técnica. Elegimos el faro como dirección principal del logo, con un ancla y un sol como respaldos, y acordamos un solo sistema de diseño para todo el sitio.",
  "Built the pages from Figma": "Construí las páginas desde Figma",
  "I translated the finished screens one page at a time, matching spacing, color and type to the design. Every page has a version for desktop and one for phones.": "Traduje las pantallas terminadas una página a la vez, ajustando el espaciado, el color y la tipografía al diseño. Cada página tiene una versión para computadora y otra para teléfono.",
  "Made the flows work": "Hice que los flujos funcionaran",
  "Choosing \"Apply Now\" asks whether you are already a member, then leads to the right application form. There are forms for each account and loan, plus a membership sign-up. The forms are a prototype: nothing you type is sent or stored.": "Al elegir \"Apply Now\" el sitio pregunta si ya eres socio y luego lleva al formulario de solicitud correcto. Hay formularios para cada cuenta y préstamo, además de una inscripción de membresía. Los formularios son un prototipo: nada de lo que escribes se envía ni se guarda.",
  "Added tools that respond": "Añadí herramientas que responden",
  "The calculators update as you type, the locations page filters and gives directions, the appointment tool ends with a calendar file you can add to your own calendar, and the comparison tool can highlight the differences between accounts.": "Las calculadoras se actualizan mientras escribes, la página de sucursales filtra y da indicaciones, la herramienta de citas termina con un archivo de calendario que puedes añadir al tuyo, y la herramienta de comparación puede resaltar las diferencias entre cuentas.",
  "Added motion without changing the design": "Añadí movimiento sin cambiar el diseño",
  "Photos move slightly as you scroll, pages fade between each other, menus slide open and the leadership cards flip to show a short bio. Visitors who ask their device for less motion get a calmer version.": "Las fotos se mueven ligeramente al desplazarte, las páginas se funden entre sí, los menús se deslizan y las tarjetas de liderazgo se voltean para mostrar una breve biografía. Los visitantes que piden a su dispositivo menos movimiento reciben una versión más tranquila.",
  "Checked accessibility": "Revisé la accesibilidad",
  "I ran an automated accessibility check across the pages and fixed what it found: labeled form fields, one main area per page, keyboard focus in menus and pop-ups, and clearer text color where it was too light.": "Ejecuté una revisión automática de accesibilidad en todas las páginas y corregí lo que encontró: campos de formulario con etiquetas, un área principal por página, enfoque de teclado en menús y ventanas emergentes, y un color de texto más claro donde era demasiado tenue.",
  "The site lives in a GitHub repository and is served by GitHub Pages, so every update goes live and anyone can open the real site.": "El sitio vive en un repositorio de GitHub y se sirve con GitHub Pages, así que cada actualización se publica y cualquiera puede abrir el sitio real.",
  "A complete, clickable prototype of a fictional credit union, live online. Built in a studio-style class (I-4 Studio) where our team worked like a small agency for a client. I turned the team's Figma design into a working website and adjusted it where the site needed it. HarborTrust is our fictional client for this class project, created to show what we can build together.": "Un prototipo completo y navegable de una cooperativa de crédito ficticia, publicado en línea. Creado en una clase estilo estudio (I-4 Studio) donde nuestro equipo trabajó como una pequeña agencia para un cliente. Convertí el diseño de Figma del equipo en un sitio web funcional y lo ajusté donde el sitio lo necesitaba. HarborTrust es nuestro cliente ficticio para este proyecto de clase, creado para mostrar lo que podemos construir juntos.",
  "The HarborTrust home page on a laptop and on a phone: the lighthouse logo, the headline Banking Built Around You and the secure login panel": "La página de inicio de HarborTrust en una laptop y en un teléfono: el logo del faro, el titular Banking Built Around You y el panel de acceso seguro",
  "The home page on a laptop and a phone.": "La página de inicio en una laptop y en un teléfono.",
  "The HarborTrust loan calculators page on a laptop next to the loans page on a phone": "La página de calculadoras de préstamos de HarborTrust en una laptop junto a la página de préstamos en un teléfono",
  "The loan calculators on a laptop and the loans page on a phone.": "Las calculadoras de préstamos en una laptop y la página de préstamos en un teléfono.",
  "A concept mockup of the HarborTrust lighthouse logo on the brick wall of a bank office where two people shake hands, with the logo repeated on a laptop and a folder": "Un mockup conceptual del logo del faro de HarborTrust en la pared de ladrillo de una oficina bancaria donde dos personas se dan la mano, con el logo repetido en una laptop y una carpeta",
  "Concept mockup: the logo on a branch wall, a laptop and a folder.": "Mockup conceptual: el logo en la pared de una sucursal, una laptop y una carpeta.",
  "A concept mockup of a group of smiling people giving a thumbs up in front of a large HarborTrust lighthouse logo on a wall": "Un mockup conceptual de un grupo de personas sonrientes con el pulgar arriba frente a un gran logo del faro de HarborTrust en una pared",
  "Concept mockup: the logo as a wall graphic behind a team.": "Mockup conceptual: el logo como gráfico de pared detrás de un equipo.",
  "A HarborTrust website and digital platform showcase: the lighthouse logo above a desktop monitor and three more page previews": "Una muestra del sitio web y la plataforma digital de HarborTrust: el logo del faro sobre un monitor de escritorio y tres vistas previas más de páginas"
});

const esToEn = Object.fromEntries(Object.entries(enToEs).map(([en, es]) => [es, en]));
currentLanguage = savedLanguage === 'es' ? 'es' : 'en';

function translateString(value, lang = currentLanguage) {
  const trimmed = value.trim();
  if (!trimmed) return value;
  const dictionary = lang === 'es' ? enToEs : esToEn;
  const translated = dictionary[trimmed];
  if (translated) return value.replace(trimmed, translated);
  let output = value;
  Object.entries(dictionary)
    .sort((a, b) => b[0].length - a[0].length)
    .forEach(([source, target]) => {
      if (source.length > 2 && output.includes(source)) {
        output = output.split(source).join(target);
      }
    });
  return output;
}

function translateTextNodes(root = document.body) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent || ['SCRIPT', 'STYLE'].includes(parent.tagName)) return NodeFilter.FILTER_REJECT;
      return node.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    }
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(node => { node.nodeValue = translateString(node.nodeValue); });
}

function setLanguage(lang) {
  currentLanguage = lang === 'es' ? 'es' : 'en';
  document.documentElement.lang = currentLanguage;
  languageToggle?.classList.toggle('is-spanish', currentLanguage === 'es');
  languageToggle?.setAttribute('aria-pressed', String(currentLanguage === 'es'));
  languageToggle?.setAttribute('aria-label', currentLanguage === 'es' ? 'Switch to English' : 'Cambiar a español');
  const isLightTheme = document.body.classList.contains('light-theme');
  themeToggle?.setAttribute(
    'aria-label',
    currentLanguage === 'es'
      ? (isLightTheme ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro')
      : (isLightTheme ? 'Switch to dark mode' : 'Switch to light mode')
  );
  document.title = currentLanguage === 'es'
    ? 'Fredy J Yanes – Portafolio de Diseñador Gráfico'
    : 'Fredy J Yanes – Graphic Designer Portfolio';
  translateTextNodes();
  qsa('[aria-label]').forEach(el => {
    if (el !== languageToggle && el !== themeToggle) {
      el.setAttribute('aria-label', translateString(el.getAttribute('aria-label')));
    }
  });
}

languageToggle?.addEventListener('click', () => {
  const nextLanguage = currentLanguage === 'es' ? 'en' : 'es';
  localStorage.setItem('portfolio-language', nextLanguage);
  setLanguage(nextLanguage);
});

// ==================== COPY EMAIL ====================
// mailto links need a mail app. For visitors without one (for example, Gmail in
// the browser), the "Copy email address" button puts the address on the clipboard.
function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  }
  return new Promise((resolve, reject) => {
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.appendChild(field);
    field.select();
    const ok = document.execCommand('copy');
    field.remove();
    ok ? resolve() : reject(new Error('copy failed'));
  });
}

qsa('.copy-email').forEach(button => {
  let resetTimer;
  button.addEventListener('click', () => {
    const email = button.dataset.email;
    const status = button.parentElement.querySelector('.copy-email-status');
    const es = currentLanguage === 'es';
    copyText(email).then(() => {
      button.textContent = es ? 'Correo copiado ✓' : 'Email copied ✓';
      button.classList.add('is-copied');
      if (status) status.textContent = es ? `${email} copiado al portapapeles` : `${email} copied to clipboard`;
    }).catch(() => {
      // Clipboard blocked: show the address so it can be copied by hand
      button.textContent = email;
      if (status) status.textContent = email;
    });
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      button.textContent = currentLanguage === 'es' ? 'Copiar dirección de correo' : 'Copy email address';
      button.classList.remove('is-copied');
      if (status) status.textContent = '';
    }, 2500);
  });
});

// ==================== MAIN NAV ====================
const mainNav = qs('#main-nav');
const allNavLinks = qsa('[data-section]');
const mainSections = ['home','about','more-projects','contact'];

function setActiveNav(id) {
  allNavLinks.forEach(l => l.classList.toggle('active', l.dataset.section === id));
}

allNavLinks.forEach(link => {
  link.addEventListener('click', () => {
    const id = link.dataset.section;
    const el = document.getElementById(id);
    if (!el) return;
    const navH = mainNav.offsetHeight;
    window.scrollTo({ top: el.offsetTop - navH, behavior: 'smooth' });
    setActiveNav(id);
    setMobileMenu(false);
  });
});

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// Scroll spy + parallax + nav shrink
window.addEventListener('scroll', () => {
  const scrollPos = window.scrollY + 160;
  const windowBottom = scrollPos + window.innerHeight;
  const docHeight = document.documentElement.scrollHeight;
  let current = 'home';
  if (windowBottom >= docHeight - 100) {
    current = 'contact';
  } else {
    for (const id of [...mainSections].reverse()) {
      const el = document.getElementById(id);
      if (el && scrollPos >= el.offsetTop - 100) { current = id; break; }
    }
  }
  setActiveNav(current);

  // Nav shrink on scroll
  if (window.scrollY > 50) {
    mainNav.classList.add('nav-scrolled');
  } else {
    mainNav.classList.remove('nav-scrolled');
  }

  // Skip the parallax and sliding headline for visitors who ask for reduced motion
  if (reduceMotion.matches) return;

  // About parallax layers
  const aboutSection = qs('#about');
  if (aboutSection) {
    const rect = aboutSection.getBoundingClientRect();
    const progress = -rect.top / (rect.height + window.innerHeight);
    const layer1 = qs('.layer-1');
    const layer2 = qs('.layer-2');
    if (layer1) layer1.style.transform = `translateY(${progress * 80}px)`;
    if (layer2) layer2.style.transform = `translateY(${progress * -60}px)`;
  }

  // Hero parallax layers + decos
  const heroImage = document.querySelector('.parallax-hero');
  const deco1 = document.querySelector('.deco-1');
  const deco2 = document.querySelector('.deco-2');
  const scrollY = window.scrollY;

  if (heroImage) heroImage.style.transform = `translateY(${scrollY * 0.08}px) scale(1.08)`;
  if (deco1) deco1.style.transform = `translateY(${scrollY * 0.05}px) translateX(${scrollY * 0.03}px)`;
  if (deco2) deco2.style.transform = `translateY(${scrollY * -0.06}px) translateX(${scrollY * -0.02}px)`;

  // H1 Text Sliding Animation on Scroll
  const heroSection = qs('#home');
  const heroTitle = qs('.hero-title');
  if (heroSection && heroTitle) {
    const heroRect = heroSection.getBoundingClientRect();
    const heroProgress = -heroRect.top / (heroRect.height + window.innerHeight);
    const slideAmount = Math.min(Math.max(heroProgress * 15, 0), 8);
    heroTitle.style.transform = `translateX(${slideAmount}%)`;
  }
}, { passive: true });

// Keep the menu button's aria-expanded in sync so screen readers announce open/closed.
const mobileMenu    = qs('#mobile-menu');
const mobileMenuBtn = qs('#mobile-menu-btn');
function setMobileMenu(open) {
  mobileMenu.classList.toggle('hidden', !open);
  mobileMenuBtn.setAttribute('aria-expanded', String(open));
}
mobileMenuBtn.addEventListener('click', () =>
  setMobileMenu(mobileMenu.classList.contains('hidden')));

// ==================== TAG FLOATING ====================
function initTagFloating() {
  qsa('.skills-cloud .tag').forEach((tag, i) => {
    const dur  = (3.5 + Math.random() * 2.5).toFixed(2) + 's';
    const del  = (Math.random() * 2).toFixed(2) + 's';
    tag.style.setProperty('--float-dur', dur);
    tag.style.setProperty('--float-delay', del);
    const delay = (parseInt(tag.style.getPropertyValue('--d') || 0) * 60 + 200);
    setTimeout(() => tag.classList.add('floating'), delay + 420);
  });
}
initTagFloating();

// ==================== SLIDER ====================
const slider      = qs('#slider');
const prevBtn     = qs('#slider-prev');
const nextBtn     = qs('#slider-next');
const dotsWrap    = qs('#slider-dots');
const CARD_W      = 286 + 20;

function renderSlider() {
  slider.innerHTML = moreProjects.map((p, i) => `
    <div class="slider-card" data-index="${i}" role="button" tabindex="0" aria-label="${p.title}">
      <div class="slider-card-image${p.imageFit === 'contain' ? ' slider-card-image--contain' : ''}">
        <img src="${p.image}" alt="${p.imageAlt || p.title}" loading="lazy">
        <span class="slider-card-category">${p.category}</span>
      </div>
      <div class="slider-card-info">
        <h3 class="slider-card-title">${p.title}</h3>
        <p class="slider-card-desc">${p.description}</p>
      </div>
    </div>
  `).join('');

  dotsWrap.innerHTML = moreProjects.map((_,i) =>
    `<button class="dot" data-slide="${i}" aria-label="Go to project ${i+1}"></button>`
  ).join('');

  qsa('.slider-card').forEach(card => {
    const open = () => openProjectModal(moreProjects[+card.dataset.index]);
    card.addEventListener('click', open);
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
    });
  });
  qsa('.dot').forEach(dot => dot.addEventListener('click', () => scrollToSlide(+dot.dataset.slide)));
  updateSlider();
}

function updateSlider() {
  const canLeft  = slider.scrollLeft > 2;
  const canRight = slider.scrollLeft < slider.scrollWidth - slider.clientWidth - 2;
  prevBtn.disabled = !canLeft;
  nextBtn.disabled = !canRight;
  const maxIndex = moreProjects.length - 1;
  const active = Math.max(0, Math.min(maxIndex, Math.round(slider.scrollLeft / CARD_W)));
  qsa('.dot').forEach((d,i) => d.classList.toggle('active', i === active));
}

function scrollToSlide(i) { slider.scrollTo({ left: i * CARD_W, behavior: 'smooth' }); }
prevBtn.addEventListener('click', () => slider.scrollBy({ left: -CARD_W, behavior: 'smooth' }));
nextBtn.addEventListener('click', () => slider.scrollBy({ left:  CARD_W, behavior: 'smooth' }));
slider.addEventListener('scroll', updateSlider, { passive: true });
renderSlider();
setLanguage(currentLanguage);
enhanceGlowButtons();

// ==================== PROJECT MODAL ====================
const modalOverlay  = qs('#project-modal');
const modalClose    = qs('#modal-close');
const modalImage    = qs('#modal-image');
const modalCategory = qs('#modal-category');
const modalTitle    = qs('#modal-title');
const modalDesc     = qs('#modal-description');
const modalDetails  = qs('#modal-details');
const modalContent  = qs('#project-modal .modal-content');
const pageContent   = qs('#app');
let modalReturnFocus = null;

function isModalOpen() { return !modalOverlay.classList.contains('hidden'); }

function openProjectModal(project) {
  // Remember which card opened the popup so focus can go back to it on close.
  modalReturnFocus = document.activeElement;
  modalImage.src     = project.image;
  modalImage.alt     = project.imageAlt || project.title;
  modalCategory.textContent = project.category;
  modalTitle.textContent    = project.title;
  modalDesc.textContent     = project.description;

  let html = '';
  const d = project.details || {};
  // The live site (or prototype) link sits at the very top so visitors find it without scrolling.
  if (d.link)      html += `<a href="${d.link.href}" target="_blank" rel="noopener" class="view-project-link modal-link">${d.link.label} <span class="external-icon" aria-hidden="true">↗</span></a>`;
  if (d.overview)  html += `<h3>Overview</h3><p>${d.overview}</p>`;
  if (d.role)      html += `<h3>My Role</h3><p>${d.role}</p>`;
  if (d.tools)     html += `<h3>Tools</h3><div class="skills-tags">${d.tools.map(t=>`<span class="tag">${t}</span>`).join('')}</div>`;
  if (d.challenge) html += `<h3>The Challenge</h3><p>${d.challenge}</p>`;
  if (d.solution)  html += `<h3>The Solution</h3><p>${d.solution}</p>`;
  if (d.updates)   html += `<h3>${d.processTitle || 'The Process'}</h3>`;
  if (d.stats)     html += `<div class="modal-stats">${d.stats.map(st=>`<div class="modal-stat"><span class="modal-stat-value">${st.value}</span><span class="modal-stat-label">${st.label}</span></div>`).join('')}</div>`;
  if (d.updates)   html += `<ul class="modal-updates">${d.updates.map(u=>`<li><h4>${u.title}</h4><p>${u.text}</p></li>`).join('')}</ul>`;
  if (d.gallery)   html += `<div class="modal-gallery">${d.gallery.map(g=>`<figure${g.size ? ` class="is-${g.size}"` : ''}><img src="${g.src}" alt="${g.alt}" loading="lazy"><figcaption>${g.caption}</figcaption></figure>`).join('')}</div>`;
  if (d.outcome)   html += `<h3>Outcome</h3><p>${d.outcome}</p>`;
  modalDetails.innerHTML = html;
  translateTextNodes(modalOverlay);

  modalOverlay.classList.remove('hidden');
  // Always start a case study at the top, even if the last one was scrolled down.
  // Set after un-hiding: a hidden (display:none) element ignores scrollTop.
  modalContent.scrollTop = 0;
  modalOverlay.scrollTop = 0;
  document.body.style.overflow = 'hidden';
  // Hide the page behind from keyboard and screen readers, then move focus into the popup.
  pageContent.inert = true;
  pageContent.setAttribute('aria-hidden', 'true');
  modalClose.focus({ preventScroll: true });
}

function closeModal() {
  if (!isModalOpen()) return;
  modalOverlay.classList.add('hidden');
  document.body.style.overflow = '';
  pageContent.inert = false;
  pageContent.removeAttribute('aria-hidden');
  if (modalReturnFocus && document.contains(modalReturnFocus)) {
    modalReturnFocus.focus({ preventScroll: true });
  }
  modalReturnFocus = null;
}

// Keep Tab and Shift+Tab inside the popup while it is open.
modalOverlay.addEventListener('keydown', e => {
  if (e.key !== 'Tab') return;
  const focusable = [...modalOverlay.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')]
    .filter(el => el.offsetParent !== null);
  if (!focusable.length) return;
  const first = focusable[0];
  const last  = focusable[focusable.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', e => { if (e.target === modalOverlay) closeModal(); });

// ==================== KEYBOARD ====================
// The Discount Beds Belfast case study now lives on its own page: /discount-beds-belfast/
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (isModalOpen()) { closeModal(); return; }
  if (!mobileMenu.classList.contains('hidden')) { setMobileMenu(false); mobileMenuBtn.focus(); }
});
