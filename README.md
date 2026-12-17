# Ajay Singh Bisht | Modern Developer Portfolio

A professional static portfolio for **Ajay Singh Bisht**, .NET Full Stack Developer at Tech Features Pvt. Ltd., Almora, Uttarakhand, India. The content follows the supplied resume and project brief. All six projects are included; MeshVI / FleetVIMS is highlighted as the current project.

## Features

- Responsive premium dark/light UI, sticky navigation, scroll progress and profile initials fallback.
- Config-driven developer information, account links, skills, experience, education, project case studies and services.
- Interactive project and skill filters, native keyboard-accessible case study dialogs and AI workflow selector.
- Original SVG artwork, configurable photo and actual resume PDF with three download buttons (navigation, hero and footer).
- Contact validation, email copy and mailto draft creation (no backend or automatic message sending).
- Static SEO metadata, configurable URLs, accessible controls, reduced motion and custom 404 page.

## Technology

HTML5, CSS3, vanilla JavaScript, SVG, CSS Grid/Flexbox and native browser APIs. No dependencies, external JavaScript libraries, npm, Node, frameworks, module imports, fetch calls or build steps.

## Folder structure

~~~text
ajay-singh-bisht-portfolio/
├── .vscode/
│   ├── settings.json
│   └── extensions.json
├── assets/
│   ├── images/
│   │   ├── profile.jpg
│   │   ├── og-preview.svg
│   │   ├── og-preview.png
│   │   └── projects/
│   │       ├── meshvi.svg
│   │       ├── zeep-live.svg
│   │       ├── clinic-management.svg
│   │       ├── partyvite.svg
│   │       ├── pahadi-dukan.svg
│   │       └── tfms.svg
│   ├── icons/
│   │   └── favicon.svg
│   └── resume/
│       └── Ajay_Singh_Bisht_Resume.pdf
├── css/
│   ├── variables.css
│   ├── style.css
│   ├── components.css
│   ├── animations.css
│   └── responsive.css
├── js/
│   ├── data.js
│   ├── theme.js
│   ├── navigation.js
│   ├── animations.js
│   ├── projects.js
│   ├── contact.js
│   └── main.js
├── tests/
│   ├── test.html
│   ├── test.js
│   └── manual-testing-checklist.md
├── .gitignore
├── 404.html
├── index.html
├── README.md
├── robots.txt
└── sitemap.xml
~~~

## Run locally

1. Extract the ZIP.
2. Open the folder.
3. Double-click index.html in a modern browser. Classic deferred scripts and relative paths allow the site to load directly from disk.
4. Optionally open the folder in VS Code, install the suggested Live Server extension and choose Open with Live Server. Neither the extension nor any installation is required for direct browser use.

## Edit information: js/data.js

All account links and contact details are defined in this one file, not hardcoded in HTML. Update the appropriate properties:

~~~js
"social": {
  "github": "",
  "linkedin": "https://www.linkedin.com/in/ajay-singh-bisht-a69430215/"
}
~~~

Add the actual full GitHub profile URL to github. Save and refresh. The Hero, Contact and Footer links will all appear automatically. Leave it blank to keep them hidden. Links require HTTPS and the expected account domain.

Edit contact.email and contact.phone for visible contact data, email links, copy and form recipient. Edit developer, skills, experience, education, capabilities, services and ai to update displayed content. The experience claim is the resume's own stated 3.5+ years, and the employment dates are retained as supplied.

### Update your profile photograph

assets/images/profile.jpg is Ajay's real 800 × 1000 (4:5) headshot and website.profileIsPhoto is true, so the hero shows the photo. To change it, replace that file with another 4:5 portrait using the same name (or update website.profileImage). If the file is missing or fails to load, the CSS ASB initials are shown automatically.

### Update your resume

The current resume PDF (updated December 2026) is already in assets/resume/Ajay_Singh_Bisht_Resume.pdf. Replace it with the current PDF using the same filename, or update website.resumePath. All three downloads (navigation, hero and footer) bind to that path.

