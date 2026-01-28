
function Employee(name: string): void;
function Employee(phonenum: number): void;

function Employee(details: string | number) 
{
    if (typeof details === "number") 
        {
        console.log("Employee phone number :", details);
    } else 
        {
        console.log("Employee Name :", details);
    }
}

Employee("Raju");
Employee(1234567890);


















