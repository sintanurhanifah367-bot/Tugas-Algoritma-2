const prompt = require("prompt-sync")({ sigint: true });
console.log("---------------------");
console.log("GAJI KARYAWAN HONORER");  
console.log("---------------------");

let jamKerja = Number(prompt("Jam kerja selama 1 Minggu : "))
let gaji;

if (jamKerja <= 48){
    gaji = 2000 * jamKerja
}else gaji = 3000 * jamKerja

console.log(`Gaji selama 1 Minggu adalah : ${gaji}`)