let num=7
function checkNumber(num)
{
    if(num>0)
    {
        return "Positive"
    }
    else if (num===0)
    {
        return "Zero";  
    }
    else
    {
        return "Negative";
      
    }
}
console.log("The number",num,"is",checkNumber(num));
 