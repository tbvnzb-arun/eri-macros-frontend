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

- Follow the Delta Cafés menu layout and interaction style. Link menu options to the pages listed in the main README. Use the supplied logo from `./assets` without recoloring it. On desktop, center the logo and place navigation groups on both sides. Give the left navigation group, logo/wordmark, and right navigation group separate rounded surfaces with a transparent background and `backdrop-filter: blur(...)`; do not add a tinted fill, fixed scroll-state fill, or one large rectangular background behind the header. Keep the header sticky and match the reference hover and menu transitions. On mobile, show a hamburger menu and align the smaller logo mark with the “Eri Macros” wordmark on the left; keep the hamburger on the right and preserve the reference menu transitions and transparent background blur.
- The footer will also follow the exact same design principle as that has been used by delta cafe.
- The hero should follow Delta Cafés’ image-led composition and be exactly `100vh` tall. Use four still images in a continuous breathing sequence: the first image scales up, the next starts at that exact ending scale and scales back down, then the next alternates direction. Crossfade at the handoff while preserving the scale between images to avoid a visible jump. Do not add the reference site's video timeline. Keep the heading and a compact featured product card on the right.
- Build the product marquee from square Unsplash image cards. Keep it moving continuously with the reference-like smooth transitions and pause on hover. Do not show “Drag to explore” or other drag instructions.

For the landing page, develop only the header, hero, product marquee, and footer. Do not add the about/story or sustainability motifs to the landing page unless the scope is explicitly changed.
