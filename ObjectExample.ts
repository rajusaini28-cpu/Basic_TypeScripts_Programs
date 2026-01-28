// //1. By using "Object" data type

// let student:Object=
// {
//     stu_name:"Raju",
//     stu_id:123456,
//     stu_email:"rajusaini28@gmail.com" 
// }

// console.log(student)
// console.log(student.stu_name)
// console.log(student.stu_id)
// console.log(student.stu_email)


// //2. Inline Type Object :
// console.log("*********** Inline Type Object *********************")

// // let student2 : {stu_name:string, stu_id:number, stu_email:string}={stu_name:"Raju", stu_id:123456, stu_email:"xyz@gmail.com"}
// // let x:number=5
// let student2 : 
// {
//     stu_name:string, 
//     stu_id:number, 
//     stu_email:string
// }=
// {
//     stu_name:"Raju", 
//     stu_id:123456, 
//     stu_email:"xyz@gmail.com"
// }
// // Approach 1 :  to print the values
// console.log(student2)
// console.log(student2.stu_name)
// console.log(student2.stu_id)
// console.log(student2.stu_email)

// // Approach 2 : to print the values
// console.log(student2["stu_name"])
// console.log(student2["stu_id"])
// console.log(student2["stu_email"])

// // If you want to print all values in a single line.
// console.log(student2["stu_name"], student2["stu_id"], student2["stu_email"])


// // 3. Using type aliases 
// type Product=
// {
//     pname:string, 
//     price:number, 
//     getDetails:()=>string
// }

// let book:Product=
// {
//     pname:"TypeScriptBook", 
//     price:10000,
//     getDetails() 
//     {
//         return `${this.pname} and prince ${this.price}`;
//     },
// }
// console.log(book)
// console.log(book.pname)
// console.log(book.price)
// console.log(book.getDetails)

















