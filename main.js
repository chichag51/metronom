const audioContext = new AudioContext();
let result = 60;
let bt = 4;
let runId = 0;
let oscillators = [];
let pauseTime = 300000;

let stop = document.getElementById('stop');
stop.hidden = true;
document.getElementById("result").value = result;
document.getElementById("bt").innerText = bt;
document.getElementById("result").onchange = (event) => {
    result = +event.target.value;
}
let timers = [];

document.getElementById('plus').addEventListener('click', () => {

    result++;
    document.getElementById("result").value = result;

});
document.getElementById('minus').addEventListener('click', () => {

    result--;
    document.getElementById("result").value = result;

});


document.getElementById('bplus').addEventListener('click', () => {

    bt++;
    document.getElementById("bt").innerText = bt;

});
document.getElementById('bminus').addEventListener('click', () => {

    bt--;
    document.getElementById("bt").innerText = bt;

});

document.getElementById('stop').onclick = () => {
    let play = document.getElementById('play');
    let stop = document.getElementById('stop');
    // Прерываем текущий запуск
    play.hidden=false;
    stop.hidden=true;
    runId++;

    // Останавливаем все запланированные таймеры
    timers.forEach(clearTimeout);
    timers = [];

    // Останавливаем все воспроизводимые звуки
    oscillators.forEach(oscillator => {
        try {
            oscillator.stop();
        } catch (e) {}
    });
    oscillators = [];

    console.log('Выполнение остановлено');
};

document.getElementById('play').onclick = async () => {
    runId++;
    const currentRun = runId;
    let play = document.getElementById('play');
    let stop = document.getElementById('stop');
    // Прерываем текущий запуск
    play.hidden=true;
    stop.hidden=false;
    // Останавливаем старые таймеры
    timers.forEach(clearTimeout);
    timers = [];

    // Останавливаем старые звуки
    oscillators.forEach(oscillator => {
        try {
            oscillator.stop();
        } catch (e) {
        }
    });
    oscillators = [];

    for (let j = 0; j < 10; j++) {

        if (currentRun !== runId) return;

        document.getElementById("j").innerText = j;
        console.log('start cycle', j);

        for (let i = 0; i <= result; i++) {
           document.getElementById("i").innerText = result - i;
            if (currentRun !== runId) return;

            if ( i % 30 == 0) {
                playSound(600, .01, 3);
            } else if (i % bt == 0) {
                playSound(200, .01, 3);
            } else {
                playSound(20, .01, 3);
            }
            let innerTimer = await pause(1000);
            timers.push(innerTimer);
        }

        let outerTimer = await pause(pauseTime);

        timers.push(outerTimer);

    }
};

function playSound(fr,dl,gr) {

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.frequency.value = fr || 20;
    oscillator.type = "sine";

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    gain.gain.value = gr || 3;

    // Запоминаем запущенный осциллятор
    oscillators.push(oscillator);

    oscillator.onended = () => {
        oscillators = oscillators.filter(o => o !== oscillator);
    };

    oscillator.start();
    oscillator.stop(audioContext.currentTime + dl || 0.01);
}

function pause(t) {
 return new Promise((resolve) => setTimeout(resolve, t));
}