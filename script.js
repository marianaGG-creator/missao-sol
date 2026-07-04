
const qs=[
["Qual é a tua maior paixão?",["💃 Dançar","😴 Dormir","🎤 Cantar","🍳 Cozinhar"],0],
["As pessoas costumam chamar-me...",["🌙 Lua","😊 Solange","☀️ Sol","👑 Rainha do drama"],2],
["Vivo na vila mais antiga de Portugal... e na melhor freguesia: Calvelo! Quantas freguesias tem o concelho de Ponte de Lima?",["20","30","39","34"],2],
["Completa a frase: 'A felicidade só é real quando é...'",["Completa","Partilhada","Única","Verdadeira"],1],
["Onde sentes que és mais tu?",["💃 Em palco","🏡 Em casa","🌊 Junto ao mar","❤️ Ao lado de quem amo"],0],
["Se tivesses um superpoder, qual escolhias?",["🧠 Ler pensamentos","⏳ Viajar no tempo","✨ Teletransportar-me","☀️ Fazer toda a gente sorrir"],-1],
["Se alguém preparasse uma surpresa durante meses só para te ver feliz...",["🥹 Choravas","🤔 Ficavas curiosa","🤗 Abraçavas quem a preparou","❤️ Todas as anteriores"],-1],
["Há pessoas que entram na nossa vida e deixam uma marca. Que marca gostavas de deixar na vida de quem te rodeia?",["💛 Um sorriso","🤍 Um abraço","✨ Coragem","☀️ Um bocadinho de luz"],-1]
];
let i=0,selected=false;
function startGame(){intro.classList.add('hidden');quiz.classList.remove('hidden');show();}
function show(){
selected=false;nextBtn.classList.add('hidden');
prog.textContent=`Pergunta ${i+1} de ${qs.length}`;
question.textContent=qs[i][0];
answers.innerHTML="";
qs[i][1].forEach((txt,idx)=>{
 let b=document.createElement('button');
 b.textContent=txt;
 b.onclick=()=>{
   if(qs[i][2]!=-1 && idx!==qs[i][2]){alert("Ups! Tenta novamente 😊");return;}
   [...answers.children].forEach(x=>x.disabled=true);
   b.style.background="#9ccc65";
   selected=true;
   nextBtn.classList.remove('hidden');
 };
 answers.appendChild(b);
});
}
function nextQuestion(){
 if(!selected)return;
 i++;
 if(i<qs.length) show();
 else{quiz.classList.add('hidden');final.classList.remove('hidden');}
}
