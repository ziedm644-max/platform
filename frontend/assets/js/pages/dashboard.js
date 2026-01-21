const token = localStorage.getItem('token');
if(!token) window.location.href = 'index.html';

document.getElementById('logout').addEventListener('click', () => {
    localStorage.clear();
    window.location.href = 'index.html';
});

const container = document.getElementById('coursesContainer');

async function loadCourses(){
    try {
        const res = await fetch('http://localhost:5000/api/courses', {
            headers: { 'Authorization': 'Bearer ' + token }
        });
        const courses = await res.json();
        container.innerHTML = courses.map(c => `
            <div class="card">
                <h3>${c.title}</h3>
                <p>${c.description}</p>
            </div>
        `).join('');
    } catch(err){
        console.log(err);
    }
}

loadCourses();
