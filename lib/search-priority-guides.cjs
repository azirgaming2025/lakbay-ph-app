// Five existing guides selected from observed Search Console exposure, not estimated volumes.
const metadata = {
 'kapurpurawan': {title:'Kapurpurawan Rock Formation: Burgos Visitor Guide | Lakbay',description:'Visit Kapurpurawan Rock Formation in Burgos, Ilocos Norte. Plan the walk, check access arrangements and connect your visit with nearby coastal stops.'},
 'tukuran-falls': {title:'Tukuran Falls, Puerto Galera: Access & Travel Tips | Lakbay',description:'Plan a Tukuran Falls visit in Villaflor, Puerto Galera: cascades, the final approach, transport planning and questions to ask before entering the water.'},
 'pasonanca-natural-park': {title:'Pasonanca Natural Park: Forest & Visitor Guide | Lakbay',description:'Explore the forest and watershed context of Pasonanca Natural Park in Zamboanga City. Check authorized visitor routes, access arrangements and related city stops.'},
 'cantabon-cave': {title:'Cantabon Cave, Siquijor: Guided Visit Planning | Lakbay',description:'Plan a guided Cantabon Cave visit in Siquijor municipality. Learn about the formations and check equipment, route conditions, transport and current charges.'},
 'jawili-falls': {title:'Jawili Falls, Tangalan: Basins & Visitor Guide | Lakbay',description:'Discover Jawili Falls in Tangalan, Aklan. Plan around its tiered rock basins, confirm current water access and compare other Aklan mainland destinations.'},
};

const planning = {
 'kapurpurawan': {
  heading:'Planning a Kapurpurawan coastal stop',
  questions:[
   ['What is the approach like?', 'The Department of Tourism describes a short hike from the site to the formation. Before arranging a drop-off, ask about the currently permitted route and whether the walking surface suits your group. A short route description does not establish step-free access.'],
   ['Can I combine it with other Ilocos Norte stops?', 'Use the Burgos–Bangui coast itinerary below to compare the rock formation, lighthouse and wind-farm stops. Decide which places matter most before agreeing a vehicle itinerary; confirm stops and return pickup with your driver.'],
  ],
  links:[['Burgos and Bangui coast itinerary','/travel-guides/burgos-bangui-coast-road-trip.html'],['Cape Bojeador Lighthouse visitor guide','/destinations/cape-bojeador-lighthouse/']],
 },
 'tukuran-falls': {
  heading:'Planning the final approach to Tukuran Falls',
  questions:[
   ['Is the cart ride a guaranteed part of every visit?', 'The Travel Oriental Mindoro listing describes a carabao-drawn cart approach. Confirm availability, suitability and the separate charge, if any, with the local contact before departure. Ask what alternative is offered if that approach is unavailable.'],
   ['Does an admission listing cover the whole outing?', 'Do not assume that admission includes transport, a guide or the final approach. Ask for an itemized quote and return arrangements. Water-entry permission also needs confirmation on the day; a description of pools is not a current safety assessment.'],
  ],
  links:[['Compare Oriental Mindoro waterfall and island day trips','/travel-guides/oriental-mindoro-falls-or-islands.html'],['Browse Oriental Mindoro destinations','/provinces/oriental-mindoro/']],
 },
 'pasonanca-natural-park': {
  heading:'Choose the Pasonanca visit you actually want',
  questions:[
   ['Is this the city recreation park?', 'This guide covers the protected forest and watershed landscape. Pasonanca Park, the city eco-park, is a different listing in the reference literature. Tell your contact the exact visitor area or route you want, rather than relying on the shared Pasonanca name.'],
   ['What should I confirm before travelling?', 'Ask park management which visitor areas are operating, how entry is arranged and whether your intended activity needs a guide or permission. Get an agreed meeting point and return plan. The biodiversity profile describes potential activities; it is not a booking confirmation or a list of routes open today.'],
  ],
  links:[['Compare Fort Pilar and Pasonanca day plans','/travel-guides/zamboanga-city-history-and-nature.html'],['Fort Pilar heritage guide','/destinations/fort-pilar/']],
 },
 'cantabon-cave': {
  heading:'Before booking a Cantabon Cave guide',
  questions:[
   ['How do I choose a suitable cave visit?', 'Ask the local guide to explain the route currently offered, water conditions, equipment, group size and the option to turn back. Discuss mobility, comfort with confined spaces and any health considerations before paying. Named formations describe what the cave is known for, not a route to follow without guidance.'],
   ['What should a quote include?', 'Request the guide charge, admission or permit charges, equipment inclusions and return transport separately. Current prices and departure times have not been verified for this guide. Give anyone who chooses to stay outside a separate meeting and return plan.'],
  ],
  links:[['Compare Cantabon Cave and Salagdoong Beach day options','/travel-guides/siquijor-cantabon-or-salagdoong.html'],['Browse the Siquijor destination guide','/provinces/siquijor/']],
 },
 'jawili-falls': {
  heading:'Plan a Tangalan waterfall visit',
  questions:[
   ['Are all seven basins open to visitors?', 'The recorded tourism inventory describes seven basins; it does not establish access to every tier today. Ask site staff which paths and viewing areas are open. Plan a viewing visit first, and consider water entry only with current local guidance.'],
   ['Is Jawili Beach the same attraction?', 'The regional inventory identifies the falls and nearby Jawili Beach separately. Specify “Jawili Falls, Tangalan, Aklan” for your transfer, and arrange any beach stop separately. Confirm pickup before leaving your driver and allow flexibility if weather changes your plans.'],
  ],
  links:[['Compare Aklan mainland family outings','/travel-guides/aklan-mainland-family-outings.html'],['Bakhawan Ecopark in Kalibo','/destinations/bakhawan-ecopark/']],
 },
};

function addPlanningQuestions(html,id) {
 const guide=planning[id]; if(!guide)return html;
 if(html.includes('id="visit-questions"'))throw Error('Duplicate priority guide section: '+id);
 const {esc}=require('./destination-seo.cjs');
 const section='<section id="visit-questions" aria-labelledby="visit-questions-heading"><h2 id="visit-questions-heading">'+esc(guide.heading)+'</h2><p class="guide-meta">Practical planning advice. Confirm current operating arrangements directly; the dated source notes above identify what has been checked.</p>'+guide.questions.map(([q,a])=>'<h3>'+esc(q)+'</h3><p>'+esc(a)+'</p>').join('')+'<h3>Connect this visit with your trip</h3><ul>'+guide.links.map(([label,url])=>'<li><a href="'+esc(url)+'">'+esc(label)+'</a></li>').join('')+'</ul></section>';
 const anchor='<section aria-labelledby="location-heading">';
 if(!html.includes(anchor))throw Error('Missing map section: '+id);
 return html.replace(anchor,section+anchor);
}
module.exports={metadata,planning,addPlanningQuestions};
