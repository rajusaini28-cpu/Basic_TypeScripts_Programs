// function greeting(message:string)



function greeting(message:string)
{
    console.log(message)
}

function student(internview:string, callback:(greeting:string)=>void) 
{
    console.log("Interview is Done :", internview)
    callback("Welcome to My team...........")
}

student("pass", greeting);
















