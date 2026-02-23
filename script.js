 
//  №1

//  let num =+prompt("Введите число")

// for (let i = num; i <= num; i++) {
//     if (i  == 1) {
//         console.log(`${i} banana` );
//      } else {
//         console.log(`${i} bananas` );
//     }  
//     }
//  


//  №2

// let num =+prompt("Введите число")
// let sum = 0
// for (let i = 0; i <= num; i++) {
// if(i % 2 == 0){
//     sum += i
// }    
// }

// console.log(`Сумма  чётных чисел равна  ${sum}` );


// №3


let num =+prompt('Введите число')
let deg =+prompt('Введите степень')
let sum = 1

for (let i = 0; i < deg; i++) {
   
     sum *= num  

}
console.log(`Ваш результат = ${sum}`);
