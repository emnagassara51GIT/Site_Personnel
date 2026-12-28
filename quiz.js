
document.getElementById("quizForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let reponses = ["a", "b", "c", "a", "b", "c", "b", "c", "a", "c"];

    let note = 0;
    let correction = "";

    for (let i = 0; i < 10; i++) {

        let choix = document.querySelector('input[name="q' + (i + 1) + '"]:checked');

        if (choix.value == reponses[i]) {
            note++;
        } else {
            correction += "<p>Question " + (i + 1) +
            " : Réponse correcte = " + reponses[i] + "</p>";
        }
    }

    document.getElementById("resultat").innerHTML =
        "<h2>Votre note : " + note + " / 10</h2>" +
        "<h3>Correction :</h3>" + correction;

});
