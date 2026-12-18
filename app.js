// 101.Funksiya butun son qabul qilsa, 1dan ushbu butun
// songacha bo’lgan sonlar yig’indisini qaytarsin.
// function yegindi(son) {
//   let count = 0;
//   for (let i = 0; i <= son; i++) {
//     count += i;
//   }
//   return count;
// }
// console.log(yegindi(3));
//
// 102.Funskiya son va object qabul qiladi. Objectni ichida min va
// max degan propertilar mavjud. Agar ushbu son min va maxni
// oralig’ida bo’lsa funksiya true qaytarsin, aks holda false
// function minmax(son, object) {
//   if (son >= object.min && son <= object.max) {
//     return true;
//   } else {
//     return false;
//   }
// }
// console.log(minmax(4, { min: 6, max: 12 }));
//
// 103.Funksiya son qabul qiladi, agar ushbu sonni kvadratga
// ko’tarsak, ushbu natijaning oxirigi qiymati sonning o’ziga teng
// bo’lsa funksiya true qaytarsin, aks holda false.
// function tenglik(son) {
//   return son ** 2 === son ? true : false;
// }
// console.log(tenglik(4));
//
// 104.Funksiya massiv qabul qiladi. Funksiya massivning elementlariga
// o’sha elementning indexini qo’shgan holda yangi
// massiv qaytarsin.
// function namuna(arr) {
//   const natija = [];
//   for (let i = 0; i < arr.length; i++) {
//     natija.push(arr[i] + i);
//   }
//   return natija;
// }
// console.log(namuna([0, 0, 0, 0, 0]));
//
// 105.Funksiya ichimliklar massivini qabul qiladi. Funksiya
// ichida shakari yo’q ichimlilarinigina qaytarishi kerak. Ichida
// shakari bor ichimliklar ro’yxati:
// cola fanta
// function namuna(arr) {
//   const natija = [];
//   let shakar = ["fanta", "cola", "pepsi", "flesh"];
//   for (let i = 0; i < arr.length; i++) {
//     if (!shakar.includes(arr[i])) {
//       natija.push(arr[i]);
//     }
//   }
//   return natija;
// }
// console.log(namuna(["fanta", "cola", "suv", "limonade", "chortoq"]));
//
// 106.Funksiya son qabul qilsa, Funksiya ushbu sonda nechta
// raqam borligini qaytarsin.
// function uzunlik(son) {
//   let sanoq = String(son);
//   let count = 0;
//   for (let i = 0; i < sanoq.length; i++) {
//     count++;
//   }
//   return count;
// }
// console.log(uzunlik(6767));
//
// 107.Funksiya son qabu qilsa, ushbu funksiya sonning raqamlari
// o’rni istalgancha almashtirib eng katta hosil bo’lishi mumkin
// bo’lgan sonni qaytarsin.
//
// 108.Funksiya 2ta sonlar oralig’ini qabul qiladi. Funksiya ushbu
// oraliqdan bironta random son qaytarsin.
// function random(son1, son2) {
//   let min = Math.min(son1, son2);
//   let max = Math.max(son1, son2);
//   return Math.floor(Math.random() * (max - min + 1)) + min;
// }
// console.log(random(5, 9));
//
// 109.Funksiya son qabul qiladi. Ushbu funksiya ushbu son narissistik
// son bo’lsa true qaytarsin, aks holda false. Narissistik son
// degani sonning har bir raqamini sonning uzunligi miqdorida
// darajaga ko’tarib qo’shib chiqilganda o’ziga teng bo’lgan son.
// function nerson(son) {
//   const matn = String(son);
//   const daraja = matn.length;
//   let count = 0;
//   for (let i = 0; i < matn.length; i++) {
//     count += Number(matn[i]) ** daraja;
//   }
//   return count === son;
// }
// console.log(nerson(370));
//
// 110.Funksiya string qabul qiladi.Funksiya ushbu stringda
// nechta katta harf ishtirok etganin qaytarsin.
// function kottaharf(matn){
//   let count = 0;
//   for (let i of matn) {
//     if (i === i.toUpperCase() && i !== i.toLowerCase()) {
//       count++;
//     }
//   }
//   return count;
// }
// console.log(kottaharf("shdbcsjdcjnkjKJNJCXJJNCKJNKJNCXKJNSKJNVJDNVJHDNFJ"));
