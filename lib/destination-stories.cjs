const fs = require('node:fs');
const { esc } = require('./destination-seo.cjs');

const stories = new Map();
for (const line of fs.readFileSync(require.resolve('./destination-stories.txt'), 'utf8').trim().split(/\r?\n/)) {
 const [id, heading, ...paragraphs] = line.split('|');
 if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) || stories.has(id) || !heading ||
     paragraphs.length !== 2 || paragraphs.some(copy=>!copy.trim())) {
  throw Error('Invalid destination story: '+id);
 }
 stories.set(id, { heading, paragraphs });
}

function addDestinationStory(html, id) {
 const story = stories.get(id);
 if (!story) return html;
 const mainColumn = '<div class="guide-columns"><article>';
 const summary = /<p class="guide-summary">[^<]*<\/p>/;
 if (!html.includes(mainColumn) || !summary.test(html) || html.includes('id="destination-story"')) {
  throw Error('Cannot insert destination story for '+id);
 }
 const paragraphs = story.paragraphs.map(copy=>'<p>'+esc(copy)+'</p>').join('');
 const section = '<section id="destination-story" aria-labelledby="destination-story-heading"><h2 id="destination-story-heading">'+esc(story.heading)+'</h2>'+paragraphs+'</section>';
 return html.replace(summary,match=>match+'<p><a href="#destination-story">Read the destination story</a></p>')
  .replace(mainColumn,mainColumn+section);
}

module.exports = { stories, addDestinationStory };
