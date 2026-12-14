//تمرین1
// کدی بنویسید که با prompt برای login درخواست کند.

// اگر بازدید کننده "Admin" وارد کند، سپس برای رمز عبور prompt کنید، اگر ورودی یک خط خالی یا Esc باشد – “Canceled” را نمایش دهید، اگر رشته(string) دیگری باشد – سپس “I don’t know you” را نشان دهید.

// رمز عبور به شکل زیر بررسی می شود:

// اگر برابر با “TheMaster” باشد، سپس “Welcome!” را نمایش دهید،
// اگر رشته(string) دیگری باشد – “Wrong password” را نمایش دهید،
// اگر یک رشته(string) خالی یا ورودی cancelled باشد، “Canceled” را نمایش دهید

// let userName = prompt("Enter your user name","");
// let password;
// if (userName == "Admin") {
// password = prompt("Enter your password","");
// } else if (!userName){
//   alert("canceled")
// } else{
// alert("I don't know you")
// }
// if (password == "TheMaster" &&userName == "Admin" ) {
//   alert("Welcome!")
// }else if (!password && userName == "Admin"){
// alert("Canceled")
// } else if(userName == "Admin"){
//   alert("Wrong password")
// }
// مدل خواناتر
let userName = prompt("Enter your user name", "");

if (userName === "Admin") {
  let password = prompt("Enter your password", "");

  if (password === "TheMaster") {
    alert("Welcome!");
  } else if (!password) {
    alert("Canceled");
  } else {
    alert("Wrong password");
  }

} else if (!userName) {
  alert("Canceled");
} else {
  alert("I don't know you");
}
