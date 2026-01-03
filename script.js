const question = document.getElementById("question")
const btn1 = document.getElementById('btn1');
const btn2 = document.getElementById('btn2');
const btn3 = document.getElementById('btn3');
const next = document.getElementById("next");
let frageIndex = 0;
const fragen = [
    {
        frage: "Was ist die Haupstadt von Deutschland?",
        antworten: ["Paris","Berlin","Stockholm"],
        korrekt: 1
    },
    {
        frage: "Was ist die Haupstadt von Frankreich?",
        antworten: ["Paris","Berlin","Stockholm"],
        korrekt: 0
    },
    {
        frage: "Was ist die Haupstadt von Schweden?",
        antworten: ["Paris","Berlin","Stockholm"],
        korrekt: 2
    },
    {
        frage: "Was ist die Haupstadt von Italien?",
        antworten: ["Paris","Rom","Stockholm"],
        korrekt: 1
    },
    {
        frage: "Wie groß ist Libanon",
        antworten: ["1345km²","10452km²","9458km²"],
        korrekt: 1
    }
];
const Fragezeigen = () => {
    const aktuelleFrage = fragen[frageIndex];
    question.innerText = aktuelleFrage.frage;
     btn1.innerText = aktuelleFrage.antworten[0];
     btn2.innerText = aktuelleFrage.antworten[1];
     btn3.innerText = aktuelleFrage.antworten[2];
}
const checkFrage = () => {
    const korrecktfrage = fragen[frageIndex];
    btn1.addEventListener("click", () => richtigefrage(0))
    btn2.addEventListener("click", () => richtigefrage(1))
    btn3.addEventListener("click", () => richtigefrage(2))
    
}
const richtigefrage = (index) => {
if(index === fragen[frageIndex].korrekt){
    alert("richtig");
}else{
    alert("falsch!");
}
}
next.addEventListener("click",() =>{
   if(frageIndex <  fragen.length - 1){
      frageIndex++;
      Fragezeigen();
   }else{
    frageIndex = 0;
   }

})
checkFrage();
Fragezeigen();
