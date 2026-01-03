document.addEventListener("DOMContentLoaded", function() {
    let addAuthorBtn = document.getElementById("addAuthorBtn");
    let removeAuthorBtn = document.getElementById("removeAuthorBtn");
    let submissionForm = document.getElementById("submissionForm");

    
    if(submissionForm) submissionForm.addEventListener("submit", validation);
    if(addAuthorBtn) addAuthorBtn.addEventListener("click", addAuthor);
    if(removeAuthorBtn) removeAuthorBtn.addEventListener("click", removeAuthor);
})


function validation() {
    let valid = true;
    let errorMessages = "";

    // Clear previous errors
    const inputs = document.querySelectorAll("input, textarea");
    inputs.forEach(input => input.classList.remove("error-border"));
    document.getElementById("errorMessages").innerHTML = "";

    // Validate paper title
    const title = document.getElementById("title").value;
    if (title.length < 5 || title.length > 100) {
        valid = false;
        document.getElementById("title").classList.add("error-border");
        errorMessages += "<p>Title must be between 5 and 100 characters.</p>";
    }

    // Validate abstract
    const abstract = document.getElementById("abstract").value;
    if (abstract.length < 20 || abstract.length > 500) {
        valid = false;
        document.getElementById("abstract").classList.add("error-border");
        errorMessages += "<p>Abstract must be between 20 and 500 characters.</p>";
    }

    // Validate keywords
    const keywords = document.getElementById("keywords").value;
    if (!keywords.match(/^(?!\s*$)([a-zA-Z0-9]+(,\s*[a-zA-Z0-9]+)*)$/)) {
        valid = false;
        document.getElementById("keywords").classList.add("error-border");
        errorMessages += "<p>Keywords must be comma-separated words without leading or trailing spaces.</p>";
    }

    // Validate author fields
    const authors = document.querySelectorAll(".author");
    authors.forEach((author, index) => {
        const name = author.querySelector('[name="authorName"]').value;
        const affiliation = author.querySelector('[name="affiliation"]').value;
        const email = author.querySelector('[name="email"]').value;

        if (name.length < 3 || name.length > 100) {
            valid = false;
            author.querySelector('[name="authorName"]').classList.add("error-border");
            errorMessages += `<p>Author ${index + 1}: Name must be between 3 and 100 characters.</p>`;
        }

        if (affiliation.length < 10 || affiliation.length > 100) {
            valid = false;
            author.querySelector('[name="affiliation"]').classList.add("error-border");
            errorMessages += `<p>Author ${index + 1}: Affiliation must be between 10 and 100 characters.</p>`;
        }

        if (!email.match(/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/)) {
            valid = false;
            author.querySelector('[name="email"]').classList.add("error-border");
            errorMessages += `<p>Author ${index + 1}: Invalid email address.</p>`;
        }
    });

    // Validate PDF file upload
    const pdf = document.getElementById("pdf").files[0];
    if (!pdf) {
        valid = false;
        document.getElementById("pdf").classList.add("error-border");
        errorMessages += "<p>Please upload a PDF file.</p>";
    }

    // Display error messages if any else show confirmation
    if (!valid) {
        document.getElementById("errorMessages").innerHTML = errorMessages;
    }else{
        showConfirmationPage();
    }

    return valid;
}

function addAuthor() {
    const authorsContainer = document.getElementById("authors");

    const newAuthor = document.createElement("div");
    newAuthor.classList.add("author");

    newAuthor.innerHTML = `
        <label for="authorName">Author Name:</label>
        <input type="text" name="authorName" required minlength="3" maxlength="100">
        
        <label for="affiliation">Affiliation:</label>
        <input type="text" name="affiliation" required minlength="10" maxlength="100">
        
        <label for="email">Email Address:</label>
        <input type="email" name="email" required>
    `;

    authorsContainer.appendChild(newAuthor);
}

function removeAuthor() {
    const authorsContainer = document.getElementById("authors");
    if (authorsContainer.children.length > 1) {
        authorsContainer.removeChild(authorsContainer.lastChild);
    }
}

function showConfirmationPage() {
    // Create and show confirmation page
    document.body.innerHTML = `
        <div style="max-width: 600px; margin: 50px auto; padding: 20px; text-align: center;">
            <h1>Submission Successful!</h1>
            <p>Thank you for your submission. Your paper has been received successfully.</p>
            <button onclick="window.location.reload()">Submit Another Paper</button>
        </div>
    `;
}