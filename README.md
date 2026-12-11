# Deepak Verma: IT portfolio (dverma.vercel.app)

A static site with no build step and **no sub-folders**: every file sits in one folder. Upload all of them straight into the root of the GitHub repo connected to Vercel.

## SEO & quality checklist (already done)
- Title, description, canonical URL, robots, theme colour
- Open Graph and Twitter cards with a 1200×630 share image (/og-image.jpg)
- JSON-LD structured data (Person, WebSite, ProfilePage)
- robots.txt and sitemap.xml
- Web app manifest and icons (favicon, apple-touch-icon, 192/512)
- Custom 404.html
- vercel.json: clean URLs, security headers, asset caching
- Accessibility: skip link, main landmark, labelled navigation, alt text, reduced-motion support
- Mobile: responsive layout, 44px touch targets, lighter 3D on phones, animation pauses in background tabs

## After deploying
1. Google Search Console: add https://dverma.vercel.app, then submit /sitemap.xml
2. Check the share preview at https://www.opengraph.xyz or LinkedIn Post Inspector
3. If you move to a custom domain, replace https://dverma.vercel.app in index.html, robots.txt and sitemap.xml
