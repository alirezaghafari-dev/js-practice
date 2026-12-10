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
let login = prompt("Enter your role" , "Direcrotr")
let payam = (login == 'Employee') ? "Hello" :
(login == 'Direcrotr') ? "Greetings" :
(login == '') ? "No login" : "";
alert(payam)
