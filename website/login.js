const signUpButton = document.getElementById('signUp');
const signInButton = document.getElementById('signIn');
const container = document.getElementById('container');
const registerForm = document.getElementById('register-form');
const loginForm = document.getElementById('login-form');

signUpButton.addEventListener('click', () => {
    container.classList.add("right-panel-active");
});

signInButton.addEventListener('click', () => {
    container.classList.remove("right-panel-active");
});

registerForm.addEventListener('submit', function(event) {
    event.preventDefault();
    const name = document.getElementById('register-name').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;

    // Basic validation (you should add more robust validation)
    if (name && email && password) {
        alert('Registration successful!'); // Replace with actual registration logic
    } else {
        alert('Please fill in all fields.');
    }
});

loginForm.addEventListener('submit', function(event) {
    event.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    // Basic validation (you should add more robust validation)
    if (email === 'sgieloandrew@gmail.com' && password === 'gielo123') {
        alert('Login successful!'); // Replace with actual login logic
        window.location.href = "home.html";
    } else {
        alert('Invalid email or password.');
    }
    
});

let index = 0;
const slides = document.querySelectorAll(".slide");

function showSlides() {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[index].classList.add("active");
    index = (index + 1) % slides.length;
}

setInterval(showSlides, 3000); // changes every 3 seconds
