
document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let nom = document.getElementById("nom").value;
    let email = document.getElementById("email").value;
    let sujet = document.getElementById("sujet").value;
    let message = document.getElementById("message").value;

    let confirmation = document.getElementById("confirmation");

    if (nom == "" || email == "" || sujet == "" || message == "") {

        confirmation.style.color = "red";
        confirmation.innerHTML = "Échec ! Veuillez remplir tous les champs.";

    } else {

        confirmation.style.color = "green";
        confirmation.innerHTML = "Merci " + nom + " ! Votre formulaire a été validé.";

        document.getElementById("contactForm").reset();
    }

});
