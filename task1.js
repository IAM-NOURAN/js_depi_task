//1
// let uname;
// do{
// uname = window.prompt("enter your name:");}
// while(uname=="");

// let age,year;
// do{
// year = window.prompt("enter your birth year:");}
// while(year=="");

// age= 2026-Number(year);
// document.write(`Name: ${uname}`);
// document.write("<br>")
// document.write("<br>")
// document.write(`Birth Year: ${year}`);
// document.write("<br>")
// document.write("<br>")
// document.write(`Age: ${age}`);

//2
// for(let i=1;i<=6;i++){
// document.write(`<h${i}>welcom to my page<h${i}>`)
// }

//4
// var studentInfo=[
//     ['ali','ali@gmail.com','01020222','php','ali.jpg']
//     ['mona','mona@gmail.com','0105555','html','mona.jpg']
//     ['ahmed','ahmed@gmail.com','010666','larvel','ahmed.jpg']
// ];
// <table style="border: black solid;">
//     for (let i = 0; i < studentInfo.length; i++) {
//     for (let j = 0; j < i; j++) {
//     <tr>
//         <td>studentInfo[i][j]</td>
//     </tr>
//     }
// }
// </table>

//5
// let tipsArr=["tip1","tip2","tip3","tip4","tip5","tip6","tip7","tip8","tip9","tip10"]
// let max= tipsArr.length-1;
// let min= 0;
// document.write(`your tip is ${tipsArr[Math.floor(Math.random()*(max-min+1)+min)]}`)

//7
// function remo(arr,char){
//     let i= arr.indexOf(char);
//     delete arr[i];
//     return arr;
// }

// let arr=['n','o','u','r']
// console.log(arr);
// remo(arr,'n');
// console.log(arr);

//8
// function howmany(arr,num){
// for (let i = 0; i < arr.length; i++) {
//     x=arr[i];
//     count=arr.filter(x =>x==num).length;
    
// }
// return count;
// }

// let arr=[1,2,3,5,5,5,6,1,2,3,3,3,3];
// console.log(howmany(arr,5));