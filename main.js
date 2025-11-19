///          part 1         ///
//1-
// let x = "123"
// console.log(x);
// let y =Number(x)
// console.log(y);
// const sum = y + 7
// console.log(sum);

//2-
// let x = false;
// if (x== 0 ||false) {
//     console.log("invalid");
// }else{
//     console.log("valid");

// }

//3-
// for (let i = 0; i < 10; i++) {

//    if ((i % 2) == 1) {
//     console.log({i});
//  }
// }

//3-
// for (let i = 0; i < 10; i++) {
//    if ((i % 2) != 1) {
//     continue;

//    }
//    console.log({i});

// }

//4-
// let numbers =[1,2,3,5,8,9,4,32,75,,66,49]
// const result = numbers.filter((ele,index,arr)=> {
//      console.log(ele, index, arr);

//     return ele % 2 ==0
// })
// console.log(result);

//5-
// const data = [1,2,3]
// const data2 =[...data]
// data2.push(...[4,5,6])
// console.log(data, data2);

//6-
// let num = Number("5")
// switch (num) {
//     case num = 1:
//         console.log("Sunday");

//         break;
//          case num =2 :
//         console.log("Monday");

//         break;
//          case num = 3:
//         console.log("Tuesday");

//         break;
//          case num = 4:
//         console.log("Wednesday");

//         break;
//          case num = 5:
//         console.log("Thursday");

//         break;
//          case num = 6:
//         console.log("Friday");

//         break;
//          case num = 7:
//         console.log("Saturday");

//         break;

//     default:
//         console.log("NaN");

//         break;
// }

//7-
// const data = ["mai", "nada", "nesma" , "salma","5"]
// const  result = data.map((ele, index, arr)=>{

//     return ;
// })
// console.log(result.length);

//8-
//  function sum (num) {
//     if (num %3 ==0 && num % 5==0  ) {
//         console.log( "Divisible By Both");
//     }else{
//         console.log("Not Divisible");
//     }
// }
// let result= sum(122)
// console.log(result);

//9-

// const sum = (num)=>{

//   return  num*num

// }
// console.log(sum(5));

//10-
// const person = {
//     name: "Nada",
//     age: 24,
//     gender: "Female"
// }
// const dataOfPerson = `My Name is ${person.name} and I am ${person.age} years old and My Gender is ${person.gender} `
// console.log(dataOfPerson);

//11-

//مش عارفه اعملها

//12-
// function grade() {
//    return new Promise((resolve, reject) => {
//      setTimeout(() => {
//         resolve("Sucsses")
//     }, 3000);

//    })
// }
// grade().then(
//     (result)=>{
//         console.log(result);

//     }
// );

//13-
// const numbers=[22,66,85,25,49,521,86,5,7]

// const maxNumber = Math.max(...numbers)

// console.log(maxNumber);

//14-
// let data = {name:"Nada" , age: 24}

// const { name , age}      = data
// console.log(Object.keys(data));
// console.log(name , age);

//15-
// let quote = "The quick brown fox"

// console.log(quote.split(" ")
// );  






///            part 2            ///

//1-for each
/*  طريقة كتابتها ف arrow fun       
    بتحتاج ele ,index , array        
   بتشتغل بشكل لحظى ف نفس الثانيه  
   مينفعش اعمل معاها async , await , break
   تستخدم ف حاله رفع بيانات مش معتمده ع بعضها
   مينفعش اعدل فيها 


   for of 
   بتاخد ele , index
   بتاخد وقت عشان تشتغل 
   ينفع استخدم فيها async , await , break
    تستخدم ف حالة لو محتاج اعدل على نتيجه او الغى تشغيل الكود بعد امر واحد
    */

//2-
/*
    hoisting 
    معناه بنرفع ال declration لاول ال scope

    temporal dead zone 
    هى المنطقه العازله بين ال declration و initialization
    
    ex: 
    let x => hoisting
    console.log(x);


       => temporal dead zone

    let x = 5;
     console.log(x);
    
    */
//3- == بتقارن value  - value
// === بتقارن datatybe ,value  - datatybe ,value

//4-try catch
/*
   بنحط الكود فscope try
   عشان لو حصل اى error 
   catch بتمسكه

و مهمه بالنسبه ل async operations
عشان الكود اثناء تنفيذه لو ظهر اى error
بتعمل بلوك اول م يظهر ال error
ف بيبقي فيه وقت متاح لتعديله
   */

//5-
/*
conversion 
هو تعديل datatype to another datatype

ex:
let x = true
x = Number(x)
console.log(x);

coercion
بيعدل عند الجمع بين string , number 
الاتنين string

و عند الطرح بين string , number 
الاتنين number

ex:
let x = "ahmed" + 55

let y = 5 - "5"
console.log( x , y);
 
 */
