class Demo_MethodOverloading
{
    sum(s:string):void
    sum(x:number):void


    sum(a:number | string)
    {
        if(typeof a==='number')
        {
            console.log('print x number :', a)
        }
        else if(typeof a==='string')
        {
            console.log('print s string :', a)
        }

    }
}
let obj=new Demo_MethodOverloading()
obj.sum('playwright')
obj.sum(100)

























