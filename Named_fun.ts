//Named function

function WelcomeMessage()
{
    console.log("Welcome to typescript")
    console.log("Welcome to playwright classes")
}
WelcomeMessage();       // call the function

// no return type and parameter

function add():void
{
    let a:number=10;
    let b:number=20;

    console.log("Add value : ", (a+b))
}
add()

// with retun type and with parameter
function sum(x:number, y:number):number
{
    let z:number=x*y;
    return z;
}
//console.log(sum(100, 200))
let sumvalue=sum(10, 20)
console.log("print sum value : ",sumvalue)
console.log("-----------------------------------------------------")


//To pass a number of parameters in function : Rest parameter
function restparameters(...num: number[]): number 
{
    let sum:number=0;
    for (let i = 0; i < num.length; i++) 
    {
        sum=sum+num[i];
    }
    return sum;
}
console.log(restparameters(10,20))

// How to create the optional parameters in function : ?
 console.log("==========How to create the optional parameters in function : ? =============")
function emp(ename:string, ephone:number, eemail?:string):void
{
    console.log(ename)
    console.log(ephone)
    if(eemail!==undefined)
    {
        console.log(eemail)
    }
}
emp("Ram", 8178502474, "rajusaini28@gmail.com")
emp("Shyam", 8178502474)


// How to create the function is the default parameters. 
console.log("------- How to create the function is the default parameters ------------- ")
function calculation(price:number, rate:number=0.3)
{
    let discount:number=price*rate;
    console.log("Discount Amount :", discount)
}
calculation(20000,0.5)
calculation(50000)




