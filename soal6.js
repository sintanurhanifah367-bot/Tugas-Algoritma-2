const prompt = require('prompt-sync')({ sigint: true });
let bil = Number(prompt("Masukkan bilangan 1-4: "))

if (bil === 1) {
    bilangan = "satu"
}else if (bil === 2) {
    bilangan = "dua"
}else if (bil === 3) {
    bilangan = "tiga"
}else if (bil === 4) {
    bilangan = "empat"
}else {
    bilangan = "angka yang dimasukkan salah"
}

console.log(bilangan)