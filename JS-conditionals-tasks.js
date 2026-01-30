// Free Drinks task 01
// const burger = 300;
// if(burger > 500){
//     console.log('get coke free');
// }
// else{
//     console.log('buy a coke by 30 tk');
// }

// BMI Calculator and Health Category task 02

// const weight = 65;
// const height = 1.75;
// const bmi = (weight / (height * height)).toFixed(2);
// if(bmi < 18.5){
//     console.log('you are underweight')
// }
// else if (bmi <=24.9){
//     console.log('you are normal');
// }
// else if (bmi <= 29.9){
//     console.log('you are overweight.');
// }
// else{
//     console.log('you are obese.')
// }

// Grade Calculator task 03
// const score = -10;
// if (score < 0 || score > 100) {
//   console.log("Invalid score");
// } else if (score >= 90) {
//   console.log("A");
// } else if (score >= 80) {
//   console.log("B");
// } else if (score >= 70) {
//   console.log("C");
// } else if (score >= 60) {
//   console.log("D");
// } else {
//   console.log("F");
// }

// nested-friend task 04

// const myScore = 60;
// const friendScore = 30;
// if (myScore >= 80) {
//   if (friendScore >= 80) {
//     console.log("go for a lunch.");
//   }
//   if (friendScore >= 60) {
//     console.log("good luck next time. ");
//   }
//   if (friendScore >= 40) {
//     console.log("message unseen.");
//   } else {
//     console.log("Block my friend");
//   }
// } else {
//   console.log("go to home and sleep and act sad");
// }

// ternary-number task 05
// const num1 = 50;
// const num2 = 60;
// let result = 0;
// if(num1 > num2){
//     result = num1 * 2;
// }
// else{
//     result+= num1 + num2;
// }
// console.log(result);

// const num1 = 50;
// const num2 = 60;
// let result = 0;
// result = num1 > num2 ? num1 * 2 : num1 + num2;
// console.log(result);

// ternary shorthand
// const num1 = 50;
// const num2 = 60;
// console.log(num1 > num2 ? num1 * 2: num1 + num2);

// Ticket fare Calculator 06
// const ticket = 800;
// const children = false;
// const isStudent = false;
// const seniorCitizen = 40;
// if(children){
//     console.log('Free');
// }
// else if(isStudent){
//     const discount = ticket * 50 / 100;
//     const payAmount = ticket - discount;
//     console.log('Pay only :', payAmount, 'BDT');
// }
// else if(seniorCitizen >= 60){
//     const discount = ticket * 15 / 100;
//     const payAmount = ticket - discount;
//     console.log('Pay only :', payAmount, 'BDT');
// }
// else{
//     console.log('Pay Regular Price :', ticket, 'BDT')
// }

// another if else

// const cashback = 0;
// const buy = 400;
// console.log(buy >= 3000? cashback + 500 : cashback);

// const age = 10;
// console.log(age >= 15 ? "teenager" : "child");


// const isLogin = true;
// console.log(isLogin ? 'Welcome Back': 'Please Login');

// const tankful = true;
// console.log(tankful ? 'Ready For a long drive': 'Fil The tank');

const expensive = true;
console.log(!expensive? null: 'stay home');