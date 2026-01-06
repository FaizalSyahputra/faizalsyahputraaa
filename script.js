function updateTime() {
    const now = new Date();
    const timeString = now.toLocaleString('id-ID', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        timeZoneName: 'short'
    });
    document.getElementById('current-time').textContent = 'Current Time: ' + timeString;
}

setInterval(updateTime, 1000);
updateTime();

document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const subject = formData.get('subject');
            const message = formData.get('message');

            if (!name || !email || !subject || !message) {
                showFormResponse('Please fill in all fields!', 'error');
                return;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showFormResponse('Please enter a valid email address!', 'error');
                return;
            }

            showFormResponse('Thank you for your message, ' + name + '! We will respond through magical means soon.', 'success');

            contactForm.reset();
        });
    }
});

function showFormResponse(message, type) {
    const responseDiv = document.getElementById('form-response');
    responseDiv.textContent = message;
    responseDiv.className = type;
    responseDiv.style.display = 'block';

    setTimeout(() => {
        responseDiv.style.display = 'none';
    }, 5000);
}

document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.navigation a');

    navLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.textShadow = '0 0 10px #daa520';
        });

        link.addEventListener('mouseleave', function() {
            this.style.textShadow = 'none';
        });
    });
});

window.addEventListener('scroll', function() {
    const banner = document.querySelector('.banner');
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;

    banner.style.transform = 'translateY(' + rate + 'px)';
});
