interface Person1
{
    name:string;
    age:number;
}

let myself:Person1=
{
    name:'Raju Saini', 
    age:34
}

console.log(myself)
// console.log(myself["name"])
// console.log(myself["age"])

console.log(myself.name)
console.log(myself.age)

// Optional Parameter: ?
console.log(' ===== Interface Optional Parameter =====')

interface Employee
{
    emp_id:number,
    emp_name:string;
    emp_depart?:string  //optional parameter
}
let emp1:Employee=
{
    emp_id:12345, 
    emp_name:'Raju Saini'
}
let emp2:Employee=
{
    emp_id:678901, 
    emp_name:'Sonu Saini', 
    emp_depart:'Testing'
}
console.log(emp1)
console.log(emp2)


//Readonly Properties
console.log(' --------------- Readonly Properties ------------------')
interface Book 
{
    title: string;
    readonly price: number;
    display(): void;
}

let b1: Book = 
{
    title: 'Full stack TypeScript with Playwright',
    price: 50000,
    display() 
    {
        console.log(`Book name ${this.title} and price ${this.price}`);
    }
};

console.log(b1.title);
console.log(b1.price);

b1.display();

console.log('*****************************')
b1.title='Full stack java';
// b1.price=25000;
console.log(b1.title)
console.log(b1.price)


//Extending Interfaces
console.log('===== Extending Interface ======')
interface Animal
{
    name:string;
}

interface Dog extends Animal
{
    color:string
}

let d1:Dog=
{
    name:'Dubddy',
    color:'Black'
}
console.log('Dog Name : ',d1.name)
console.log('Dog Color : ',d1.color)
// console.log(d1)

class Cat implements Dog
{
    name:string;
    color:string;
    constructor(name:string, color:string)
    {
        this.name=name;
        this.color=color;
    }

    sound()
    {
        console.log('cat makes sound miyaw ... miyaw .....')
    }
}

let c1=new Cat('cat','white')
console.log(c1)
console.log(c1.name)
console.log(c1.color)
c1.sound()



















