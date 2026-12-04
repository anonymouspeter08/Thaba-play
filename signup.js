function createAccount(event) {
  event.preventDefault();

  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim().toLowerCase();
  var password = document.getElementById("password").value;
  var password2 = document.getElementById("password2").value;

  if (name.length < 2) {
    showMessage("Please type your name (at least 2 letters).", "danger");
  } else if (email == "" || email.indexOf("@") == -1) {
    showMessage("Please enter a valid email address.", "danger");
  } else if (password.length < 6) {
    showMessage("The demo password must have at least 6 characters.", "danger");
  } else if (password != password2) {
    showMessage("The two passwords do not match.", "danger");
  } else if (findAccount(email) != null) {
    showMessage('This email already has an account. Please <a href="signin.html">sign in</a>.', "danger");
  } else {
    var account = { name: name, email: email };
    accounts.push(account);
    localStorage.setItem("thabaAccounts", JSON.stringify(accounts));
    localStorage.setItem("thabaUser", JSON.stringify(account));
    showMessage("Account created! Welcome, " + name + ". Taking you to the home page...", "success");
    goHome();
  }
}
