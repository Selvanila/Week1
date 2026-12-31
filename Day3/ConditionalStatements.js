let browsername='chrome'
function launchBrowser(browsername){
if(browsername==='chrome')
{
    console.log("Browser name is",browsername);
}
else
{
    console.log("Launching other browser"); 
}
}
launchBrowser(browsername);

let testType="Smoke"
function runTests(testType){
 switch (testType) {
    case "Smoke":
        console.log("Smoke Test");
        break;
    case "Sanity":
        console.log("Sanity Test");
        break;
    case "Regression":
        console.log("Regression Test");
        break;
    default:
        console.log("Default - Smoke Test");
        break;
 }
}
runTests(testType);