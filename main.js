//  1-masala
// foydalanuvchi matn kiritadi, uzunligini topish
// let text1 = prompt("Matn kiriting:");
// console.log(text1.length);
// 2-masala
// ismni katta harflarga o'tkazish
// let name1 = prompt("Ismingizni kiriting:");
// console.log(name1.toUpperCase());
// 3-masala
// katta-kichik harflarda qaytarish
// let name2 = prompt("Ismingizni kiriting:");
// console.log(name2.toUpperCase());
// console.log(name2.toLowerCase());
// 4-masala
// birinchi harfi katta, qolganlari kichik
// let name3 = prompt("Ismingizni kiriting:");
// let result = name3[0].toUpperCase() + name3.slice(1).toLowerCase();
// console.log(result);
// 5-masala
// matn ichida harf bor yoki yo'qligini tekshirish
// let text2 = prompt("Matn kiriting:");
// let letter = prompt("Harf kiriting:");
// console.log(text2.includes(letter));
// 6-masala
// matnda nechta unli harf borligini topish
// let text3 = prompt("Matn kiriting:");
// let vowels = "aeiouAEIOU";
// let count = 0;
// for (let i = 0; i < text3.length; i++) {
//   if (vowels.includes(text3[i])) {
//     count++;
//   }
// }
// console.log(count);
// 7-masala
// probellarsiz nechta element borligini aniqlash
// let text4 = prompt("Matn kiriting:");
// let count2 = 0;
// for (let i = 0; i < text4.length; i++) {
//   if (text4[i] !== " ") {
//     count2++;
//   }
// }
// console.log(count2);
// 8-masala
// harfni indexini topish
// let text5 = prompt("Matn kiriting:");
// let letter2 = prompt("Harf kiriting:");
// console.log(text5.indexOf(letter2));
// 9-masala
// indexOf ishlatmasdan index topish
// let text6 = prompt("Matn kiriting:");
// let letter3 = prompt("Harf kiriting:");
// let index = -1;
// for (let i = 0; i < text6.length; i++) {
//   if (text6[i] === letter3) {
//     index = i;
//     break;
//   }
// }
// console.log(index);
// 10-masala
// string ichidan raqamlarni ajratib olish
// let mix = prompt("Matn va raqam aralash kiriting:");
// let numbers = "";
// for (let i = 0; i < mix.length; i++) {
//   if (mix[i] >= "0" && mix[i] <= "9") {
//     numbers += mix[i];
//   }
// }
// console.log(numbers);
