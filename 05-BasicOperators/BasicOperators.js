// تمرین 1
// let a = 1 , b = 1;
// let c=++a;
// let d = b++;
// alert(a); //2
// alert(b); //2
// alert(c); //2
// alert(d); //1
// // تمرین 2
// let w = 2;
// let x = 1 + (w *= 2);
// alert(w);  //4
// alert(x);  //5
// تمرین 3
// alert(""+1+0); //10
// alert(""-1+0); //-1
// alert(true+false); //1
// alert(6/"3"); //2
// alert("2"*"3");  //6
// alert(4+5+"px"); //9px
// alert("$"+4+5); //$45
// alert("4"-2); //2
// alert("4px"-2); //NAN
// alert("  -9  "+5); //  -9  5
// alert("  -9  "-5); //-14
// alert(null+1); //1
// alert(undefined+1); //NAN
// alert("    "-2); //2
//تمرین4
let f = prompt("عدد اول؟","1" )
let m = prompt("عدد دوم؟","2" )
alert(f+m); //12  خروجی مثال پایین 12 است (برای مقدارهای پیش فرض prompt).
// چرا؟ آن را درست کنید. نتیجه باید 3 باشد.
let r = prompt( "عدد اول؟","1" )
let t = prompt( "عدد دوم؟","2" )
alert(+f + +m);
