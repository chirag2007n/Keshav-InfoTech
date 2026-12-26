# Keshav InfoTech • Surat

## GitHub Pages par pehli baar
1. ZIP extract karo. Public GitHub repository banao. Extracted folder ke andar ka content upload karo. Repository root par docs/index.html, src aur package.json dikhne chahiye.
2. Settings → Pages → Build and deployment mein Deploy from a branch choose karo. Branch main aur folder /docs select karke Save karo.
3. Deployment complete hone par Pages mein Visit site kholo. Example URL https://USERNAME.github.io/REPO/#/services hai. Direct refresh bhi kaam karega. Custom domain ki zaroorat nahi hai.

## Windows 11 par editing
Use Node.js 22 LTS or newer. Open this folder in VS Code and run these commands in its terminal.

    npm ci
    npm run dev

Browser mein terminal ka local URL kholo. Changes ke baad server ko Ctrl+C se stop karo.

    npm run build
    npm run preview

Build docs ko regenerate karta hai. Source aur updated docs dono commit karo. Sirf source upload karne par hosted page purana rahega. node_modules ko upload mat karo. HTML double-click karne ki jagah preview server use karo.

## Code guide
- src/data.js controls business details, service descriptions and product categories. Check the phone, email, support hours and team size with the business.
- src/Hero.jsx controls the four photos, autoplay timer, swipe threshold, GSAP entrance and ScrollTrigger parallax.
- src/main.jsx contains all sections in reading order, active tab tracking, search, sample reviews and training topics. The header reads scroll position. Tab clicks use hash URLs so existing bookmarks still work.
- src/index.css contains the layout, responsive rules, hover transitions and text animations. Tailwind provides the base reset.
- public contains the original logo and sample photography. Replace photos using the same filenames. Use a portrait photo for tower.jpg.
- Replace all fictional reviews in src/main.jsx with approved feedback before removing the demo label. This is a static site. Enquiry buttons open WhatsApp, phone or email apps.
- Comments explain the authored source. JSON and lockfiles use strict machine-readable syntax. The docs bundles are generated and minified, so always edit src instead.
- package.json defines dev for local editing, build for generating docs and preview for checking the production bundle. package-lock.json pins dependencies for npm ci.

## Demo photo sources
- [earth.jpg](https://images.unsplash.com/photo-1451187580459-43490279c0fa)
- [laptop.jpg](https://images.unsplash.com/photo-1496181133206-80ce9b88a853)
- [learn.jpg](https://images.unsplash.com/photo-1516321318423-f06f85e504b3)
- [team.jpg](https://images.unsplash.com/photo-1521737711867-e3b97375f902)
- [server.jpg](https://images.unsplash.com/photo-1558494949-ef010cbdcc31)
- [tower.jpg](https://images.unsplash.com/photo-1587202372775-e229f172b9d7)
- [cpu.jpg](https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea)
- [drive.jpg](https://images.unsplash.com/photo-1597852074816-d933c7d2b988)

## Single-page navigation
Scroll ka order Home → Services → Buy \& Sell → Training → Reviews → About → Contact hai. Mobile par tab strip ko left ya right swipe kar sakte ho. Ctrl+K se search khulega. Old links like #/services and #/contact jump to the corresponding section. The address follows clicked links, while the highlighted tab follows scrolling. The thin cyan line shows overall progress.

The site uses the original logo and example photos. Reviews are fictional placeholders. Update the reviews array and disclosure in src/main.jsx before business use.
