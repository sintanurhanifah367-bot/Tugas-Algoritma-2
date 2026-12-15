const prompt = require('prompt-sync')({ sigint: true });


let belanja = Number(prompt("Masukkan total belanja: "));

if (belanja > 100000) {
    diskon = belanja * 0.10
}else {
    diskon = 0
}

let total = belanja - diskon;

console.log(`Diskon: Rp${diskon}`);
console.log(`Total belanja setelah diskon: Rp${total}`);
