// Capital Wars hotfix file. The game loads this file every time it starts.
// A hotfix only runs if its version number matches the game's GAME_VERSION exactly,
// so an old hotfix can never affect a newer game. Example:
//
// CWHF({v:130, n:1, note:'what this fixes', run(){
//   // replace or wrap a game function here, e.g.
//   // const _old=someFunction; someFunction=function(){ ...; return _old.apply(this,arguments) };
// }});
//
// v1.32.1: an "Admin" button on the home screen, shown only to the owner's account.
// (It only opens admin.html. What admins can read or change is decided by the Firestore rules.)
CWHF({v:132, n:1, note:'Admin button for the owner account', run(){
  const ADMINS=['Regegae1veWvAkOAbzlOTi4hgko1'];
  function upd(u){
    let b=document.getElementById('wAdmin');
    const on=!!(u&&ADMINS.includes(u.uid));
    if(on&&!b){
      const g=document.querySelector('#welcome .wgrid'); if(!g) return;
      b=document.createElement('button'); b.id='wAdmin';
      b.innerHTML='<i class="ic ic-key" aria-hidden="false">\u{1F511}</i> Admin';
      b.style.gridColumn='1/-1';
      b.onclick=()=>window.open('admin.html','_blank');
      g.appendChild(b);
    }
    if(b) b.style.display=on?'':'none';
  }
  let hooked=false;
  setInterval(()=>{
    try{
      if(!window.firebase||!firebase.apps.length) return;
      if(!hooked){ firebase.auth().onAuthStateChanged(upd); hooked=true; }
      upd(firebase.auth().currentUser);
    }catch(e){}
  },1500);
}});
