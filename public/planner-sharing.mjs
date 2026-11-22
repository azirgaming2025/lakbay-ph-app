import { decodeTrip, encodeTrip, mergeTrip, readTripFragment } from './itinerary-share.mjs';

const shareButton = document.querySelector('#share-itinerary');
const dialog = document.querySelector('#itinerary-sharing');
const title = dialog.querySelector('h2');
const help = dialog.querySelector('p');
const status = dialog.querySelector('[role="status"]');
const linkLabel = dialog.querySelector('label');
const linkInput = dialog.querySelector('input');
const action = dialog.querySelector('[data-trip-action]');

shareButton.addEventListener('click', () => {
 if (!state.plan.length) { toast('Add a destination before sharing your itinerary.'); return; }
 const url = new URL('/shared-trip.html', location.origin);
 url.hash = 'trip=' + encodeTrip(state);
 title.textContent = 'Share your itinerary';
 help.textContent = 'Anyone with the link can view the trip name and stops. Your dates, notes, budget, and account details stay private.';
 status.textContent = '';
 linkInput.value = url.href;
 linkLabel.hidden = false;
 action.textContent = 'Copy link';
 action.onclick = async () => {
  try {
   await navigator.clipboard.writeText(linkInput.value);
   status.textContent = 'Link copied.';
  } catch {
   linkInput.select();
   status.textContent = 'Select and copy the link to share it.';
  }
 };
 dialog.showModal();
});

const importToken = readTripFragment(location.hash, 'copy');
if (importToken !== null) {
 history.replaceState(null, '', location.pathname + location.search);
 try {
  const trip = decodeTrip(importToken);
  title.textContent = 'Copy itinerary stops';
  help.textContent = 'Add the stops from “' + (trip.name || 'Philippine itinerary') + '” to your planner. Stops already in your trip keep their current days.';
  linkLabel.hidden = true;
  action.textContent = 'Add stops to my trip';
  action.onclick = async () => {
   action.disabled = true;
   await accountReady;
   if (!dialog.open) return;
   const { plan, added } = mergeTrip(state.plan, trip.stops, valid);
   if (added) { state.plan = plan; persist(); render(); }
   dialog.close();
   toast(added ? (added === 1 ? '1 stop added to your trip.' : added + ' stops added to your trip.') : 'There are no new destinations to add.');
  };
  dialog.showModal();
 } catch (error) {
  toast(error.message);
 }
}
