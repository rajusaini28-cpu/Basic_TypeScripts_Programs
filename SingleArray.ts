// single Array

let arr1:number[]=[10, 20, 30, 40, 50]     // Literal array

// Generic Array another approach to define the Array
let arr2:Array<String>=["Manual", "Automation", "Playwright", "Selenium", "Cypress"]

// Mixed values in array- Literal Array
let arr3:(number | String)[]=[10, 20, 30, "Automation", "Playwright", "TypeScript"]

// Mixed values in Array - Generic Array
let arr4:Array<any>=[10, 20, 30, 350, "Automation", "Playwright", "TypeScript"]

console.log(arr1)
console.log(arr2)
console.log(arr3)
console.log(arr4)

console.log("==================================================================")
console.log(arr1[2])
console.log(arr4[5])
console.log("============================= for loop ====================================")
for(let i=0; i<arr1.length; i++)
{
    console.log(arr1[i])
}

console.log("============================= for-In loop ====================================")
for(const i in arr1)
{
    console.log(arr1[i])
}
console.log("============================= for-of loop ====================================")
for(const i of arr1)
{
    console.log(i)
}



























