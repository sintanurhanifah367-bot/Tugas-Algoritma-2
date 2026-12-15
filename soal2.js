const prompt = require('prompt-sync')({ sigint: true });

console.log("-----------------");
console.log("CEK TAHUN KABISAT");
console.log("-----------------");

let tahun = Number(prompt("Masukkan tahun : "));

if ((tahun % 4 === 0 && tahun % 100 !== 0) || (tahun % 400 === 0)) {
    console.log(`Tahun ${tahun} merupakan Tahun Kabisat`);
} else {
    console.log(`Tahun ${tahun} Bukan Tahun Kabisat`);
}
