// single Array

let a:number[]=[10, 20, 30, 40, 50]


// 1. push()    : To add single or multiple elements in array
a.push(60, 70, 80)


// 2. pop() : To remove the last element from the array
a.pop()


// 3. shift()   : To remove the first element in from the array
a.shift()


// 4. unshift() : To add one or multiple elements in array in the from starting
a.unshift(100, 200, 300)


// 5. concat()  : To combine the values in the array we use.
a=a.concat([80, 90], [600, 700])


// 6. slice : To extract the set of elements => Index wise {0} means jo index pass krege usse phale k element skip kr dega.
let slicemethod=a.slice(3)
console.log("Before slice method : ", a)
console.log("After slice method : ", slicemethod)


// 7. spilce    : It add or remove the elements in array
// console.log(a)
// let removed=a.splice(100, 200)    // index number, delete value, add value
// console.log("After applied splice method : ", removed)


// 8. indexof() : To find specific elements we use.
let index=a.indexOf(700)
console.log("current array element's : ",a)
console.log("index of element is : ",index)


// 9. includes() : It check the element is exists or not
console.log("Inclues method : ",a.includes(700))


// 10. toString : To convert all the integer values into an array.
let str=a.toString()
console.log("Current array element values : ",a)
console.log("Coverted into string values : ",str)


//-------------- Advanced Method in Array ----------------------
console.log("---------- Current elements in the array :----------------------- ", a)
// 11. foreach()    : Executes a function after each element, It take the function
// syntax : array.forEach(function(current_element, index, array))


for(const i in a)
{
    console.log(i, "==>", a[i])  // i means index, if want to print index values also then a[i]
}


console.log("---------- forEach ----------")
a.forEach(function(element, index)
{
    console.log(element, "==>",index)
})




// 12. map  : create the new array with the result of function on element of array
            // : It take the function
// syntax : Array.map(function(current_element, index, array))


 let a1:number[]=[1, 2, 3, 4, 5]
// ex. : To perform the multiplication of array by 2


let sum = a1.map(element => element * 2)
console.log(sum)



// 13. 








































