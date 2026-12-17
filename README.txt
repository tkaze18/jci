James Cubitt Interiors website

index.html            The website (all pages)
assets/css/style.css  Styles
assets/js/app.js      Interactions, page routing and animations
assets/js/media.js    List of image and video files
assets/img/           Photos, logos and award images
assets/video/         Showreel and IFF film

To publish: upload the whole folder (keeping its structure) to the web root of
jamescubittinteriors.com via cPanel File Manager, FTP or your developer.
To preview: double-click index.html (videos and fonts work best when served from a website).

SECURITY
  .htaccess (Apache/cPanel) or _headers (Netlify/Cloudflare) adds HTTPS, security headers and a content
  security policy. Upload it with the site; files starting with a dot may be hidden on your computer.
  The staff portal setup files (SQL, server functions, guide) are NOT in this folder on purpose. They are
  in jci-staff-portal.zip, for your developer only. Never upload them to the website.

SEARCH ENGINES
  Every project, article, role and main section also has its own search-friendly page (for example
  /projects/aeb/), listed in sitemap.xml. After going live, add the site to Google Search Console and
  submit https://www.jamescubittinteriors.com/sitemap.xml. Re-export the site after content changes so these
  pages and the sitemap stay up to date.

HIDING THE SERVER SOFTWARE AND VERSION
  The included .htaccess (Apache / LiteSpeed / cPanel), web.config (Windows / IIS) and _headers (Netlify /
  Cloudflare Pages) remove the X-Powered-By header and stop error pages showing the server version.
  The "Server" header itself can only be changed in the main server settings, so ask your host, or add:

  Apache (httpd.conf or apache2.conf, needs server access):
      ServerTokens Prod
      ServerSignature Off
    (ServerTokens Prod shortens "Server: Apache/2.4.58 (Ubuntu)" to "Server: Apache".)

  Nginx (nginx.conf, inside http { }):
      server_tokens off;
      fastcgi_hide_header X-Powered-By;
      proxy_hide_header X-Powered-By;
    To remove the Server header completely, install the headers-more module and add:  more_clear_headers Server;

  LiteSpeed / OpenLiteSpeed (WebAdmin console > Server Configuration > General):
      Server Signature: Hide Full Header   (or "Hide Version")

  PHP (php.ini, if the host uses PHP anywhere):
      expose_php = Off

  Cloudflare in front of the site: Cloudflare replaces the Server header with "cloudflare", which reveals nothing
  about your server. To remove other headers, use Rules > Transform Rules > Modify Response Header.

  Check the result after uploading: open a terminal and run
      curl -sI https://www.jamescubittinteriors.com
  or test the address at https://securityheaders.com. X-Powered-By should be gone and Server should show no version.


CLEAN PAGE ADDRESSES
--------------------
Pages now have normal addresses, e.g. jamescubittinteriors.com/about/ and
jamescubittinteriors.com/projects/afreximbank/ (no "#"). Old links with "#/" still
work and are switched to the clean address automatically.

This needs the rewrite rule that is already in .htaccess (Apache / cPanel / LiteSpeed),
web.config (Windows IIS) or _redirects (Netlify / Cloudflare Pages). On cPanel, just
make sure .htaccess is uploaded (turn on "Show Hidden Files" in File Manager).
