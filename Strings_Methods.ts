
let s1:string = "Welcome to TypeScript";
let s2:string = 'Welcome to Playwright';
let s3:string = `Welcome to `;

console.log(s1)
console.log(s2)
console.log(s3)

// 1. length
console.log(s1.length)
console.log(s2.length)
console.log(s3.length)

// 2. charAt()
console.log("In s2 stirng what is the char of index 11 : ",s2.charAt(11))

// 3. concat()  : To add multiple strings
console.log(s1.concat(s2))
console.log(s1.concat(s3))

let s4:string="Automation";
console.log(s3.concat(s4))
console.log(`Selenium ${s3} java`)

// 4. replace() : change any specific char
console.log(s1.replace("W","M"))

// 5. replaceAll()  : To replace group character's
console.log("*******************************************")
console.log(s1.replaceAll("TypeScript","Raju Saini"))

// 6. subString()   : To get the specific group of char
console.log(s2.substring(11))

// 7. toUppercase() : 
console.log(s2.toUpperCase())

// 8. toLowercase()
console.log(s2.toLowerCase())

// 9. spilt()   : To spilt anything in string
console.log("----------------------------------")
console.log(s2.split(' '))  
console.log(s2.split(' ', 2))   
 let s5:string[] = s2.split(' ');  
 console.log(s5[2])   
 
 // 10. trim()  : It is used to remove the starting & ending space. 
 let s:string="    welcome to typescript and playwright             ";
 console.log("Length of the string : ", s.length)
 console.log("Length of the string after applied trim : ", s.trim().length)


























