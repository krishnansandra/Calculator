function addNum()
{
    
    let num1=Number(document.getElementById("num1").value)
    let num2=Number(document.getElementById("num2").value)
    let result=document.getElementById("result")
    result.innerHTML =  "Result: " + (num1 + num2)
}
function subNum()
{
    let num1=Number(document.getElementById("num1").value)
    let num2=Number(document.getElementById("num2").value)
    let result=document.getElementById("result")
    result.innerHTML =  "Result: " + (num1 - num2)

}
function multiplyNum()
{
    let num1=Number(document.getElementById("num1").value)
    let num2=Number(document.getElementById("num2").value)
    let result=document.getElementById("result")
    result.innerHTML =  "Result: " + (num1 * num2)
    
}
function divideNum()
{
    let num1=Number(document.getElementById("num1").value)
    let num2=Number(document.getElementById("num2").value)
    let result=document.getElementById("result")
    if(num2==0)
    {
        result.innerHTML="Division by zero not possible"
    }
    else
    {
            result.innerHTML =  "Result: " + (num1/num2)
    }
}
function squareNum()
{
    let num1=Number(document.getElementById("num1").value)
    let result=document.getElementById("result")
    result.innerHTML =  "Result: " + (num1 * num1)
    
}
function cubeNum()
{
    let num1=Number(document.getElementById("num1").value)
    let result=document.getElementById("result")
    result.innerHTML =  "Result: " + (num1 * num1 * num1)
    
}

