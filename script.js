function display() {
   
    const nameInput = document.getElementById("awardee");

    if (nameInput.value.trim() === "") {
        alert("Enter your name to proceed"); return;
    }

    window.awardee = nameInput.value.trim();

    window.open(
        "certificate.html", "NewWin", "toolbar=no, status=no, titlebar=no, width=800, height=600");

    nameInput.value = "";
}


document.querySelector("form").addEventListener("submit", function(event) {
    event.preventDefault();
    display();
});
