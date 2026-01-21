const loginForm = document.getElementById('loginForm');
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
        const res = await fetch('http://localhost:5000/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        const data = await res.json();
        if(data.token){
            localStorage.setItem('token', data.token);
            localStorage.setItem('role', data.role);
            window.location.href = 'dashboard.html';
        } else {
            alert(data.error);
        }
    } catch(err){
        alert('حدث خطأ ❌');
    }
});
