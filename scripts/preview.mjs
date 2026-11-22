import http from 'node:http';
import {staticSiteHandler} from '../lib/static-site-server.mjs';
const port=Number(process.env.PORT||5092);
http.createServer(staticSiteHandler('dist')).listen(port,'127.0.0.1',()=>console.log('Lakbay preview: http://127.0.0.1:'+port));
