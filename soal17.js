const prompt = require('prompt-sync')({ sigint: true });


let belanja = Number(prompt("Masukkan total belanja: "));

let hasil = Math.floor(belanja / 25) * 25;

console.log("Harga setelah pembulatan: Rp" + hasil);
