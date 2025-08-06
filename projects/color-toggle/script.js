let Mode=document.querySelector("#btn");
let currMode="light";
Mode.addEventListener("click",()=>{
    if (currMode==="light") {
        currMode="dark";
        document.querySelector("body").style.background="black";
        document.querySelector("body").style.color="white";
        document.querySelector("button").style.background="white";
        document.querySelector("button").style.color="black";

    } else {
        currMode="light";
        document.querySelector("body").style.background="white";
        document.querySelector("body").style.color="black";
    }
    console.log(currMode);
    
});