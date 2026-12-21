# Eri Macros

## Tasks to be accomplished

- Landing Page Design in accordance to the design rules
- Product Page Design in accordance to the product design rules
- DESIGN.md contains specifications regarding the color schemes as well as the font and spacing rules
- Keep every design element responsive by following CUBE CSS Methodology
- For pictures, for the time being use unsplash api to load images of required sizes.
- For content, go through the content reference website erimacros.com.
- For every transition and animation, keep it exactly like it is in deltacafes.com

### Technologies To Be Used

- Front end - HTML5, CSS3, JS (no libraries or frameworks)
- Back end - php, mysql

- Keep one base css file to load all of the variables and color schemes and fonts.
- Keep another css file to do the stylings.
- All of the developments, should be done in folder hierarchy.
- All front-end files, should go in ./front-end
- All html files should go in ./front-end/pages
- All css files should go in ./front-end/styles
- All script files should go in ./front-end/scripts
- Keep separate script files, for network requests and styling.

Backend does not needs to be developed at the moment. We will design every page first.

## Landing Page Design Rules

- Follow the Delta Cafes menu layout and interaction style. Link menu options to pages listed in the README and use the supplied logo without recoloring it. On desktop, center the logo between both navigation groups inside one continuous rounded rectangular surface with transparent blur. Do not split the header into three surfaces or add a tinted fill. Keep the header sticky and match the reference hover and menu transitions. On mobile, align the smaller logo mark and Eri Macros wordmark at the left, with the hamburger at the right inside the same nav surface.
- The footer will also follow the exact same design principle as that has been used by delta cafe.
- The hero should follow Delta Cafés’ image-led composition and be exactly `100vh` tall. Use four still images in a continuous breathing sequence: the first image scales up, the next starts at that exact ending scale and scales back down, then the next alternates direction. Cross fade at the handoff while preserving the scale between images to avoid a visible jump. Do not add the reference site's video timeline. Keep the heading and a compact featured product card on the right.
- Build the product marquee from square Unsplash image cards. Keep it moving continuously with the reference-like smooth transitions and pause on hover. Do not show “Drag to explore” or other drag instructions.
- Right below the hero image and product marquee place an immersive journey section that fills at least one viewport. Use the light palette background and center the heading above a continuous, end-to-end route. Use the Delta Cafés Coffee Cycle section and `references/journey.jpeg` as art references. Build a hand-drawn SVG route with custom line-art stage illustrations; draw it on scroll. Put stage icons inside filled circular milestones along the route, then let the milestone text float beside alternating sides with varied spacing. Do not put milestones in rectangular cards or add leaves to the route. The route should flow left to right on desktop and top to bottom on mobile. Keep every stage fully readable at narrow mobile widths. The stages and icons are there in the references/journey.jpeg image. For current scope, the stages are,
-- Origins: Rooted in Northeast India, the Eri silkworm thrives in harmony with nature.
-- Rearing: Nurtured through generations of knowledge, care and sustainable practices.
-- Heritage: Eri Polu - a traditional delicacy and a part of our cultural and culinary heritage.
-- Discovery: Science reveals the nutritional potential within, unlocking the power of Eri protein.
-- Innovation: Eri Macros transforms heritage and sciences into innovative nutrition  for a better future.

- These are the stages that needs to be present, make it like the path starts from one end and then goes in snake pattern, till the last stage is reached, and every cavity houses one stage. Also make it animated, so that when user scrolls there, then it starts to grow out.

- Another section will be BMI section, that takes the weight and height and gender of a portion and prepares a protein dietary requirement for them. Like a Protein Calculator, then it builds a daily meal section from them and pushes one of our products. I want this to be interactive. There should be visual food items floating around randomly, with the amount of protein they carry hanging on top of them, that should be the background. Also for every section there should be spacing between them, somewhere around spacing-xl. Now the background of this section becomes, the light theme with items like egg, meat, banana, apple, other fruits, cereals, pulses floating around with their protein amount on top, but it should not be too cluttered, so around 3 to 4 items at most should be present at once, once one fades away off the corner another should appear, and keep it random but moving one screen to another, but all should not be moving in the same direction some left to right while others right to left. Next in the middle in a card with background-blur, so the floating items float underneath it. There should be three input sections, with height weight and gender selection, and for these input, i want to copy google's login form design, where the placeholder moves into the border. That gives a clean layout. And a calculate button, which should then based upon online data and pre fed lookup tables, calculate the daily protein intake, based upon some standard formula. And then push the things that they need to take on a daily basis concluding with one spoon of one of our products. In real life, the logic will go like this, the calculation will happen at the backend, where it will calculate the protein intake, and then send a product info with feeding instructions to match the protein required. Also there should be two more fields in the input form, one select input, where the options include life style choices, like they live active, or less active, kind of that, do some research online and check that info out. Another optional field should be of flavor, for now keep it chocolate and neutral. Once the submit button is clicked, the form disappears and the data of the daily feed appears, and for loading time, the loading animation should only happen in this section rest all of the page must be accessible. We will decide loading animation later on. In this daily meal section, it should display the daily food items, that they should eat, and how much protein to take. Also in the form section add two radio inputs of Weight Gain and Weight Loss. Then prepare the dietary instructions accordingly. In production we will replace this algo with a csv file containing the certified pediatrician's info. For now do some online doodling and prepare this. Let's start with the UI.

- Current header update: place the desktop navigation groups and centered logo inside one continuous rounded rectangular surface with transparent blur; do not use three independent header surfaces. On mobile, keep the smaller wordmark to the left and hamburger at the right inside that same surface.
- Current BMI motion update: use three to four large unframed food visuals with protein labels beneath. Spawn items at random section edges with randomized initial directions and speeds. Items move freely and change direction only on collision with another item. When an item exits the section, respawn it at a random edge with a new randomized trajectory. Pause the simulation offscreen and respect reduced motion. Reveal the frosted card with a scroll-triggered rise from below.
- Use female and male emoji radio choices, plus a vegetarian checkbox that swaps the sample meal choices. The result view shows the daily total above a meal table, highlights the Eri protein row, keeps an “Edit details” return-to-form button, links “Let’s change” to checkout, and labels the mock recommendation “Tentative calculation.”
- On mobile (600px and below), hide the floating food background completely and keep the BMI section plain. Preserve floating food visuals on tablet and desktop. On mobile and tablet navigation layouts, give the shared nav surface enough translucent contrast and blur for the logo and hamburger to remain readable over both light and dark content; use a light translucent surface once scrolled onto light sections.
- In the current mobile-menu treatment, keep the collapsed nav card transparent with blur. When expanded, make the full-screen `.mobile-menu` backdrop a rich blooming green gradient with strong blur, and place the menu links above it in light text.

For the landing page, the current scope is the header, hero, product marquee, animated Eri journey, and footer. Do not add the about/story or sustainability motifs unless the scope is explicitly changed.
