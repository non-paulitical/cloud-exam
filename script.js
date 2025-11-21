document.getElementById("regForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const pass = document.getElementById("password").value.trim();

    if (!name || !email || !pass) {
        document.getElementById("message").textContent = "Please fill all fields.";
        document.getElementById("message").style.color = "red";
        return;
    }

    document.getElementById("message").textContent = "Registration Successful!";
    document.getElementById("message").style.color = "green";

    document.getElementById("regForm").reset();
});
