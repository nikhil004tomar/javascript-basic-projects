let box=document.querySelector(".box");
let btn =document.querySelector("button");
const speakFunc = (input) => {
    let speakInput =new SpeechSynthesisUtterance(input);
     speakInput.volume=1;
     speakInput.lang='en-IN';
    window.speechSynthesis.speak(speakInput);

}

window.onload = () => {
    // speakFunc("hello js")
    greetingFunc();
}

const greetingFunc = () => {
    let date = new Date();
    let hour =date.getHours();
    if (hour>=0 && hour<12){
        speakFunc("good morning sir ");
    } else if (hour>=12 &&hour<16){
        speakFunc("good afternoon sir");
    }
    else {
        speakFunc("good evening sir ");

    }
}

const starVoiceInput = () => {
    if ('webkitSpeechRecognition' in window) {
        let recognation =new webkitSpeechRecognition();
        recognation.lang ='en-US';
        recognation.onresult = (e) => {
            let spokenText= e.results[0][0].transcript;
            handleCommand(spokenText);
            
        }
        recognation.start();
    }else {
        alert("your browser does not support it")
    }
}

btn.onclick = () => {
    starVoiceInput();
}

const handleCommand = (command) => {
    if (command.includes ("hello") || command.includes("hey") || command.includes("hii"))  {
        speakFunc("hello sir");
    } 
     else if (command.includes ("who are you?") || command.includes("developed") || command.includes("who"))  {
        speakFunc("hello sir");
    } 

    else if (command.includes ("open google") || command.includes("google"))  {
        speakFunc("opening... google");
        window.open("https://www.google.com");
    }
    else{
        window.open(`https://www.google.com/search?q=${command}`)
    }
}