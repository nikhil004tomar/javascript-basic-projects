function updateClock() {
    const now =new Date();
    let hours=now.getHours();
    let minutes=now.getMinutes();
    let seconds=now.getSeconds();
    hours=padZone(hours);
    minutes=padZone(minutes);
    seconds=padZone(seconds);
   const timeString=`${hours}:${minutes}:${seconds}`;
 document.getElementById("clock").textContent=timeString

}
function padZone(number) {
    return number < 10 ? +number:number;
    
}
setInterval(updateClock,1000);
updateClock();

// button set up for change the background cololr
const Mode=document.querySelector("button");
let currenMode= "light";
Mode.addEventListener("click",()=> {
if (currenMode==="light") {
        currenMode="dark";
        document.querySelector("body").style.background="#ccb988";
        document.querySelector("body").style.color="white";
        document.querySelector("button").style.background="white";
        document.querySelector("button").style.color="black";

    } else {
        currenMode="light";
        document.querySelector("body").style.background="white";
        document.querySelector("body").style.color="black";
    }
    console.log(currenMode);
})