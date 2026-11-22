const fs=require('node:fs');
const file='generate-search-pages.cjs';let code=fs.readFileSync(file,'utf8');
const start=code.indexOf('const directoryTools='),end=code.indexOf('const provinceEntries=',start);
if(start<0||end<0)throw Error('Unexpected directory generator; no changes made');
const replacement=`const directoryMeta=require('./lib/destination-directory-meta.json');
const directoryMain=require('./lib/destination-directory.cjs').renderDirectory({data,imageAudit,esc,photoAttribution:seo.photoAttribution});
const directory=head(directoryMeta.title,directoryMeta.description,origin+'/destinations/',abs(data.photos['el-nido'].src)).replace('</head>','<link rel="stylesheet" href="/destination-directory.css?rev=directory1"></head>')+nav.replace('class="nav" href="/destinations/"','class="nav active" aria-current="page" href="/destinations/"')+directoryMain+footer+ld({'@context':'https://schema.org','@type':'CollectionPage',name:'Philippines destinations',url:origin+'/destinations/',mainEntity:{'@type':'ItemList',numberOfItems:data.places.length,itemListElement:data.places.map((d,i)=>({'@type':'ListItem',position:i+1,url:guideURL(d),name:d.name}))}})+'<script src="/destination-directory.js?rev=directory1" defer></script></body></html>';
fs.writeFileSync(path.join(root,'destinations/index.html'),directory);

`;
fs.writeFileSync(file,code.slice(0,start)+replacement+code.slice(end));
