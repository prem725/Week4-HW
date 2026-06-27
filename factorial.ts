//factorial function in TypeScript

let inputNo= 7
function factorial(n:number):number
{
    let fact : number =1
    if(n>=0) // checking for negative input
    {
        for(let i=1;i<=n;i++)
        {
             fact = fact*i        
        }
    }
    else
        throw new Error(`Input number ${n} is negative number`) //  throws error for negative input
    
    return fact
}
try
{
console.log(`Factorial number of ${inputNo} is  ${factorial(inputNo)}`)
console.log(`Factorial number of ${5} is  ${factorial(5)}`)
console.log(`Factorial number of ${-1} is  ${factorial(-1)}`)
}
catch(error)
{
    console.log((error as Error).message)
}