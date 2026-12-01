
//Q1

// let arr=[1,2,3,4,5,6,2,3];
// let num=2;

// for(let i = 0; i<arr.length; i++){
//     if(arr[i]==num){
//         arr.splice(i,1);
//     }
// }
// console.log(arr);

//Q2

// let num = "38283";//38283 is not valid bcz length property is only apply on string and array
// console.log(num.length);//.length()is not valid
//  % karne se last digit milta hai and / karne se last digit remove hota hai

// let num = 38283;
// let count = 0;
// let copy = num;

// while(copy > 0){
//     count++;
//     copy = Math.floor(copy/10);
//     console.log(copy);
//     console.log(count);
// }

// console.log(count)//5
// console.log(copy)//0
// console.log(num);//38283

//Q3

// let numb = 287152;
// sum = 0;
// while(numb > 0){
//     sum += numb%10;
//     numb = Math.floor(numb/10);
//     console.log(sum);
//     console.log(numb);
// }
// console.log(sum);
//or
// let number = 287152;
// let sum = 0;
// let copy = number;

// while(copy > 0) {
//    digit = copy % 10;
//    sum+= digit;
//    copy = Math.floor(copy/10);
// }

// console.log(sum);

// //Q4
// let n = 5;
// let fact = 1;

// for(let i = 1; i<=n; i++){
//     fact *= i;
// }
// console.log(fact);

//Q5
// let arr = [1,2,3,4,5];
// let largest = arr[0];
// for(let i = 1; i<arr.length; i++){
//     if(arr[i] > largest){
//         largest = arr[i];
//     }
// }
// console.log(largest);
//or
// let arr = [2, 5, 10, 4, 2, 7, 1, 9];
// let largest = 0;

// for(let i=0; i<=arr.length; i++) {
//   if(largest < arr[i]) {
//     largest = arr[i];
//   }
// }
// console.log(largest);


//jslevel4practise.js

//Q1
let rand = Math.floor(Math.random()*6)+1;
console.log(rand);

//Q2
let car = {
    name: "BMW",
    model: "X5",
    color: "black"
};

console.log(car.name);

//Q3
let person = {
    name: "Aman",
    age: 22,
    city: "delhi",
};

person.city = "new york";
person.country = "united states";
console.log(person);