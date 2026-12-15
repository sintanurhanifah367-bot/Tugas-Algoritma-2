const prompt = require('prompt-sync')({ sigint: true });
console.log("-----------------------------------------");
console.log("SISTEM PENGGAJIAN MINGGUAN PT \"ABC\"");
console.log("-----------------------------------------");

let nama = prompt("Nama karyawan : ");
let golongan = prompt("Masukkan golongan (A/B/C/D) : ");
let jamKerja = Number(prompt("Jumlah jam kerja seminggu : "));

let upahPerJam;
switch (golongan) {
    case 'A': upahPerJam = 4000; break;
    case 'B': upahPerJam = 5000; break;
    case 'C': upahPerJam = 6000; break;
    case 'D': upahPerJam = 7500; break;
    default:
        console.log("Golongan tidak ditemukan!");
}
if (jamKerja == 48) {
    Gaji = jamKerja * upahPerJam
}else if (jamKerja > 48) {
    Gaji = jamKerja * (upahPerJam + 3000)
}else {
    Gaji = "Terjadi kesalahan, Gaji tidak terdeteksi"
}

console.log(`
Gaji Mingguan untuk : ${nama}
Golongan            : ${golongan}, Rp ${upahPerJam}/jam
Jam Kerja           : ${jamKerja} jam 
Gaji Mingguan       : Rp${Gaji}`)