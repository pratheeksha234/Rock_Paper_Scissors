let playerScore = 0;
let computerScore = 0;
let totalGames = 0;
let playerHistory = [];

const choices = ["rock","paper","scissors"];
const buttons = document.querySelectorAll(".choice");

const playerScoreText = document.getElementById("playerScore");
const computerScoreText = document.getElementById("computerScore");
const winnerText = document.getElementById("winner");
const winPercentageText = document.getElementById("winPercentage");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const playerChoice = button.dataset.choice;
        playGame(playerChoice, button);
    });
});

function playGame(playerChoice, clickedButton) {

    disableButtons();
    winnerText.textContent = "🤖 Computer is thinking...";

    setTimeout(() => {

        const difficulty = document.getElementById("difficulty").value;
        const matchType = parseInt(document.getElementById("matchType").value);

        const computerChoice = getComputerChoice(playerChoice, difficulty);
        playerHistory.push(playerChoice);

        document.getElementById("playerChoice").textContent =
            "You chose: " + playerChoice.toUpperCase();
        document.getElementById("computerChoice").textContent =
            "Computer chose: " + computerChoice.toUpperCase();

        clearGlow();
        let result;

        if (playerChoice === computerChoice) {
            result = "Draw!";
            playSound("draw");
        }
        else if (
            (playerChoice==="rock" && computerChoice==="scissors") ||
            (playerChoice==="paper" && computerChoice==="rock") ||
            (playerChoice==="scissors" && computerChoice==="paper")
        ){
            result = "You Win!";
            playerScore++;
            clickedButton.classList.add("win-glow");
            playSound("win");
        } else {
            result = "Computer Wins!";
            computerScore++;
            clickedButton.classList.add("lose-glow");
            playSound("lose");
        }

        totalGames++;
        updateScores();
        updateStats();

        winnerText.textContent = result;
        enableButtons();

        if(playerScore > matchType/2){
            launchConfetti();
            setTimeout(()=>{ alert("🏆 You won the match!"); resetGame(); },500);
        }

        if(computerScore > matchType/2){
            setTimeout(()=>{ alert("😢 Computer won the match!"); resetGame(); },500);
        }

    },1000);
}

function getComputerChoice(playerChoice,difficulty){
    if(difficulty==="easy"){
        return randomChoice();
    }
    if(difficulty==="medium"){
        return Math.random()<0.5 ? randomChoice() : counterMove(playerChoice);
    }
    if(difficulty==="hard"){
        if(playerHistory.length<3) return randomChoice();
        const mostFrequent = getMostFrequentMove();
        return counterMove(mostFrequent);
    }
}

function randomChoice(){
    return choices[Math.floor(Math.random()*3)];
}

function counterMove(move){
    if(move==="rock") return "paper";
    if(move==="paper") return "scissors";
    if(move==="scissors") return "rock";
}

function getMostFrequentMove(){
    const count={rock:0,paper:0,scissors:0};
    playerHistory.forEach(m=>count[m]++);
    return Object.keys(count).reduce((a,b)=>count[a]>count[b]?a:b);
}

function updateScores(){
    playerScoreText.textContent=playerScore;
    computerScoreText.textContent=computerScore;
}

function updateStats(){
    const winRate = totalGames>0 ? ((playerScore/totalGames)*100).toFixed(1) : 0;
    winPercentageText.textContent="Win Rate: "+winRate+"%";
}

function resetGame(){
    playerScore=0;
    computerScore=0;
    totalGames=0;
    playerHistory=[];
    updateScores();
    updateStats();
    winnerText.textContent="";
}

function disableButtons(){ buttons.forEach(b=>b.disabled=true); }
function enableButtons(){ buttons.forEach(b=>b.disabled=false); }
function clearGlow(){ buttons.forEach(b=>b.classList.remove("win-glow","lose-glow")); }

function playSound(type){
    let sound;
    if(type==="win") sound=new Audio("https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3");
    else if(type==="lose") sound=new Audio("https://assets.mixkit.co/active_storage/sfx/1436/1436-preview.mp3");
    else sound=new Audio("https://assets.mixkit.co/active_storage/sfx/270/270-preview.mp3");
    sound.play();
}

function launchConfetti(){
    const duration=2000;
    const end=Date.now()+duration;

    (function frame(){
        const colors=["#ff0","#0f0","#00f","#f00"];
        const confetti=document.createElement("div");
        confetti.style.position="fixed";
        confetti.style.width="10px";
        confetti.style.height="10px";
        confetti.style.backgroundColor=colors[Math.floor(Math.random()*4)];
        confetti.style.top="0px";
        confetti.style.left=Math.random()*window.innerWidth+"px";
        confetti.style.transition="transform 2s linear, opacity 2s";
        document.body.appendChild(confetti);

        setTimeout(()=>{
            confetti.style.transform="translateY("+window.innerHeight+"px)";
            confetti.style.opacity=0;
        },10);

        setTimeout(()=>confetti.remove(),2000);

        if(Date.now()<end) requestAnimationFrame(frame);
    })();
}