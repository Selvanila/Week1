const browserVersion="Chrome"
function getBrowserVersion(browser){
if (browser==="Chrome")
{
    // var browserVersion="edge" // function scope
    //  let browserVersion="edge"   // block scope
       
}
console.log(browserVersion); 

}
getBrowserVersion(browserVersion);
console.log(browserVersion); //Global Variable call