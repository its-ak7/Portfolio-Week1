window.onscroll = function() {
  showTopButton();
};

function showTopButton() {
  let topBtn = document.getElementById("topBtn");
  if (document.documentElement.scrollTop > 100) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
}

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

function submitForm() {
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let msg = document.getElementById("msg");

  if (name === "" || email === "") {
    msg.textContent = "Please enter your name and email!";
    msg.style.color = "#ff8080";
  } else {
    msg.textContent = "Thank you for your message, " + name + "!";
    msg.style.color = "#8f94fb";
  }
}
