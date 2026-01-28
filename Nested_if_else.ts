let marks:number=750;

if(marks>=500 && marks<=600)
{
    console.log("Grade A : ", marks)
}
else if(marks>=400 && marks<500)
{
    console.log("Grage B : ", marks)
}
else if(marks>=300 && marks<400)
{
    console.log("Grade C : ", marks)
}
else if(marks>=200 && marks<300)
{
    console.log("Grade D : ", marks)
}
else if(marks>=1 && marks<200)
{
    console.log("Fail", marks)
}
else
    {
        console.log("Invalid marks")
    }  