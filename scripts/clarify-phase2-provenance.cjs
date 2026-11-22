const fs=require('node:fs');let text=fs.readFileSync('lib/destination-seo.cjs','utf8');
text=text.replace("addressRegion:d.province,", "addressRegion:hasVerifiedEditorial(d)&&d.adminRegion?d.adminRegion:d.province,");
text=text.replace("'<h2>Discover '+esc(d.name)","'<h2>Discover '+esc(d.name)");
text=text.replace('<div class="guide-columns"><article><section><h2>Discover ', '<div class="guide-columns"><article><section>\'+(hasVerifiedEditorial(d)?\'<p class="guide-meta">The original introduction and guidance below are retained editorial notes. Source-checked planning information follows in a separate section.</p>\':\'\')+\'<h2>Discover ');
fs.writeFileSync('lib/destination-seo.cjs',text);
console.log('Clarified original editorial notes and sourced administrative-region schema.');
