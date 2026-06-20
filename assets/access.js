
const ACCESS_KEY='lantern_access';
function normalize(v){return (v||'').trim().toUpperCase().replace(/\s+/g,'-')}
function unlockLantern(){
  const value=document.getElementById('accessPhrase').value;
  const msg=document.getElementById('accessMsg');
  if(normalize(value)==='SILVER-COMPASS'){
    sessionStorage.setItem(ACCESS_KEY,'true');
    localStorage.setItem(ACCESS_KEY,'true');
    msg.textContent='TOKEN ACCEPTED. RELAY FIVE DIRECTORY OPEN.';
    msg.className='success';
    setTimeout(()=>location.href='files.html',700);
  }else{
    msg.textContent='TOKEN REJECTED. INCIDENT LOGGED TO DEAD RELAY.';
    msg.className='error';
  }
}
function requireAccess(){
  if(!(sessionStorage.getItem(ACCESS_KEY)==='true'||localStorage.getItem(ACCESS_KEY)==='true')){
    location.href='index.html';
  }
}
