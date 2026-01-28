 // what is array ? How to define array
 /* -> Array is non-primitive data type.
 -> To store group of values in single variable.

 Ex. 10, 20, 30, 50,....A, B, C, D, E,...., Manual, Automation, Playwright, Selenium, JavaScript, ....

 */

 let arr:number []=[10, 20, 30, 40, 50]     // values stored index wise, which start from always 0
 console.log(arr[0])
 console.log(arr[4])
 //console.log(arr)   
 console.log("--------------------")

 for(let i=0; i<arr.length; i++)
 {
    console.log(arr[i])
 }

// console.log("This is for-in loop")
// for(const j in arr)
// {
//     //console.log(arr[j])
//     console.log(j)
// }

console.log("========== For Of loop===========")
for(const x of arr)
    {
        console.log(x)
    }



