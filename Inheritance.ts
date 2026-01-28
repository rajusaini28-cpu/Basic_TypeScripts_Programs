class Car 
{
    name: string;
    color: string;
    model: number

    constructor(name: string, color: string, model: number) 
    {
        this.name = name;
        this.color = color;
        this.model = model;
    }

    CarDetails() 
    {
        console.log(`Name of car: ${this.name}, Color of car : ${this.color}, Model of car : ${this.model}`)
    }

      start()
    {
        console.log("Car start .........")
    }

    stop()
    {
        console.log("Car stop .........")
    }
}
let Carinfo = new Car('Tata Taigo', 'Red', 2025)
Carinfo.CarDetails()
console.log(Carinfo.color)
Carinfo.start()
Carinfo.stop()
console.log('-------------------------------------------------------------------------------')

class Honda extends Car
{
    year:number;

    constructor(name:string, color:string, model:string, year:number)
    {
       super(name, color, model);
       this.year=year;
    }

     HondaDetails() 
    {
        console.log(`Name of Honda : ${this.name}, Color of Honda : ${this.color}, Model of Honda : ${this.model}, Honda year : ${this.year}`)
    }
    
    start()
    {
        console.log("Honda start .........")
    }

    stop()
    {
        console.log("Honda stop ........")
    }
}

let Hondainfo=new Honda('Honda', 'Blue', 'Honda city', 2026)
Hondainfo.HondaDetails()
console.log(Hondainfo.name)
console.log(Hondainfo.color)
console.log(Hondainfo.model)
console.log(Hondainfo.year)
Hondainfo.start()
Hondainfo.stop()





























