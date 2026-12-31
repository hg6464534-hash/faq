// ===== 1. Show questions of one category =====
// This runs when a category button is clicked.
function showCategory(category) {
    // Get all question boxes
    var items = document.getElementsByClassName("faq-item");

    // Check each question box one by one
    for (var i = 0; i < items.length; i++) {
        if (category == "all" || items[i].classList.contains(category)) {
            items[i].style.display = "block";   // show it
        } else {
            items[i].style.display = "none";    // hide it
        }
    }
}


// ===== 2. Search questions by keyword =====
// This runs every time the user types in the search box.
function searchFAQ() {
    // Read what the user typed and make it small letters
    var word = document.getElementById("searchBox").value.toLowerCase();

    var items = document.getElementsByClassName("faq-item");

    for (var i = 0; i < items.length; i++) {
        var text = items[i].innerText.toLowerCase();

        if (text.includes(word)) {
            items[i].style.display = "block";   // word found, show it
        } else {
            items[i].style.display = "none";    // word not found, hide it
        }
    }
}


// ===== 3. Check the form before submitting =====
// This runs when the Submit button is clicked.
function checkForm() {
    // Read the values typed by the user
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var category = document.getElementById("category").value;
    var question = document.getElementById("question").value;

    var message = document.getElementById("message");

    // Check that no box is empty
    if (name == "" || email == "" || category == "" || question == "") {
        message.innerHTML = "Please fill in all the details.";
        message.className = "error";
        return false;   // stop the form
    }

    // Check email has "@" and "."
    if (email.indexOf("@") == -1 || email.indexOf(".") == -1) {
        message.innerHTML = "Please enter a valid email, like name@gmail.com";
        message.className = "error";
        return false;   // stop the form
    }

    // Everything is correct: show confirmation
    message.innerHTML = "Thank you, " + name + "! Your question has been submitted. We will reply to " + email + " soon.";
    message.className = "success";

    // Clear the form boxes
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("category").value = "";
    document.getElementById("question").value = "";

    return false;   // stop page from reloading so the message stays
}
