function validateRegister() {
  let name = document.getElementById("regName").value;
  let email = document.getElementById("regEmail").value;
  let pass = document.getElementById("regPass").value;

  if (name.length < 3) {
    alert("Name must be at least 3 characters long.");
    return false;
  }
  if (pass.length < 6) {
    alert("Password must be at least 6 characters.");
    return false;
  }
  alert("Registration Successful!");
  return true;
}

function validateLogin() {
  let email = document.getElementById("loginEmail").value;
  let pass = document.getElementById("loginPass").value;

  if (email === "" || pass === "") {
    alert("Please fill all fields.");
    return false;
  }
  alert("Login Successful!");
  return true;
}
