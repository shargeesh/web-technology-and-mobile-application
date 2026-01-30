// Welcome message when page loads
window.onload = function () {
    console.log("LinguaLearn website loaded successfully");
};

// Handle course button clicks
const courseButtons = document.querySelectorAll('.course-card button');

courseButtons.forEach(button => {
    button.addEventListener('click', () => {
        alert('Welcome! Your language learning journey starts now 🚀');
    });
});

// Contact form validation
const form = document.querySelector('form');

if (form) {
    form.addEventListener('submit', function (event) {
        event.preventDefault();

        const name = form.querySelector('input[type="text"]').value.trim();
        const email = form.querySelector('input[type="email"]').value.trim();
        const message = form.querySelector('textarea').value.trim();

        if (name === '' || email === '' || message === '') {
            alert('Please fill in all fields ❗');
            return;
        }

        alert('Thank you, ' + name + '! Your message has been sent successfully 😊');
        form.reset();
    });
}

// Smooth scrolling for navigation links
const navLinks = document.querySelectorAll('nav a');

navLinks.forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);

        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});