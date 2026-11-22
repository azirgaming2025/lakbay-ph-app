const fs = require('node:fs');
const path = require('node:path');
const { ORIGIN, esc, head, nav, footer, jsonLD, absolute } = require('./destination-seo.cjs');
const { catalogPhoto, coverFigure, addPageCover } = require('./page-covers.cjs');
const articles = [
 ...require('./destination-articles-copy.cjs'),
 ...require('./destination-articles-expansion.cjs'),
 ...require('./destination-articles-visitor-guides.cjs'),
 ...require('./destination-articles-field-guides.cjs'),
 ...require('./destination-articles-landscape-guides.cjs'),
 ...require('./destination-articles-beach-guides.cjs'),
 ...require('./destination-articles-longform.cjs'),
 ...require('./destination-articles-learning-guides.cjs'),
 ...require('./destination-articles-series15.cjs'),
 ...require('./destination-articles-expansion2000.cjs'),
 ...require('./destination-articles-expansion002.cjs'),
 ...require('./destination-articles-expansion003.cjs'),
 ...require('./destination-articles-expansion004.cjs'),...require('./destination-articles-expansion005.cjs'),
];

const hub = '/travel-guides.html';
const routeFor = article => '/articles/' + article.slug + '.html';
const listMarkup = '<section id="destination-articles"><h2>Destination articles</h2><ul>'+articles.map(article=>
 '<li><a href="'+routeFor(article)+'">'+esc(article.title)+'</a><p>'+esc(article.description)+'</p></li>').join('')+'</ul></section>';

function insertArticleLinks(html, article) {
 if (!article && html.includes('id="destination-articles"')) {
  return html.replace(/<section id="destination-articles">[\s\S]*?<\/section>/,()=>listMarkup);
 }
 const marker = article ? '</main>' : '<section><h2>Featured itineraries</h2>';
 const markup = article
  ? '<section id="'+esc(article.relatedSectionID||'related-article')+'"><h2>Read more about this destination</h2><p><a href="'+routeFor(article)+'">'+esc(article.title)+'</a></p></section>'
  : listMarkup;
 if (!html.includes(marker)) throw Error('Missing article link insertion point');
 return html.replace(marker, markup+marker);
}

