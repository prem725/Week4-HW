//Fibonacci number using a loop

let inputNum = 7
function fibonacci(n:number):number 
{
    if(n>=0) // checking for negative input
    {
        let a=0,b=1,temp=0
        for(let i=1;i<=n;i++)
        {
            console.log(a)
             temp=a + b 
             a=b 
             b=temp
        }    
    }
    else
        throw new Error(`Input number ${n} is negative number`) //  throws error for negative input
    return n
}
try
{
  console.log(`fibonacci series of ${fibonacci(inputNum)}`)
  console.log(`fibonacci series of ${fibonacci(5)}`)
  console.log(`fibonacci series of ${fibonacci(-1)}`)
}
catch(error)
{
    console.log((error as Error).message)
}