function enterSite(){
  const o = document.getElementById('overlay');
  o.style.opacity = "0";
  setTimeout(()=>o.style.display="none",1000);
}

// function openInvite(){
//  document.getElementById('start').classList.add('hidden');
//  document.getElementById('intro').classList.remove('hidden');
// }

// function scrollNext(){
//  window.scrollTo({top:window.innerHeight,behavior:'smooth'});
// }
// OPEN INVITATION → scroll to intro section
function openInvite(){
  document.getElementById('intro').scrollIntoView({
    behavior: 'smooth'
  });
}

// SCROLL BUTTON → scroll to next section automatically
function scrollNext(){
  const current = document.activeElement.closest("section") || document.getElementById('intro');
  const next = current.nextElementSibling;

  if(next){
    next.scrollIntoView({
      behavior: 'smooth'
    });
  }
}



function openMap(){
  window.open("https://maps.app.goo.gl/UHBnZwh9cJfP7FM39","_blank");
}

/* Fade animation */
const faders = document.querySelectorAll('.fade');
window.addEventListener('scroll',()=>{
  faders.forEach(el=>{
    const rect = el.getBoundingClientRect();
    if(rect.top < window.innerHeight - 100){
      el.classList.add('show');
    }
  });
});

/* Step-by-step schedule animation (0.1s delay) */
const steps = document.querySelectorAll('.step');
window.addEventListener('scroll',()=>{
  steps.forEach((step,i)=>{
    const rect = step.getBoundingClientRect();
    if(rect.top < window.innerHeight - 100){
      setTimeout(()=>{
        step.classList.add('show');
      }, i * 100); // 0.1 sec delay
    }
  });
});