function display() {

    // Get the name input field
    const nameInput = document.getElementById("awardee");

    // Validate the input (empty or spaces only)
    if (nameInput.value.trim() === "") {
        alert("Enter your name to proceed"); return;
    }

    // Store the name in a global variable
    window.awardee = nameInput.value.trim();

    // Open the certificate in a new window
    window.open(
        "certificate.html", "NewWin", "toolbar=no, status=no, titlebar=no, width=800, height=600");

    // Reset the input field
    nameInput.value = "";
}


// Handle form submission when Enter is pressed
document.querySelector("form").addEventListener("submit", function(event) {

    // Prevent the page from reloading
    event.preventDefault();

    // Call display function
    display();

});