### Modify projects

Edit the projects array in js/data.js. Each object contains id, name, subtitle, category, industry, stack, description, contributions, challenge, technical, current and illustration. Preserve unique IDs and valid category keys: insurance, healthcare, realtime, events, commerce, hrms. One current project receives the featured layout. Add an original SVG illustration inside assets/images/projects if adding a new project, and set its relative path. Add any new category to project filters only if necessary. Do not expose confidential material or fabricate statistics.

### Theme customization

Edit color variables in css/variables.css, page layout in css/style.css, component styles in css/components.css, breakpoints in css/responsive.css and motion in css/animations.css. Theme follows browser preference until a user selects a theme; the choice is stored locally when available.

## Deploy on GitHub Pages

1. Create a GitHub repository.
2. Upload the contents of the extracted portfolio folder to the root (preserve file paths, including hidden files).
3. In repository Settings > Pages, choose deployment from a branch, select main and /(root), then save.
4. Open the assigned GitHub Pages URL and verify all features.
5. Set website.siteUrl in js/data.js to that exact homepage URL, including the repository subpath and trailing slash.
6. Update sitemap.xml and robots.txt. For nested missing routes, set deployedHome in 404.html to the actual homepage URL to make its return link robust.

## Netlify

Create a manual site deployment and drop the extracted folder containing index.html. Alternatively connect a Git repository, leave the build command empty, and use the repository root as the publish directory. Configure the actual assigned URL and verify routes.

## Vercel

Import the Git repository, select the static/Other framework preset, omit the build command, and use the repository root as the output directory. Verify the assigned domain. No backend or Node project is needed.

## SEO before publication

- Configure website.siteUrl and website.socialImage in js/data.js. The canonical URL, Open Graph URL and structured data are enhanced at runtime.
- For social crawlers which don't run JavaScript, update index.html meta tags and canonical link to absolute production URLs as appropriate. The included 1200 × 630 PNG preview (assets/images/og-preview.png) is used for og:image and twitter:image; change those tags to its absolute https:// URL after deployment.
- Replace the reserved example.invalid placeholder in sitemap.xml with the actual homepage URL. Never submit the placeholder sitemap.
- Add the actual sitemap URL in robots.txt.
- Before publishing, confirm the supplied contact info, public descriptions and resume are approved for public use.
- Measure Lighthouse accessibility, performance, best practices and SEO on the final hosted URL; 90+ is a target, not a tested score.

## Testing

Open tests/test.html directly in your browser. It runs dependency-free browser tests using the actual modules, including data, theme, filtering, email validation, mailto encoding, config and profile fallback. Use the file picker to select index.html and validate the required DOM, three resume buttons and optional social bindings. No file is uploaded.

Then complete tests/manual-testing-checklist.md in a real browser and on your hosting platform.

## Known limitations

- Frontend-only form opens the visitor's email app. It does not transmit messages or store form data.
- Browser clipboard access may require user interaction/secure context; an explicit manual-copy fallback is shown if unavailable.
- There is no verified GitHub URL yet.
- Illustrations are conceptual, not confidential UI screenshots.
- The 404 fallback link is relative for working from the project root; configure the real deployedHome for nested missing routes.
- Some social sharing platforms require static absolute image metadata and raster images.
- No public website has been deployed by this package.

## Package verification

Static source checks, JavaScript syntax checks and dependency-free pure helper checks are performed during packaging. The browser-based test interface and manual checklist are included for live verification. No Lighthouse or real browser score is claimed.

Executed package verification: JavaScript syntax for all modules and test script; data integrity for six projects and eight skill groups; theme and category filter logic; configuration normalization, URL rejection, email validation and mailto encoding; required HTML IDs and three download bindings; exact folder structure and local assets; SVG/XML/JSON parsing; current resume byte equality; ZIP integrity. Live browser rendering and interaction checks were not executed in this environment; no browser or Lighthouse result is claimed.
