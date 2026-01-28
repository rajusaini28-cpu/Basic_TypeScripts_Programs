// Non-Primitive : Class, Object, Array, Tupple, interface

let aa:number=10;
aa=200
aa=300
console.log(typeof aa)
console.log("value of aa is: ", aa)

let ss:string="Playwright Automation"
console.log(typeof ss)
console.log("value of ss is : ",ss)

let bb:boolean=true;
let bb1:boolean=false;
console.log(typeof bb)
console.log(typeof bb1)
console.log("value of bb is : ",bb)
console.log("value of bb1 is : ",bb1)

let nn:null=null;
console.log(typeof nn)  // Object

// let nn1:null;
// console.log(typeof nn1)  // undefined : if not assigned any vlaue then output will be undefined

// console.log("------------------------------------")
// let dd:number=undefined;   // not recommended in automation
// console.log(typeof dd)

console.log("------------------------------------")
let gg:any;
gg=100;
gg="apple"
console.log(gg)

console.log("------------------------------------")
//void
function add():void
    {
        let a:number=10;
        let b:number=20;
        let c:number=a+b;

        console.log(c)

    }
    add()











