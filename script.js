document.addEventListener('DOMContentLoaded', function() {
    const startBtn = document.getElementById('startBtn');
    const stopBtn = document.getElementById('stopBtn');
    const lapBtn = document.getElementById('lapBtn');
    const resetBtn = document.getElementById('resetBtn');  
    const hoursElement = document.getElementById('hours');
    const minutesElement = document.getElementById('minutes');
    const secondsElement = document.getElementById('seconds');
    const hoursCircle = document.getElementById('hours-circle');
    const minutesCircle = document.getElementById('minutes-circle');
    const secondsCircle = document.getElementById('seconds-circle');
    const lapList = document.getElementById('lapList');
    const lapsContainer = document.getElementById('lapsContainer');
    
    let count = 0; 
    let timer = null;
    let isRunning = false;
    let lapCount = 0;
    let lastLapTime = 0; 
    
    function startTimer() {
        timer = setInterval(() => {
            count++;
            updateClock();
        }, 1000);
    }
    
    function updateClock() {
        const hours = Math.floor(count / 3600);
        const minutes = Math.floor((count % 3600) / 60);
        const seconds = count % 60;
        
        hoursElement.textContent = hours.toString().padStart(2, '0');
        minutesElement.textContent = minutes.toString().padStart(2, '0');
        secondsElement.textContent = seconds.toString().padStart(2, '0');
        
        const circle = 2 * Math.PI * 52;
        hoursCircle.style.strokeDasharray = `${(hours/24)*circle} ${circle}`;
        minutesCircle.style.strokeDasharray = `${(minutes/60)*circle} ${circle}`;
        secondsCircle.style.strokeDasharray = `${(seconds/60)*circle} ${circle}`;
    }
    
    function recordLap() {
        if (!isRunning) return;
        
        lapCount++;
        
        const hours = Math.floor(count / 3600);
        const minutes = Math.floor((count % 3600) / 60);
        const seconds = count % 60;
        const ms = Date.now() % 1000; 
        
        const lapTime = 
            hours.toString().padStart(2, '0') + ':' +
            minutes.toString().padStart(2, '0') + ':' +
            seconds.toString().padStart(2, '0') + '.' +
            Math.floor(ms/10).toString().padStart(2, '0');
        
        const lapItem = document.createElement("div");
        lapItem.className = "lap-item";
        lapItem.innerHTML = `
            <span class="lap-number">Lap ${lapCount}</span>
            <span class="lap-time">${lapTime}</span>
        `;
        
        lapList.insertBefore(lapItem, lapList.firstChild);
        lapsContainer.style.display = 'block';
    }
    
    startBtn.onclick = function() {
        if (isRunning) return;
        isRunning = true;
        startTimer();
        startBtn.disabled = true;
        stopBtn.disabled = false;
        lapBtn.disabled = false;
    };
    
    stopBtn.onclick = function() {
        if (!isRunning) return;
        isRunning = false;
        clearInterval(timer);
        startBtn.disabled = false;
        stopBtn.disabled = true;
    };
    
    lapBtn.onclick = recordLap;
    
    resetBtn.onclick = function() {
        isRunning = false;
        clearInterval(timer);
        count = 0;
        lapCount = 0;
        updateClock();
        lapList.innerHTML = '';
        lapsContainer.style.display = 'none';
        startBtn.disabled = false;
        stopBtn.disabled = true;
        lapBtn.disabled = true;
    };
    

    updateClock();
    stopBtn.disabled = true;
    lapBtn.disabled = true;
});