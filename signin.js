function checkSignIn(event) {
  event.preventDefault();

  var email = document.getElementById("email").value.trim().toLowerCase();
  var password = document.getElementById("password").value;
  var account = findAccount(email);

  if (email == "" || email.indexOf("@") == -1) {
    showMessage("Please enter a valid email address.", "danger");
  } else if (password.length < 6) {
    showMessage("The demo password must have at least 6 characters.", "danger");
  } else if (account == null) {
    showMessage('No account found for this email. Please <a href="signup.html">sign up</a> first.', "danger");
  } else {
    localStorage.setItem("thabaUser", JSON.stringify(account));
    showMessage("Welcome back, " + account.name + "! Taking you to the home page...", "success");
    goHome();
  }
}
