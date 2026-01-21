const tokenExam = localStorage.getItem('token');
if(!tokenExam) window.location.href = 'index.html';

document.getElementById('logout').addEventListener('click', () => {
    localStorage.clear();
    window.location.href = 'index.html';
});

const container = document.getElementById('examContainer');
const timerEl = document.getElementById('timer');
const submitBtn = document.getElementById('submitExam');

let examData = null;
let answers = [];

// Load exam by code
async function loadExam(code){
    try{
        const res = await fetch(`http://localhost:5000/api/exams/${code}`);
        examData = await res.json();

        container.innerHTML = examData.questions.map((q,i) => `
            <div class="question">
                <p>${i+1}. ${q.question}</p>
                ${q.options.map(o => `<label><input type="radio" name="q${i}" value="${o}"> ${o}</label>`).join('')}
            </div>
        `).join('');

        startTimer(examData.duration);
    } catch(err){
        alert('كود الامتحان غير صحيح ❌');
    }
}

// Timer
let timeLeft = 0;
let timerInterval;
function startTimer(minutes){
    timeLeft = minutes * 60;
    timerInterval = setInterval(() => {
        let m = Math.floor(timeLeft/60);
        let s = timeLeft % 60;
        timerEl.textContent = `الوقت المتبقي: ${m}:${s < 10 ? '0'+s : s}`;
        if(timeLeft <= 0){
            clearInterval(timerInterval);
            submitExam();
        }
        timeLeft--;
    },1000);
}

// Submit
async function submitExam(){
    clearInterval(timerInterval);
    const questionCount = examData.questions.length;
    answers = [];
    for(let i=0;i<questionCount;i++){
        const radios = document.getElementsByName('q'+i);
        let selected = '';
        radios.forEach(r => { if(r.checked) selected = r.value; });
        answers.push(selected);
    }

    const res = await fetch('http://localhost:5000/api/exams/submit', {
        method: 'POST',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + tokenExam
        },
        body: JSON.stringify({ examId: examData._id, answers })
    });
    const data = await res.json();
    alert(`تم التسليم ✅\nالدرجة: ${data.score} من ${data.total}`);
    window.location.href = 'dashboard.html';
}

// Example: start exam with code (هتغير الكود حسب الحاجة)
loadExam('ABC123'); 
submitBtn.addEventListener('click', submitExam);
