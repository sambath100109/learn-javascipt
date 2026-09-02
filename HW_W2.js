//Part1
//1.1
//declaration function
function greeting(Name){
    console.log("Hello, " + Name +"!");
}
greeting("Sambath")
//expression function
const greet = function (Name){
    console.log("Hello, " + Name +"!");
}
greet("Sambath")
//1.2
//one-line
const square = n => n*n
console.log(square(9))
//curly-brace
const sq = n =>{
    return n*n;
}
console.log(sq(9));
//1.3
const number=[1,2,3,4,5]
const double = n => n*2
function processArray(number,callback){
    number.forEach((num)=>{
        console.log(callback(num))
    });
}
processArray(number,double)

//Part2
//2.1
const fruit = ["apple", "banana", "grape", "orange"];
fruit.push("mango")
fruit.unshift("durian")
fruit.pop()
fruit.shift()
console.log(fruit)
//2.2
const numbers=[1,2,3,4,5]
numbers.forEach((num)=>{
    console.log(num*2)
});
//2.3
const num = [1,2,3,4,5]
const squares = num.map((n)=>n**2)
console.log(squares)
//2.4
const nums = [1,2,3,4,5]
const afterFilter = nums.filter((n)=> n%2 === 0)
console.log(afterFilter)

//Part3
//3.1
const user={
    name: "Sambath",
    age: 17,
    email: "rothanksambath.chin@cadt.student.edu.kh"
}
user.country = "Cambodia"
user.age = 20
delete user.email
console.log(user)
//3.2
user['favorite color'] = "blue"
console.log(user)
//Dot notation cannot be used because the property name contains a space. Square brackets allow you to use property names with spaces.
//3.3
console.log('email' in user)
for(let n in user){
    console.log(n+':', user[n])
}
//Bonus
const student=[
    {name: "Sothik", grade: 67},
    {name: "Sambath", grade: 88},
    {name: "Toch", grade: 99},
    {name: "Kenh", grade: 60},
    {name: "Bunlong", grade: 90},
    {name: "Reach", grade: 59}
]

const names = student.map((s)=>s.name)
console.log(names)

const bestStudent = student.filter((g)=> g.grade>=80 )
console.log(bestStudent)