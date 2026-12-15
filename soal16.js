const prompt = require('prompt-sync')({ sigint: true });


let karakter = String(prompt("Masukkan karakter digit: "));

if (karakter >= "0" && karakter <= "9") {
    let angka = Number(karakter);
    console.log("Hasil konversi: " + angka);
} else {
    console.log("Hasil konversi: -99");
}
