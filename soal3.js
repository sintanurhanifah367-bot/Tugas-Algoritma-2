const prompt = require("prompt-sync")({ sigint: true });
console.log("--------------");
console.log("BILANGAN BULAT");  
console.log("--------------");

let angka = Number(prompt("Masukkan Bilangan : "))
let bilangan;
if (angka > 0){
    bilangan = "Positif"
}else if (angka < 0){
    bilangan = "Negatif"
}else {
    bilangan = "Bilangan tersebut adalah Nol"}

console.log(`Bilangan tersebut adalah bilangan ${bilangan}`)