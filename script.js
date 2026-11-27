const words = [
  {en:"courage",bn:"সাহস",meaning:"The ability to do something difficult or frightening."},
  {en:"learn",bn:"শেখা",meaning:"To gain knowledge or a skill through study or experience."},
  {en:"dream",bn:"স্বপ্ন",meaning:"A hope or ambition you want to achieve."},
  {en:"success",bn:"সাফল্য",meaning:"The achievement of a goal."},
  {en:"kindness",bn:"দয়া",meaning:"The quality of being friendly, generous and considerate."},
  {en:"knowledge",bn:"জ্ঞান",meaning:"Information and understanding gained through learning."},
  {en:"beautiful",bn:"সুন্দর",meaning:"Pleasing to look at."},
  {en:"friend",bn:"বন্ধু",meaning:"A person you know and like."},
  {en:"努力",bn:"প্রচেষ্টা",meaning:"An effort made to do something."},
  {en:"honest",bn:"সৎ",meaning:"Truthful and fair."}
];
let lang="en";
const $=id=>document.getElementById(id);
function tr(en,bn){return lang==="bn"?bn:en}
function showWord(w){$("meaning").textContent=`${w.en} — ${w.bn}. ${w.meaning}`}
$("lookup").addEventListener("click",()=>{const q=$("word").value.trim().toLowerCase();const w=words.find(x=>x.en===q);$("meaning").textContent=w?`${w.en} — ${w.bn}. ${w.meaning}`:tr("Not in the mini dictionary yet. Suggest a word to add!","এই ছোট অভিধানে শব্দটি নেই। নতুন শব্দ যোগ করার পরামর্শ দিন!")});
$("word").addEventListener("keydown",e=>{if(e.key==="Enter")$("lookup").click()});
words.slice(0,6).forEach(w=>{const b=document.createElement("button");b.className="chip";b.textContent=w.en;b.addEventListener("click",()=>{$("word").value=w.en;showWord(w)});$("word-list").append(b)});

let tasks=[];try{tasks=JSON.parse(localStorage.getItem("bst-v2-tasks")||"[]")}catch{tasks=[]}
function saveTasks(){localStorage.setItem("bst-v2-tasks",JSON.stringify(tasks))}
function renderTasks(){
  $("tasks").replaceChildren();let completed=0;
  tasks.forEach((t,i)=>{if(t.done)completed++;const li=document.createElement("li"),label=document.createElement("label"),check=document.createElement("input"),span=document.createElement("span"),remove=document.createElement("button");
    check.type="checkbox";check.checked=t.done;span.textContent=t.text;span.className=t.done?"done":"";
    check.addEventListener("change",()=>{tasks[i].done=check.checked;saveTasks();renderTasks()});
    label.append(check,span);remove.textContent="×";remove.className="remove";remove.setAttribute("aria-label",tr("Remove task","কাজ মুছুন"));remove.addEventListener("click",()=>{tasks.splice(i,1);saveTasks();renderTasks()});li.append(label,remove);$("tasks").append(li)});
  $("completed-count").textContent=completed;
}
$("task-form").addEventListener("submit",e=>{e.preventDefault();const v=$("task").value.trim();if(!v)return;tasks.push({text:v,done:false});saveTasks();renderTasks();$("task").value=""});renderTasks();

const questions=words.slice(0,8);let qIndex=0,score=0,answered=false;
function renderQuiz(){answered=false;const w=questions[qIndex%questions.length];$("quiz-question").textContent=tr(`What does “${w.en}” mean?`,`“${w.en}” শব্দের অর্থ কী?`);$("quiz-feedback").textContent=tr("Choose an answer.","একটি উত্তর বেছে নিন।");$("quiz-options").replaceChildren();
  const choices=[w,...questions.filter(x=>x!==w).sort(()=>Math.random()-.5).slice(0,3)].sort(()=>Math.random()-.5);
  choices.forEach(c=>{const b=document.createElement("button");b.textContent=lang==="bn"?c.bn:c.bn;b.addEventListener("click",()=>{if(answered)return;answered=true;if(c===w){score++;$("score").textContent=score;$("quiz-feedback").textContent=tr("Correct! Well done. 🎉","সঠিক! খুব ভালো করেছেন। 🎉");b.classList.add("correct")}else{$("quiz-feedback").textContent=tr(`Not quite. Correct answer: ${w.bn}.` ,`সঠিক উত্তর: ${w.bn}।`);b.classList.add("wrong")} });$("quiz-options").append(b)})}
$("next-question").addEventListener("click",()=>{qIndex++;renderQuiz()});renderQuiz();

let remaining=1500,interval=null;function showTime(){$("timer").textContent=`${String(Math.floor(remaining/60)).padStart(2,"0")}:${String(remaining%60).padStart(2,"0")}`}
$("start").addEventListener("click",()=>{if(interval)return;interval=setInterval(()=>{remaining--;showTime();if(remaining<=0){clearInterval(interval);interval=null;alert(tr("Focus session complete. Take a short break!","পড়ার সময় শেষ। এবার একটু বিরতি নিন!"))}},1000)});
$("pause").addEventListener("click",()=>{clearInterval(interval);interval=null});$("reset").addEventListener("click",()=>{clearInterval(interval);interval=null;remaining=1500;showTime()});showTime();

$("calculate").addEventListener("click",()=>{const x=$("num1").value,y=$("num2").value,op=$("operator").value;if(x===""||y===""){$("answer").textContent=tr("Enter both numbers first.","আগে দুটি সংখ্যা লিখুন।");return}const a=Number(x),b=Number(y);if(op==="/"&&b===0){$("answer").textContent=tr("Cannot divide by zero.","শূন্য দিয়ে ভাগ করা যায় না।");return}const r=op==="+"?a+b:op==="-"?a-b:op==="*"?a*b:a/b;$("answer").textContent=tr(`Answer: ${Number(r.toFixed(8))}`,`উত্তর: ${Number(r.toFixed(8))}`)});

$("language").addEventListener("click",()=>{lang=lang==="en"?"bn":"en";document.documentElement.lang=lang;$("language").textContent=lang==="bn"?"English":"বাংলা";document.body.classList.toggle("bn",lang==="bn");document.querySelectorAll("[data-en][data-bn]").forEach(el=>el.textContent=el.dataset[lang]);$("word").placeholder=tr("e.g. courage","যেমন: courage");$("task").placeholder=tr("e.g. Read science chapter","যেমন: বিজ্ঞান অধ্যায় পড়া");$("num1").placeholder=tr("First number","প্রথম সংখ্যা");$("num2").placeholder=tr("Second number","দ্বিতীয় সংখ্যা");renderQuiz()});
$("theme").addEventListener("click",()=>{document.body.classList.toggle("dark");$("theme").textContent=document.body.classList.contains("dark")?"☀️":"🌙"});