function renderArticle(article, place, photo, inlinePhotos=[]) {
 const h1 = esc(article.title);
 const url = ORIGIN + routeFor(article);
 const breadcrumb = '<nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Lakbay</a> / <a href="'+hub+'">Travel guides</a> / <span aria-current="page">'+h1+'</span></nav>';
 const sectionID=index=>'article-section-'+index;
 const body = article.sections.map(([heading, paragraphs],index)=>inlinePhotos.filter(p=>p.beforeSection===index).map(p=>coverFigure(p)).join('')+'<section'+(article.longForm?' aria-labelledby="'+sectionID(index)+'"':'')+'><h2'+(article.longForm?' id="'+sectionID(index)+'"':'')+'>'+esc(heading)+'</h2>'+paragraphs.map(copy=>'<p>'+esc(copy)+'</p>').join('')+'</section>').join('');
 const contents=article.longForm?'<nav class="article-contents" aria-label="On this page"><h2>In this guide</h2><ol>'+article.sections.map(([heading],index)=>'<li><a href="#'+sectionID(index)+'">'+esc(heading)+'</a></li>').join('')+'</ol></nav>':'';
 const moreLinks=article.destinationLinks?.length?'<section><h2>'+esc(article.linkHeading||'Explore the places in this comparison')+'</h2><ul>'+article.destinationLinks.map(([label,href])=>'<li><a href="'+esc(href)+'">'+esc(label)+'</a></li>').join('')+'</ul></section>':'';
 const sources = article.sources.map(([label, href])=>'<li><a href="'+esc(href)+'">'+esc(label)+'</a></li>').join('');
 const [relatedHref, relatedLabel] = article.related || ['/travel-guides/'+article.itinerary[0]+'.html',article.itinerary[1]];
 const related = '<section><h2>Plan the rest of your trip</h2><ul><li><a href="/destinations/'+place.id+'/">'+esc(place.name)+' visitor guide</a></li><li><a href="'+esc(relatedHref)+'">'+esc(relatedLabel)+'</a></li></ul></section>';
 const graph = [
  {'@type':'Article', headline:article.title, description:article.description, mainEntityOfPage:url, image:absolute(photo.src), author:{'@type':'Organization',name:'Lakbay',url:ORIGIN+'/'}, inLanguage:'en'},
  {'@type':'BreadcrumbList',itemListElement:[['Lakbay','/'],['Travel guides',hub],[article.title,routeFor(article)]].map(([name,href],i)=>({'@type':'ListItem',position:i+1,name,item:ORIGIN+href}))},
 ];
 if(article.longForm)graph[0].wordCount=require('../scripts/audit-content-depth.cjs').words([article.intro,...article.sections.flatMap(s=>s[1])].join(' '));
 const metadata = head({title:article.title+' | Lakbay',description:article.description,url,image:photo.src})
  .replace('property="og:type" content="website"','property="og:type" content="article"');
 const longFormMetadata=article.longForm?metadata.replace('</head>','<link rel="stylesheet" href="/longform-articles.css?rev=1"></head>'):metadata;
 const html = longFormMetadata+nav+'<main class="travel-guide">'+breadcrumb+'<article'+(article.longForm?' class="longform-article"':'')+'><h1>'+h1+'</h1><p class="guide-summary">'+esc(article.intro)+'</p>'+
  '<p>By <a href="/">Lakbay</a></p>'+contents+body+require('./article-depth.cjs').renderArticleDepth(article)+moreLinks+related+'<section><h2>Sources and visitor information</h2><ul>'+sources+'</ul>'+(article.evidenceNote?'<p class="guide-meta">'+esc(article.evidenceNote)+'</p>':'')+'</section></article></main>'+footer+
  jsonLD({'@context':'https://schema.org','@graph':graph})+'</body></html>';
 const cover = article.cover ? { ...photo, ...article.cover } : photo;
 return addPageCover(html,coverFigure(cover),{after:/<p class="guide-summary">[^<]*<\/p>/});
}

function buildArticles(root, places, photos, imageAudit) {
 fs.mkdirSync(path.join(root,'articles'),{recursive:true});
 for (const article of articles) {
  const place = places.find(place=>place.id===article.id);
  const photo = catalogPhoto(place,photos,imageAudit);
  if (!photo) throw Error('Missing verified article photo for '+article.id);
  const inlinePhotos=(article.inlineImages||[]).map(item=>{const imagePlace=places.find(p=>p.id===item.id),media=catalogPhoto(imagePlace,photos,imageAudit);if(!media)throw Error('Missing verified inline article photograph for '+item.id);return {...media,...item};});
  for(const media of article.media||[]){
   if(!/^images\/articles\/[a-z0-9-]+\.(?:webp|jpg)$/.test(media.src||'')||!fs.existsSync(path.join(root,media.src))||!media.author||!/^https:\/\//.test(media.source||'')||!/^https:\/\/creativecommons.org\//.test(media.licenseURL||'')||!/^CC BY(?:-SA)? /.test(media.license||'')||!media.alt||!media.caption||!Number.isInteger(media.beforeSection)||media.beforeSection<0||media.beforeSection>=article.sections.length||!Number.isInteger(media.width)||!Number.isInteger(media.height))throw Error('Incomplete licensed article media '+article.slug);
   inlinePhotos.push(media);
  }
  fs.writeFileSync(path.join(root,routeFor(article)),renderArticle(article,place,photo,inlinePhotos));
  const destination = path.join(root,'destinations',article.id,'index.html');
  fs.writeFileSync(destination,insertArticleLinks(fs.readFileSync(destination,'utf8'),article));
 }
 const index = path.join(root,hub);
 fs.writeFileSync(index,insertArticleLinks(fs.readFileSync(index,'utf8')));
 return articles.map(article=>ORIGIN+routeFor(article));
}

module.exports = { articles, hub, routeFor, buildArticles, insertArticleLinks, renderArticle };
