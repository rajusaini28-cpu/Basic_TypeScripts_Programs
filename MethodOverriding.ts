class College
{
    cse()
    {
        console.log('CSE Branch.......parent class')
    }
    eee()
    {
        console.log('EEE branch ........parent class')
    }
    collegename()
    {
        console.log('ABES Engineering Collect Ghaziabad.....parent class')
    }
}
let col = new College()
col.cse()

class BTech extends College
{
        cse()   //methodoverriding
    {
        console.log('B-Tech CSE Branch.......child class')
    }
    eee()
    {
        console.log('B-Tech EEE branch ........child class')
    }
}
let stu=new BTech()
stu.collegename()
stu.cse()






















