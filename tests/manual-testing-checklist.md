# Manual browser and deployment checklist

No items are marked as passed until tested in a browser.

- [ ] Open index.html directly from the extracted folder (file://), without a server.
- [ ] Confirm the site has no console errors and local CSS, scripts and SVG assets load.
- [ ] Confirm all developer details and six projects match the resume; MeshVI is the current project and is visually featured.
- [ ] Verify 1920, 1440, 1024, 768, 425, 375 and 320 px widths: no horizontal scroll, overlap or clipping.
- [ ] Use keyboard Tab and Shift+Tab; check all links, focus indicators and skip link.
- [ ] Toggle dark/light mode, reload, and verify persistence.
- [ ] Verify scroll progress, active nav link, smooth navigation and back-to-top.
- [ ] Open mobile menu, close via Escape and select an anchor to auto-close.
- [ ] Filter every project category and return to All Projects.
- [ ] Filter every skill category and return to All Skills.
- [ ] Expand each project's key contributions.
- [ ] Open six case studies, check focus trap, Escape/outside click, background scroll lock and focus restoration.
- [ ] Select each AI workflow step and check the associated description.
- [ ] Click all three resume download links (navigation, hero, footer); verify the current PDF.
- [ ] Check LinkedIn and email/phone links.
- [ ] Add a real GitHub URL in js/data.js, reload and inspect hero/contact/footer; remove the URL and verify all three hide.
- [ ] Add a real profile photo and enable profileIsPhoto; use a wrong path temporarily and verify initials fallback. Restore the path.
- [ ] Copy email. Check form required fields, invalid email and maximum lengths.
- [ ] Submit valid test fields to open an email draft; review the encoded details without sending.
- [ ] Turn on OS reduced motion; confirm animated text and transitions are minimized.
- [ ] Open 404.html; verify theme and return link.
- [ ] Open tests/test.html; run the checks and select index.html for source validation.
- [ ] On GitHub Pages, Netlify or Vercel, verify paths, custom 404 and all functions.
- [ ] Configure canonical URL, sitemap and robots.txt using the actual domain; check social metadata.
- [ ] Run Lighthouse and review accessibility contrasts and keyboard behavior. Target 90+, not claimed.
