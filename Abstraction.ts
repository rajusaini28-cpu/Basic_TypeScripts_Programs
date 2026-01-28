abstract class Animal
{
    sleep()
    {
        console.log('Animal is sleeping ...')
    }
    abstract sound():void;
}

class Dog extends Animal
{
    sound(): void 
    {
        console.log('Dog is making sound bow .. bow ...')
    }
}
// let ani=new Animal();   // Is it correct - No : because Animal class have abstract method or incomplete method so in case we need to create an object of child class only.

let d=new Dog()
d.sleep()
d.sound()























