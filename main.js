const audioContext = new AudioContext();
let result = 60;
let bt = 4;
let runId = 0;
let oscillators = [];
let pauseTime = 30000;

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

};

document.getElementById('play').onclick = () => {
    runId++;
    const currentRun = runId;

    // Останавливаем старые таймеры
    timers.forEach(clearTimeout);
    timers = [];

    // Останавливаем старые звуки
    oscillators.forEach(oscillator => {
        try {
            oscillator.stop();
        } catch (e) {}
    });
    oscillators = [];
 //   pause(10000);
//     for (let j = 0; j < 10; j++) {
//         for (let i = 1; i <= result; i++) {
// //
//             //       const delay = j * result * 990 + i * 990;
//
//             //      timers.push(setTimeout(() => {
//
//             //          if (currentRun !== runId) return;
//
//             if (i == 1 || i == 30 || i == 60) {
//                 playSound(600, .01, 3);
//             } else if (i % bt == 0) {
//                 playSound(200, .01, 3);
//             } else {
//                 playSound(20, .01, 3);
//             }
//
//             // let start = new Date();
//             // let sm = start.getTime();
//             // let fm = sm + 1000;
//             // while (sm <= fm) {
//             //     let start = new Date();
//             //     sm = start.getTime();
//             // }
//             // pause(1000);
//
//         }
//         // let start = new Date();
//         // let sm = start.getTime();
//         // let fm = sm + 300000;
//         // while (sm <= fm) {
//         //     let start = new Date();
//         //     sm = start.getTime();
//         // }
//         // pause(300000);
//
//     }
 //       }, delay));

            // alert('sm');
            // Создаём все таймеры сразу
            for (let j = 0; j < 10; j++) {

                // Обновление номера цикла
                timers.push(setTimeout(() => {
                    if (currentRun !== runId) return;

                    document.getElementById("j").innerText = j;
                    console.log('start cycle', j);
                    },  result + pauseTime * j));   //result *

                for (let i = 1; i <= result; i++) {

                    const delay = j * result * 990 + i * 990;

                    timers.push(setTimeout(() => {

                        if (currentRun !== runId) return;

                        if (i == 1 || i == 30 || i == 60) {
                            playSound(600,.01,3);
                        } else if (i % bt == 0) {
                            playSound(200,.01,3);
                        } else {
                            playSound(20, .01,3);
                        }

                    }, delay));
                }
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
    let start= new Date();
    let sm = start.getTime() ;
    let fm = sm + (t || 10000);
    while (sm <= fm) {
        let start = new Date();
        sm = start.getTime() ;
    }
}