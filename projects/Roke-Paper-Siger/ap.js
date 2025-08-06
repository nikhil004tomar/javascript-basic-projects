let userScore=0;
let compScore=0;
 const choices=document.querySelectorAll(".choise");
 choices.forEach((choise) => {
    console.log(choise);
    
    choise.addEventListerner("click",() => {
        console.log("youare choised");
        
    })
 })