function submitForm() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;

  if (name == "" || email == "" || message == "") {
    alert("Please fill all fields");
    return false;
  }

  document.getElementById("msg").innerText = "Thank you " + name + "! Your message has been sent.";
  return false;
}
