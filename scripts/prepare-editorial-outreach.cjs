const fs = require('node:fs');
const assert = require('node:assert/strict');

const dir = 'audits/phase15';
const read = name => JSON.parse(fs.readFileSync(`${dir}/${name}.json`, 'utf8'));
const index = rows => new Map(rows.map(row => [row.id, row]));
const previous = index(JSON.parse(fs.readFileSync('audits/phase14/outstanding-actions.json', 'utf8')));
const photoContacts = index(read('contacts-b'));
const accessContacts = index(read('access-contacts').records);
const sourceProbes = index(read('contacts-a-source-probes'));
const contactProbes = index(read('contacts-a-contact-probes'));
const verifiedTourismContacts = new Map([
  ['laswitan-lagoon', { rightsholder: 'Surigao del Sur Provincial Tourism Office', verifiedContactSourceURL: 'https://surigaodelsur.gov.ph/contact', contactDetails: 'tourism@surigaodelsur.gov.ph | (086) 214-3947' }],
  ['bega-falls', { rightsholder: 'Agusan del Sur Provincial Tourism Office', verifiedContactSourceURL: 'https://tourism.agusandelsur.gov.ph/', contactDetails: 'tourism@pgas.ph | 0992-500-9677' }],
]);
const routing = {
  'alubihod-beach': 'flickr-gabzki', 'bugang-river': 'pandan',
  'lang-dulay-weaving-center': 'southcotabato', 'lulugayan-falls': 'rjdexplorer',
  'cantabon-cave': 'siquijor', 'divinubo-island': 'easternsamar', 'kopiat-island': 'dusit',
  'governors-rapids': 'rdc2', 'lamanok-point': 'bohol', 'aslom-island': 'mindoro',
  borobangcaso: 'tara', 'calinawan-cave': 'rizal', 'catandayagan-falls': 'tara',
  'halea-nature-park': 'outoftown', 'suguicay-island': 'mindoro', balbalasang: 'commons-user',
  'bitaog-beach': 'dinagat',
};

function photoRequest(destination, evidence, photo) {
  const source = photo?.imageURL || photo?.source || 'a new photograph you can license';
  const place = `${destination.name}, ${destination.municipality}, ${destination.province}`;
  return {
    english: `Hello, I’m preparing a visitor guide for ${place} on Lakbay.online. We need ${evidence} Photo reference: ${source}. If you own the rights, could you send the exact image and confirm in writing that Lakbay may publish it on its public website, including commercial use, resizing, compression and cropping? Please state the photographer, exact location, credit and link requirements, grant date, duration, territory and other restrictions. A link to the exact photo with a valid license also works. If someone else owns the rights, please direct us to them. Thank you.`,
    filipino: `Magandang araw po. Naghahanda kami ng gabay sa ${place} para sa Lakbay.online. Kailangan po namin ng malinaw na larawang talagang kuha sa mismong lugar. Sanggunian ng larawan: ${source}. Kung kayo po ang may karapatang magbigay ng pahintulot, maaari po bang ipadala ang eksaktong larawan at kumpirmahin nang nakasulat na maaari namin itong ilathala sa pampublikong website, kasama ang komersiyal na paggamit, pagbabago ng laki, pag-compress, at pag-crop? Pakisama po ang pangalan ng kumuha, eksaktong lokasyon, nais na pagkilala at link, petsa at tagal ng pahintulot, saklaw na teritoryo, at iba pang kondisyon. Maaari rin pong ibigay ang orihinal na link na may wastong lisensiya. Kung iba po ang may karapatan, maaari ninyo po ba kaming ituro sa kanila? Maraming salamat po.`,
  };
}

const rows = read('inventory-initial').map(destination => {
  const { id, currentImage: photo } = destination;
  const prior = previous.get(id);
  assert(prior, id);
  const access = accessContacts.get(id);
  const contact = access || photoContacts.get(id) || verifiedTourismContacts.get(id);
  const probe = contactProbes.get(routing[id]);
  const checkedRoute = probe?.status === 200 ? probe.responseURL || probe.url : '';
  const evidence = prior.neededNow.join(' ');
  const mode = access ? 'Official access decision' : id === 'tarangban-falls' ? 'Usable licensed replacement' : id === 'balbalasang' ? 'Village depiction evidence or licensed replacement' : 'Photo permission or licensed replacement';
  const request = photoRequest(destination, evidence, photo);
  return {
    Destination: destination.name,
    ID: id,
    Province: destination.province,
    Municipality: destination.municipality,
    'Page URL': destination.url,
    'Primary blocker': mode,
    'Remaining checks': destination.blockers.join(' | '),
    'Requested photo or information': evidence,
    'Current image': destination.localImageURL || '',
    Attribution: photo ? `${photo.author} | ${photo.license}` : '',
    'Rights holder or authority': contact?.authority || contact?.rightsholder || photo?.author || 'Unconfirmed',
    'Contact role': contact?.rightsholderStatus || contact?.rightsHolderStatus || 'Publisher, credited party or routing lead. Confirm ownership of the exact photograph before relying on any permission.',
    'Verified contact source': contact?.verifiedContactSourceURL || checkedRoute,
    'Contact details': contact?.contactDetails || (checkedRoute ? 'Use the linked public contact page or profile.' : 'No direct route verified. Ask the source publisher or local tourism office.'),
    'English request draft': access?.proposedRequestMessageEnglish || request.english,
    'Filipino request draft': access?.proposedRequestMessageFilipino || request.filipino,
    'Permission status': access ? 'Official decision pending' : 'Qualifying photo permission or depiction evidence pending',
    'Evidence URL': photo?.source || sourceProbes.get(id)?.url || '',
    'Access finding': access?.currentDecisionFindings || '',
    'Next action': access ? 'Request a dated decision from the issuing office.' : id === 'balbalasang' ? 'Confirm the photographed location with the creator or obtain a licensed village-specific photograph.' : 'Ask the rights holder for the exact licensed file or a written grant and confirm the depicted location.',
  };
});

assert.equal(rows.length, 40);
assert.equal(new Set(rows.map(row => row.ID)).size, 40);
assert.equal(rows.filter(row => row['Primary blocker'] === 'Official access decision').length, 3);
assert(rows.every(row => row['Requested photo or information'] && row['English request draft'] && row['Filipino request draft']));

function csvCell(value) {
  const text = String(value ?? '');
  const safe = /^[\s]*[=+\-@]/.test(text) ? `'${text}` : text;
  return `"${safe.replaceAll('"', '""')}"`;
}

const header = Object.keys(rows[0]);
const csv = [header, ...rows.map(row => header.map(key => row[key]))]
  .map(row => row.map(csvCell).join(',')).join('\r\n');
fs.writeFileSync(`${dir}/editorial-outreach.csv`, `\uFEFF${csv}\r\n`);
fs.writeFileSync(`${dir}/editorial-outreach.json`, JSON.stringify(rows, null, 2));
console.log(`Prepared ${rows.length} rows with ${rows.filter(row => row['Verified contact source']).length} public contact routes.`);
