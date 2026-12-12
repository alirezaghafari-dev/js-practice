// let year = prompt("در چه سال میلادی هستیم؟", "");
// if(year > 2026){
// alert("زیاد گفتی");}
// else if(year<2026)
// {alert("کم گفتی");
// } else {
//   alert("دقیقا!")
// }
// نمرین2
// let sen = prompt ("سن خود را بنویسید");
// let message = (sen<32) ? alert("سلام کوچولو") :
// (sen<100) ? alert("سلام پیرمرد") : alert("سلام نوح زمانه")
// let sen = prompt ("سن خود را بنویسید");
// let message = (sen<32) ? "baby" :
// (sen<100) ? "young" : "old";
// alert(`hello ${message}`);
//تمرین3
// if("0"){
//   alert('سلام');
// }
//تمرین4
// let answer = prompt("What's the “official” name of JavaScript?","")
// if(answer=="ECMAScript"){
//   alert(`Right ${message} buddy`)
// }
// else{
//   alert(`You don’t know? ECMAScript ${message} buddy!`);
// }
// تمرین 5
// let InputNumber = prompt("Type your number","");
// if (InputNumber>0) {
// alert ("1")
// }
// else if(InputNumber<0) {
// alert ("-1")
// }
// else{
//   alert ("0")
// };
// تمرین6
// let result;

// if (a + b < 4) {
//   result = 'Below';
// } else {
//   result = 'Over';
// }
//بازنویسی 6
// a=prompt("enter a")
// b=prompt("enter b")
// let result =(+a + +b<4) ? "Below" : "Over"
// alert(result)

//تمرین 7
// let message;

// if (login == 'کارمند') {
//   message = 'سلام';
// } else if (login == 'مدیر') {
//   message = 'درود';
// } else if (login == '') {
//   message = 'وارد سیستم نشدید';
// } else {
//   message = '';
// }
//بازنویسی 7
// let login = prompt("Enter your role" , "Direcrotr")
// let payam = (login == 'Employee') ? "Hello" :
// (login == 'Direcrotr') ? "Greetings" :
// (login == '') ? "No login" : "";
// alert(payam)
 //تمرین8
//  function checkAge(age) {
//   if (age > 18) {
//     return true;
//   } else {
//     return confirm ('Did parents allow you?');
//   }
//  }
// بازنویسی 8
// function checkAge(age) {

// return (age > 18)  || confirm('Did parents allow you?')

// }
//بازنویسی مجدد8
// function checkAge(age) {

// return (age > 18) ? true : confirm('Did parents allow you?')

// }
//تمرین 9
// تابع min(a,b) را بنویسید که کمترین را از دو عدد a و b خروجی می‌دهد.
// function min(a , b) {
//   if (a <= b) {
// return a
//   } else{
//     return b
//   }
// }
//بازنویسی9
// function min(a , b) {
// return  (a <= b) ? a : b ;
// }
//تمرین10
// تابع pow(x,n) را بنویسید که x به توان n را برمی‌گرداند. یا به عبارتی دیگر، x را n بار در خود ضرب می‌کند و حاصل را برمی‌گرداند.

// function pow( x , n) {
//   return  (n>0) ? x**n : `Power ${n} is not supported, use a positive integer`;
// }
// let x = Number(prompt ("مقدار x را وارد کنید"));
// let n = Number(prompt ("مقدار n را وارد کنید"));
// alert(pow(x,n))
//تمرین 10 با استفاده از حلقه
function pow(x , n) {
  if (n<1) {return (`Power ${n} is not supported, use a positive integer`);}
  else{
    let result = x;
    for (let i = 1; i < n; i++){
      result= result*x
    }
  return result}
}
let x = Number(prompt ("مقدار x را وارد کنید"));
 let n = Number(prompt ("مقدار n را وارد کنید"));
alert(pow(x , n))
