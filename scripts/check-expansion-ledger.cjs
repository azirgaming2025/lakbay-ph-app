const fs=require('node:fs'),assert=require('node:assert/strict');
const tracker=JSON.parse(fs.readFileSync('audits/seo-expansion-2000-20261121/project-status.json'));
const expansion=[...require('../lib/destination-articles-expansion2000.cjs'),...require('../lib/destination-articles-expansion002.cjs'),...require('../lib/destination-articles-expansion003.cjs'),...require('../lib/destination-articles-expansion004.cjs'),...require('../lib/destination-articles-expansion005.cjs')];
const {words}=require('./audit-content-depth.cjs');
assert.equal(tracker.targetNewPages,2000);assert.equal(tracker.proseWordsPerPage,2500);
assert.equal(tracker.preparedArticles,expansion.length);assert.equal(tracker.selectedTopics.length,expansion.length);
assert.equal(tracker.remainingToPublish,2000-tracker.newlyPublished);
assert(tracker.newlyPublished<=tracker.preparedArticles);
assert.equal(tracker.unassignedTopics,2000-expansion.length);
const seen=new Set();for(const a of expansion){assert(!seen.has(a.slug));seen.add(a.slug);assert.equal(words([a.intro,...a.sections.flatMap(s=>s[1])].join(' ')),2500);assert(tracker.selectedTopics.some(t=>t.slug===a.slug));assert(a.sources.length>=2&&a.cover.alt&&a.cover.caption&&a.intent);assert.equal(new Set(a.sources.map(s=>s[1])).size,a.sources.length);for(const [title,url] of a.sources)assert(title&&new URL(url).protocol==='https:');}
assert.equal(tracker.completedProseWords,expansion.length*2500);assert.equal(tracker.remainingProseWords,5000000-expansion.length*2500);
console.log(JSON.stringify({target:2000,written:expansion.length,published:tracker.newlyPublished,remainingToWrite:2000-expansion.length,remainingToPublish:tracker.remainingToPublish,proseWords:tracker.completedProseWords,claim:'Partial progress; no automatic background generation or Google indexing assertion.'},null,2));
