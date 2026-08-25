//PART1
// 1.1
//1. use keyword let because user's age is always updated.
//2. use keyword const because the value of PI never change.
//3. use keyword let because it always change as items are add.
//4. use keyword const because person's country of birth never change.
// 1.2
let a = 25;
let b = "Hello";
let c = true;
let d = 3.14;
let e = null;
let f = undefined;
let g = [1, 2, 3];
console.log(typeof a)
console.log(typeof b)
console.log(typeof c)
console.log(typeof d)
console.log(typeof e)
console.log(typeof f)
console.log(typeof g)
// 1.3
let n  = "Jake";  //change const to let
n ="Jin"

const PI = 3.14159; //change let to const
//PI = 3.14; 

for (let i = 0; i < 3; i++) {
    console.log(PI)
} // change var to let bacause var not recmt
 
let age=10; //age not initialize yet
console.log(age + 5); 
//PART2
// 2.1
console.log(10 % 3);//1
console.log(5 === "5");//false
console.log(5 == "5");//true
console.log(2 ** 3);//8
console.log(null ?? "default");//default
console.log(0 || "fallback");//fallback
console.log(!true && false);//false
// 2.2
let num1 = 7;
let num2 = 6;
console.log("Addition:" , num1+num2);
console.log("Subtraction:" , num1-num2);
console.log("Multiplication:" , num1*num2);
console.log("Division:" , num1/num2);
console.log("Modulus:" , num1%num2);
console.log("num1==num2:",num1==num2);
console.log("num1===num2:",num1===num2);
console.log("num1>=num2:",num1>=num2);
console.log("num1<=num2:",num1<=num2);
console.log("num1!=num2:",num1!=num2);
console.log("num1!==num2:",num1!==num2);
//PART3
// 3.1
let score = 67
if(score>=90) console.log("A")
else if (score>=80) console.log("B")
else if (score>=70) console.log("C")
else if (score>=60) console.log("D")
else console.l0og("F")
// 3.2
let day = 7
switch(day){
    case 1: 
        console.log("Monday")
        break
    case 2:
        console.log("Tuesday")
        break
    case 3:
        console.log("Wednesday")
        break
    case 4:
        console.log("Thursday")
        break
    case 5:
        console.log("Friday")
        break
    case 6:
        console.log("Saturday")
        break
    case 7:
        console.log("Sunday")
        break
    default:
        console.log("Invalid number")
}
// 3.3
let Age = 20
let canVote = Age >= 18 ? true : false
console.log(canVote)
//PART4
// 4.1
for(let i=0;i<20;i++){
    if((i+1)% 2 == 0) console.log(i+1)
}
// 4.2
let cd = 10
while(cd>0){
    console.log(cd)
    cd--
}
console.log("Liftoff!")
// 4.3
const fruits = ["apple", "banana", "mango", "durian"];
for(const f of fruits) console.log(f)
const student = { name: "Louis", age: 16, major: "Computer Science" };
for(const s in student) console.log(s+":",student[s])
//PART5
// 5.1
const secretNumber = 7;
let guess = 10-3; 
if(guess === secretNumber) console.log("Correct!")
else console.log("Try again next time!")
// Bonus
const secretNum = 7
const guessNum = [0,1,2,3,4,5,6,7,8,9]
for(const g of guessNum){
    if(g===secretNum) console.log(g+":", "Correct!")
    else console.log(g+":", "Try again next time!")
}


