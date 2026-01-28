// class Person
// {
//     name:string;
//     age:number;
//     mobile:number;

//     displayMyInfo()
//     {
//         console.log("Name : ",this.name)
//         console.log("Age : ",this.age)
//         console.log("Number : ",this.mobile)
//     }
// }
// let details=new Person()
// details.name="Raju Saini"
// details.age=35
// details.mobile=1234567890

// details.displayMyInfo()

class Person
{
    name:string;
    age:number;
    mobile:number;

    constructor(name:string, age:number, mobile:number)
    {
        this.name=name;
        this.age=age;
        this.mobile=mobile;
    }
    displayMyInfo()
    {
        console.log("Name : ",this.name)
        console.log("Age : ",this.age)
        console.log("Mobile : ",this.mobile)
    }
}
let details=new Person("Raju", 35, 1234567890)
details.displayMyInfo()

























