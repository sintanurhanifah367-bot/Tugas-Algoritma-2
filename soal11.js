const prompt = require('prompt-sync')({ sigint: true });


let belanja = Number(prompt("Masukkan total belanja: "));
let persen = Number(prompt("Masukkan diskon (%): "));
let diskon = 0;

if (belanja > 100000) {
    diskon = belanja * persen / 100;
}else {
    diskon = 0
}

let total = belanja - diskon;
console.log(`Total belanja setelah diskon: Rp${total}`);
