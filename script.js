// Smooth navigation
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (event) {
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// WhatsApp contact
const whatsappButtons = document.querySelectorAll(
    'a[href*="wa.me"]'
);

whatsappButtons.forEach(button => {
    button.addEventListener('click', function () {
        console.log("Customer is opening WhatsApp.");
    });
});

console.log("SolarTech website loaded successfully!");

const quoteForm = document.getElementById("quoteForm");

if (quoteForm) {
    quoteForm.addEventListener("submit", function (event) {

        const name = document.getElementById("name").value;
        const phone = document.getElementById("phone").value;
        const service = document.getElementById("service").value;
        const message = document.getElementById("message").value;

        const whatsappNumber = "2348078888924";

        const text = `Hello SolarTech!
    
    Name: ${name}
    Phone: ${phone}
    Service: ${service}
    Requirements: ${message}`;

        const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

        window.open(url, "_blank");
    });

    const text = `Hello SolarTech!

Name: ${name}
Phone: ${phone}
Service: ${service}
Requirements: ${message}`;

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

    window.open(url, "_blank");
}
