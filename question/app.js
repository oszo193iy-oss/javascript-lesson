// 基礎
// Q1
let nickname = 'ごっしー';
let age = '28';
console.log('私のニックネームは'+ nickname + 'です。年齢は' + age + '歳です。');

// Q2
let languages =['JavaScript', 'PHP', 'Ruby', 'Python', 'Go'];
console.log(`私の好きな言語は${languages[0]}です。次は${languages[3]}を勉強してみたいです。`)


// Q3
// let user = {
//   name: 'John',
//   age: 26,
//   bloodType: 'A',
//   favorite: 'card',
// };
// console.log(user.age)


// Q4,5
let playerList = [
  {
    name: 'John',
    age: 26,
    favorites: ['Card Game', 'Basket Ball', 'Programming'],
  },
  {
    name: 'Bob',
    age: 33,
    favorites: ['Tinder', 'The Legend of Zelda'],
  },
  {
    name: 'Michael',
    age: 22,
    favorites: ['Football', 'Smash Bros.'],
  },
]
console.log(playerList[1].favorites[1])

let totalAge = 0;
playerList.forEach(player => {
  totalAge += player.age;
});
let averageAge = totalAge/playerList.length
console.log(averageAge)



// Q6
function sayHello() {
  console.log('Hello');
}
sayHello();

let sayWorld = function() {
  return 'World';
}
console.log(sayWorld());


// Q7
let user = {
  name: 'John',
  age: 26,
  bloodType:'A',
  favorite:'card',
};
user. birthday = '2000-09-27'
user.sayHello = function() {
  return 'Hello！';
}
console.log(user);
console.log(user.sayHello());



// Q8
let calc = {};
calc.add = function(x,y) {
  console.log(x + y);
};


calc.subtract= function(x,y) {
  console.log(x - y);
};


calc.multiply = function (x,y) {
  console.log(x * y);
}


calc.divide = function (x,y) {
  console.log(x / y);
}

calc.add(3,4);
calc.subtract(20,10);
calc.multiply(7,7);
calc.divide(5,1);


// Q9
function remainder(x,y)
{
  let calc = x % y;
  return calc;
}
let x = 5;
let y = 3;

let result = remainder(x, y);
console.log(x + 'を' + y + 'で割った余りは' + result + 'です。');


// Q10
// ある関数の中で定義した変数というのは、その関数の中だけで有効なスコープを持ちます。
// そのため、関数の外側からその変数を参照することはできないため反映されていません。


// 応用
// Q1
let random = (Math.random() * 10);
let trunc = (Math.trunc(random));
console.log(trunc);


// Q2
setTimeout(() => {
  console.log('Hello World!');
}, 3000);


// Q3
 let num = -2;
 if(num > 0) {
  console.log('num is greater than 0');
 }else if(num < 0) {
  console.log('num is less than 0');
 }else if(num === 0) {
  console.log('num is 0');
 }


//  Q4
let numbers = [];
 for(let number = 0; number <= 99; number++) {
  numbers.push(number);
 }
 console.log(numbers);


//  Q5
const mixed = [4, '2', 5, '8', '9', 0, 1];
mixed.forEach((mix)=>{
  if(typeof mix==='string'){
    console.log('not number');
  }else if(mix % 2 === 0){
    console.log('even');
  }else{
    console.log('odd');
  }
});
