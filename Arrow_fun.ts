// Arrow function ()=>{}

let automationtool= ()=>
{
    console.log("Playwright is a best automation tool...")
}
automationtool()

let sub=(a:number, b:number):number => 
{
    return a-b;
}
console.log(sub(10,20))

console.log("==========================================================================")

let student=(studen:number|string)=>
{
if(typeof studen==="number")
{
    console.log("Student Marks : ", studen)
}
else
    {
        console.log("Student name :", studen)
    }
}
student("Raju")
student(500)



