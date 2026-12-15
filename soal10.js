const prompt = require('prompt-sync')({ sigint: true });

let angka = Number(prompt("Masukkan bilangan bulat positif: "));

if (angka % 4 == 0) {
    console.log("Bilangan merupakan kelipatan 4");
} else {
    console.log("Bilangan bukan kelipatan 4");
}
