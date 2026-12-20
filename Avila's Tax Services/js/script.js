// FAQ Button - jQuery
$(document).ready(function() {

    $("#faqButton").click(function() {
        $("#faqSection").toggle();
    });

});

// Contact Form - JavaScript
var contactForm = document.getElementById("contactForm");

if (contactForm !== null) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Get Form Information
        var name = document.getElementById("name").value;
        var email = document.getElementById("email").value;
        var phone = document.getElementById("phone").value;
        var service = document.getElementById("service").value;
        var message = document.getElementById("message").value;
        var formMessage = document.getElementById("formMessage");

        // Form Validation
        if (name.trim() === "" || email.trim() === "" || message.trim() === "") {

            formMessage.textContent = "Please complete all required fields.";
            formMessage.style.color = "red";

        } else {

            // Email Information
            var recipient = "sebasavila04@gmail.com";
            var subject = "Avila Tax Services Inquiry";

            var body = "Name: " + name + "\n"
                     + "Email: " + email + "\n"
                     + "Phone: " + phone + "\n"
                     + "Service: " + service + "\n\n"
                     + "Message:\n" + message;

            // Open Email Application
            window.location.href = "mailto:" + recipient
                + "?subject=" + encodeURIComponent(subject)
                + "&body=" + encodeURIComponent(body);

            formMessage.textContent = "Please send your inquiry through your email application.";
            formMessage.style.color = "green";

        }

    });

}
