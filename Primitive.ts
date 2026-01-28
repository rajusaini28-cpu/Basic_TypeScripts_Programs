//To store the single value in a single variable. 

//1. Number
let a:number=100;              // let varible - reassign value - block scope (can't re-declare)
console.log(typeof a)
console.log("value of a : ", a)

// 2. String : character or group on characters

let s1:string='A';
let s2:string='B';
let s3:string="Playwright";
let s4:string="12";
let s5:string='78';
let s6:string= `${s3} Automation Testing Tool`
console.log(s6)
console.log("type of s1 : ",typeof s1, "and value of s1 : ", s1)
console.log("type of s2 : ",typeof s2, "and value of s2 : ", s2)
console.log("type of s3 : ",typeof s3, "and value of s3 : ", s3)
console.log("type of s4 : ",typeof s4, "and value of s4 : ", s4)
console.log("type of s5 : ",typeof s5, "and value of s5 : ", s5)

// 3. boolean
let b1:boolean=true;
let b2:boolean=false;

console.log(typeof b1)
console.log(typeof b2)

console.log(b1)
console.log(b2)

// 4. null
//let name=null;      // Object
//console.log(typeof name)

// let name:null=null;     // Object
// console.log(typeof name)

let name;       // undefined
console.log(name)

//5. undefined      // not used in automation
 let a1:undefined;
 console.log(typeof a1)
 console.log(a1)

 // 6. any     // it will fetch latest value.
let myname:any=1;
myname="Playwright Automation"
myname='A';
myname=true;
myname=10.50;
console.log(myname)

// 7. void  : Return type
// function is a block, which is used to the execute block of code.
function add():void
{
    let a:number=10;
    let b:number=20;
    let c=a+b;

    console.log("value a: ", a)
    console.log("value b: ", b)
    console.log("add", c)
}
add()

// 8. union type
let testing:string|number="MANUAL TESTING"
testing=10;
//testing=true;
console.log(testing)

