// Hosted access is handled by Sites. Travel plans remain device-local.
let authUser=null;
document.addEventListener('click',event=>{
  if(event.target.closest('#account-trigger')){
    $('#account-content').innerHTML='<p class="eyebrow green">YOUR ONLINE LAKBAY</p><h2>Your next adventure.</h2><p>You access this private site with your ChatGPT account.</p><div class="account-notice">Favorites and travel plans are saved in this browser. They do not sync between devices. Export your itinerary to keep a copy.</div><p>Your home computer’s local Lakbay accounts are separate.</p><a class="primary" href="/signout-with-chatgpt?return_to=%2F" target="_top">Sign out of this site</a>';
    $('#account-dialog').showModal();
  }
  if(event.target.closest('#account-close'))$('#account-dialog').close();
});
$('#account-trigger').textContent='My account';
$('#account-trigger').setAttribute('aria-label','My account');
$('#account-storage').textContent='Favorites and travel plans are saved in this browser. Export your itinerary to keep a copy.';
