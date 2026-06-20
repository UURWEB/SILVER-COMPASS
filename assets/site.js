
(function(){
  const clock = document.getElementById('clock');
  function updateClock(){
    const now = new Date();
    const historic = new Date(now);
    historic.setFullYear(now.getFullYear()-100);
    const d = new Intl.DateTimeFormat('en-US',{
      timeZone:'America/Chicago',year:'numeric',month:'2-digit',day:'2-digit'
    }).format(historic);
    const t = new Intl.DateTimeFormat('en-US',{
      timeZone:'America/Chicago',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false
    }).format(now);
    if(clock) clock.textContent = d+'  '+t+' CST';
  }
  updateClock(); setInterval(updateClock,1000);
})();
