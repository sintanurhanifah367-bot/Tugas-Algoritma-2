const prompt = require('prompt-sync')({ sigint: true });
let nilaiU = Number(prompt("Masukkan Nilai Ujian: "))

if (nilaiU >= 80 && nilaiU <=100) {
    nilai = "A"
}else if (nilaiU >= 70 && nilaiU < 80) {
    nilai = "B"
}else if (nilaiU >= 55 && nilaiU < 70) {
    nilai = "C"
}else if (nilaiU >= 40 && nilaiU < 55) {
    nilai = "D"
}else {
    nilai = "E"
}

console.log(`
Nilai Ujian: ${nilaiU}
Nilai: ${nilai}`)