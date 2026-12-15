const prompt = require("prompt-sync")({ sigint: true });
console.log("----------------------------------------");
console.log("APLIKASI MENENTUKAN KUADRAN TITIK P(x,y)");  
console.log("----------------------------------------");

let x = Number(prompt("Nilai x : "))
let y = Number(prompt("Nilai y : "))
let kuadran;

if (x > 0 && y > 0){
    kuadran = "I"
}else if (x < 0 && y > 0){
    kuadran = "II"
}else if (x < 0 && y < 0){
    kuadran = "III"
}else if (x > 0 && y < 0){
    kuadran = "IV"
}else {
    kuadran = "titik p tidak tidak terletak di kuadran manapun"
}
console.log(`titik P(${x},${y}) terletak di kuadran ${kuadran}`)