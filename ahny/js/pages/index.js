//countdown 
let countdownSect = document.querySelector('.countdown');
let form = document.getElementById('form');

function checkYearChange() {
  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth() + 1;
  const currentDate = new Date().toDateString();

  if (currentYear !== lastYear) {
    if (currentMonth == 1) {
      countdownSect.style.display = 'none';
      form.style.display = 'flex';
    } else {
      countdownSect.style.display = 'flex';
      form.style.display = 'none';
    }
    
    let countdownElem = `
      <div>
        <p>The current date is...</p>
        <h1>${currentDate}</h1>
        <p>surprise unfold when it is...</p>
        <h1>${futureYear}</h1>
        <img src="images/surprise-box.png" alt="surprise-box icon" width="40">
      </div>
    `;
    countdownSect .innerHTML = countdownElem;
    
    lastYear = currentYear;
    futureYear = currentYear + 2;
  }
  requestAnimationFrame(checkYearChange);
}
// starts the loop
requestAnimationFrame(checkYearChange);
checkYearChange();

//form
let name = "";
let formTxt = document.getElementById('name');
let formBtn = document.getElementById('submit');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  
  formBtn.value = "Loading...";
  name = formTxt.value;
  
  setTimeout(() => {
    form.style.display = "none";
    surpriseBox(name);
  }, 2000)
})

//surprise box
let welcome = document.querySelector('.welcome');
let surpriseBtn = document.querySelector('.surprise-btn');
function surpriseBox(name) {
  welcome.style.display = "flex";
  surpriseBtn.addEventListener('click', () => {
    welcomeMessage(name);
  })
}

//welcome message
let greetings = document.querySelector('.greetings');
let audio = document.querySelector('.audio');
function welcomeMessage(name) {
  surpriseBtn.style.display = "none";
  welcome.style.background = "var(--gold) url(/images/confetti.gif)";
  /* welcome.style.backgroundPosition = "center"; */
  let elem = `
    <h1>Welcome to ${currentYear}, ${name}</h1>
    <button class="next-btn" type="button">Next</button>
  `;
  greetings.innerHTML = elem;
  greetings.style.display = "flex";
  
  setTimeout(() => {
    audio.play();
  }, 500)
  
  let nextBtn = document.querySelector('.next-btn');
  nextBtn.style.display = "none";
  setTimeout(() => {
    nextBtn.style.display = "inline-flex";
    nextBtn.addEventListener('click', () => {
      let welHeader = document.querySelector('.wel-header');
      welHeader.innerHTML = `Welcome to ${currentYear}, ${name}`;
      getRandomAhnyMessage(name);
    })
  }, 8000)
}

//get random ahny message
let sects = document.querySelectorAll('.sect');
let card = document.querySelector('.card');
function getRandomAhnyMessage(name) {
  welcome.style.display = "none";
  sects.forEach((sect) => {
    sect.style.display = "flex";
  })
  
  const randomIndex = Math.floor(Math.random() * ahnyArray.length);
  
  let result = ahnyArray[randomIndex].message;
  
  let cardContent = `
    <p>${result}</p>
    <a class="pry-btn" href="https://wa.me/?text=${result} https://ahny.vercel.app" target="_blank">
      Share on 
      <img src="images/whatsapp.png" alt="whatsapp-icon" width="20">
    </a>
  `;
  card.innerHTML = cardContent;
  setTimeout(() => {
    getRandomAhnyMessage();
  }, 8000)
}
