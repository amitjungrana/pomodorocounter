const start = document.getElementById("start");
const stop1 = document.getElementById("stop");
const reset = document.getElementById("reset");
const timer = document.getElementById("timer");


let interval;
let timeLeft = 1500;

function updateTimer(){
    let minutes = Math.floor(timeLeft/60)
    let seconds = timeLeft%60;
    formattedTime = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`
    timer.innerHTML = formattedTime
}

function startTimer(){
        interval = setInterval(()=>{
        timeLeft--;
        updateTimer();
        if (timeLeft ===0){
            clearInterval(interval)
            alert("time's up")
            timeLeft = 1500;
        }
    }, 1000)
}


function stopTimer(){
    console.log("the button has been clicked");
    clearInterval(interval)
}
function resetTimer(){
    console.log("the reset is clicked")
    timeLeft = 1500;
    clearInterval(interval)
    updateTimer()
}
start.addEventListener("click", startTimer);
stop1.addEventListener("click", stopTimer);
reset.addEventListener("click", resetTimer)


