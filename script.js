const hourHand=document.getElementById('hourHand');
const minuteHand=document.getElementById('minuteHand')
const secondHand = document.getElementById('secondHand');
const clockFace = document.getElementById('clockFace'); 
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const periodEl = document.getElementById('period');
const greetingEl = document.getElementById('greeting');
const dateEl = document.getElementById('date');
const soundButton = document.getElementById('soundButton');

const tickSound=new Audio('tick.mp3');
tickSound.loop=true;

let soundOn=true;
soundButton.addEventListener('click', ()=>{
    soundOn=!soundOn;
    if(soundOn){
        soundButton.textContent= '🔊 On ';
        tickSound.play();
    }else{
        soundButton.textContent= '🔇 Off';
        tickSound.pause();
    }
})

for (let i = 0; i < 12; i++) {
  const marker = document.createElement("div");
  marker.classList.add("marker");

  
  if (i % 3 === 0) {
    marker.classList.add("main-marker");

   
    switch (i) {
      case 0: 
        marker.style.background = "hsl(200, 100%, 65%)"; 
        marker.style.boxShadow = "0 0 12px #353535ff, 0 0 20px hsl(200, 100%, 65%)";
        break;
      case 3:  
        marker.style.background = "#ff4d94"; 
        marker.style.boxShadow = "0 0 12px #353535ff,  0 0 20px #ff4d94";
        break;
      case 6:  
        marker.style.background = "hsl(200, 100%, 65%)"; 
        marker.style.boxShadow = "0 0 12px #353535ff,  0 0 20px hsl(200, 100%, 65%)";
        break;
      case 9:  
        marker.style.background = "#ff4d94"; 
        marker.style.boxShadow = "0 0 12px #353535ff,  0 0 20px #ff4d94";
        break;
    }
  }

  marker.style.transform = `rotate(${i * 30}deg) translateY(-125px)`;
  clockFace.appendChild(marker);
}
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark');

    if(body.classList.contains('dark')) {
        themeToggle.textContent = '🌞 Light Mode'; 
        
    } else {
        themeToggle.textContent = '🌙 Dark Mode'; 
    }
});

function updateClock(){
    const now =new Date();
    //من اجل تحديث الوقت حسب الجهاز
    const hours=now.getHours()%12;
    const minutes=now.getMinutes();
    const seconds=now.getSeconds();
    //من اجل تحريك العقارب 
    const hoursDeg = (hours + minutes / 60) * 30; //الساعه 30 درجه 
    const minutesDeg = (minutes + seconds / 60) * 6; //الدقيقه 6 درجات 
    const secondsDeg = seconds * 6;//الثانية 6 درجات 

    //من اجل ان تتحرك العقارب كل ثانيه ب الاتجاه الصحيح 
    hourHand.style.transform = `translateX(-50%) rotate(${hoursDeg}deg)`;
    minuteHand.style.transform = `translateX(-50%) rotate(${minutesDeg}deg)`;
    secondHand.style.transform = `translateX(-50%) rotate(${secondsDeg}deg)`;


    if(soundOn && tickSound.paused) tickSound.play();

    let displayHours=now.getHours();
    const AmPm=displayHours>=12 ? 'PM' : 'AM';
    displayHours=displayHours %12 || 12;
    displayHours = displayHours < 10 ? '0' + displayHours : displayHours;
    const displayMinutes=minutes <10 ? '0' + minutes : minutes;
    const displaySeconds= seconds<10 ? '0' + seconds :seconds;

    hoursEl.textContent =displayHours;
    minutesEl.textContent=displayMinutes;
    secondsEl.textContent=displaySeconds;
    periodEl.textContent=AmPm;

    let greetingText;
    if (now.getHours() < 12) greetingText = "☀️ Good Morning";
    else if (now.getHours() < 18) greetingText = " 🌤️Good Afternoon";
    else greetingText = "🌙 Good Evening";
    greetingEl.textContent = greetingText;

    const theDate={
        weekday: 'long',
        month:'long',
        day:'numeric',
        year: 'numeric'
        };
        dateEl.textContent=now.toLocaleDateString('en-US' ,theDate);


}
updateClock(); 
setInterval(updateClock, 1000);



