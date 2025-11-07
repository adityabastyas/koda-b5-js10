// Mencari 1 built-in method atau function
// membuat proses manual sesuai dengan built-in method atau function yang ditemukan

const bilangan = [1, 5, 7, 20];

const kaliTiga = bilangan.map((x) => x * 3);

console.log(kaliTiga);

//cara manual .map();

let hasilManual = [];
for (let i = 0; i < bilangan.length; i++) {
  let tiga = bilangan[i] * 3;
  hasilManual.push(tiga);
}
console.log(hasilManual);
