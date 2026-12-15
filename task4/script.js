const questions=[
    {
        question:"who captained India to the 2011 ODI world cup win?",
        options:["Virat kohli","Ms dhoni","Rohit sharma","Sourav Ganguly"],
        answer:1
    },
    {
        question:"how many players play for ane team onn the field ?",
        options:["9","10","11","12"],
        answer:2
    },
    {
        question:"how many balls are there in one over?",
        options:["4","5","6","8"],
        answer:2
    },
    {
        question:"which team won the first cricket world cup in 1975?",
        options:["india","Australia","west indies","England"],
        answer:2
    }

];
let currentIndex =0;
let score=0;
const questionNumberEl=document.getElementById("question-number");
const questionEl=document.getElementById("question");
const errorEl=document.getElementById("error");
const nextBtn=document.getElementById("next-btn");
const quizArea=document.getElementById("quiz-area");
const resultBox=document.getElementById("result");
const scoreEl=document.getElementById("score");
const restartBtn=document.getElementById("restart-btn");

const optionLabels=[
    document.getElementById("opt0"),
    document.getElementById("opt1"),
    document.getElementById("opt2"),
    document.getElementById("opt3")
];
function loadQuestion(){
    const q=questions[currentIndex];
   questionNumberEl.textContent = "Question " + (currentIndex + 1) + " of " + questions.length;
questionEl.textContent=q.question;
for (let i=0;i<4;i++){
    optionLabels[i].textContent=q.options[i];
}
const selected=document.querySelector('input[name="option"]:checked');

if (selected !== null) {
    selected.checked = false;
  }
  errorEl.textContent="";
if(currentIndex === questions.length-1){
    nextBtn.textContent="Finish";
}else{
    nextBtn.textContent="Next";
}
}
nextBtn.addEventListener("click",function(){

 const selected = document.querySelector('input[name="option"]:checked');

  if (selected === null) {
    errorEl.textContent = "Please select an answer!";
    return;
  }

  if (Number(selected.value) === questions[currentIndex].answer) {
    score++;
  }

  currentIndex++;

  if (currentIndex < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
});
function showResult() {
  quizArea.classList.add("hidden");
  resultBox.classList.remove("hidden");
  scoreEl.textContent = "Your score: " + score + " out of " + questions.length;
}

restartBtn.addEventListener("click", function () {
  currentIndex = 0;
  score = 0;
  resultBox.classList.add("hidden");
  quizArea.classList.remove("hidden");
  loadQuestion();
});

loadQuestion();