let age = prompt ('how old are you?');
alert(`You are ${age} years old`);
let isBoss = confirm("آیا شما رئیس هستید؟");
alert(isBoss);
// تمرین
let name = prompt("نام شما چیست؟ " , "");
alert(`نام شما ${name} است و ${age} سال سن دارید`)

// تبدیل تایپ
let str = "123";
alert(typeof str); // string

str = Number(str); // becomes a number 123
let num = String(str);
alert(typeof str); // number
alert(typeof num); // string
 let ali;
 alert(typeof ali); // undefined
ali = Number(ali);
 alert(ali); //NAN

 let hich = null;
 hich = Number(hich);
 alert(hich); // 0

 let testbool=true;
 testbool = Number(testbool);
 alert(testbool); //1
 let testbool2=false;
 testbool2 = Number(testbool2);
 alert(testbool2); //0
