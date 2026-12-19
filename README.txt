JUST DUST IT — WEBSITE FILES

HOW TO PUT IT ONLINE (free, Netlify):
1. Unzip this file.
2. Go to app.netlify.com/drop, sign up free, and drag the unzipped "just-dust-it-website" folder onto the page.
3. In Netlify: Domain management > Add a domain > enter your domain.
4. In GoDaddy: Domain > Manage DNS. Add/change only the A record (@) and CNAME (www) that Netlify shows you. Leave the MX (email) records alone.

IF YOU HAVE GODADDY WEB HOSTING (cPanel) INSTEAD:
cPanel > File Manager > public_html > Upload the zip > right-click > Extract. Move the files so index.html sits directly in public_html.

FORMS:
Until you connect a form service, the quote, walkthrough, newsletter and careers forms open the visitor's email app addressed to hello@justdustit.com.
To get submissions straight to your inbox: create a free form at formspree.io, copy its URL (looks like https://formspree.io/f/xxxxxxx), and paste it between the quotes on this line in assets/site.js:
    var JDI_FORM_ENDPOINT = '';

DOMAIN:
sitemap.xml and robots.txt assume https://www.justdustit.com. If your domain is different, find-and-replace it in those two files.

PAGES:
English pages are in the main folder (index.html is the home page). Spanish pages are in the "es" folder.
