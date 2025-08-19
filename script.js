let startBtn = document.getElementById("start");
let stopBtn = document.getElementById("stop");
let resetBtn = document.getElementById("restart");
let display = document.getElementById("display");

let isrunning = false;
let timer = null;
let startTime = 0;
let elapsedTime = 0;

const start = function () {
  if (!isrunning) {
    startTime = Date.now() - elapsedTime;
    timer = setInterval(update, 10);
    isrunning = true;
  }

  startBtn.disabled = true;
  stopBtn.disabled = false;
  resetBtn.disabled = false;
};

const stop = function () {
  if (isrunning == true) {
    clearInterval(timer);
    elapsedTime = Date.now() - startTime;
    isrunning = false;
  }

  startBtn.disabled = false;
  stopBtn.disabled = true;
  resetBtn.disabled = false;
};

const reset = function () {
  clearInterval(timer);
  isrunning = false;
  timer = null;
  startTime = 0;
  elapsedTime = 0;
  isrunning = false;
  display.textContent = "00:00:00:00";
  startBtn.disabled = false;
  stopBtn.disabled = false;
};

const update = function () {
  const crrTime = Date.now();
  elapsedTime = crrTime - startTime;

  let hours = Math.floor(elapsedTime / (1000 * 60 * 60));
  let minutes = Math.floor((elapsedTime / (1000 * 60)) % 60);
  let seconds = Math.floor((elapsedTime / 1000) % 60);
  let mili = Math.floor((elapsedTime % 1000) / 10);

  seconds = String(seconds).padStart(2, 0);
  mili = String(mili).padStart(2, 0);
  minutes = String(minutes).padStart(2, 0);
  hours = String(hours).padStart(2, 0);

  display.textContent = `${hours}:${minutes}:${seconds}:${mili}`;
};

/*



Another simple Approach for StopWatch 😊



// variable Assigning

let hr = 0;
let min = 0;
let sec = 0;
let msec = 0;
let isrunning = false;


//functions

const start = function () {
  isrunning = true;
  stopWatch();
  startBtn.disabled = true;
  stopBtn.disabled = false;
  resetBtn.disabled = false;
};
const stop = function () {
  isrunning = false;
  stopWatch();
   startBtn.disabled = false;
    stopBtn.disabled = true;
    resetBtn.disabled = false;
};

const reset = function () {
   isrunning = false;
    hr = min = sec = msec = 0;
    display.textContent = "00:00:00:00";

   
    startBtn.disabled = false;
    stopBtn.disabled = false;
};

const stopWatch = function () {
  if (isrunning == true) {
    msec++;
    if (msec == 100) {
      sec++;
      msec = 0;
    }
    if (sec == 60) {
      min++;
      sec = 0;
    }
    if (min == 60) {
      hr++;
      min = 0;
    }


    let getsec = String(sec).padStart(2, 0);
    let getmsec = String(msec).padStart(2, 0);
    let gethr = String(hr).padStart(2, 0);
    let getmin = String(min).padStart(2, 0);
    setTimeout("stopWatch()", 10);



    display.textContent = `${gethr}:${getmin}:${getsec}:${getmsec}`;
  }

};



*/
