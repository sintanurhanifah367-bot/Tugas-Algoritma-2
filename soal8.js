const prompt = require('prompt-sync')({ sigint: true });

let jam = Number(prompt("Masukkan jam: "));
let menit = Number(prompt("Masukkan menit: "));
let detik = Number(prompt("Masukkan detik: "));

detik = detik + 1;

if (detik == 60) {
    detik = 0;
    menit = menit + 1;
}

if (menit == 60) {
    menit = 0;
    jam = jam + 1;
}

if (jam == 24) {
    jam = 0;
}

console.log(jam + ":" + menit + ":" + detik);
