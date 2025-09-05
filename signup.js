// Toggle Password Eye Button
document.querySelectorAll(".toggle-password").forEach((eyeIcon) => {
  eyeIcon.addEventListener("click", () => {
    const targetId = eyeIcon.getAttribute("data-target");
    const input = document.getElementById(targetId);

    if (input.type === "password") {
      input.type = "text";
      eyeIcon.classList.remove("fa-eye");
      eyeIcon.classList.add("fa-eye-slash");
    } else {
      input.type = "password";
      eyeIcon.classList.remove("fa-eye-slash");
      eyeIcon.classList.add("fa-eye");
    }
  });
});

// ✅ Password Match Live Check
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const passwordMessage = document.getElementById("passwordMessage");

confirmPassword.addEventListener("input", () => {
  if (password.value !== confirmPassword.value) {
    passwordMessage.style.color = "red";
    passwordMessage.textContent = "Passwords do not match ❌";
  } else {
    passwordMessage.style.color = "green";
    passwordMessage.textContent = "Passwords match ✅";
  }
});

// ✅ Sign Up Function (save to JSON Server)
async function signUp(event) {
  event.preventDefault();

  const fullname = document.getElementById("fullname").value.trim();
  const email = document.getElementById("email").value.trim();
  const pass = password.value;
  const cpass = confirmPassword.value;
  const phone = document.getElementById("phone").value.trim();
  const gender = document.querySelector("input[name='gender']:checked")?.value;

  if (pass !== cpass) {
    alert("Passwords do not match ❌");
    return;
  }

  const newUser = { fullname, email, password: pass, phone, gender };

  try {
    const res = await fetch("http://localhost:3000/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newUser),
    });

    if (res.ok) {
      alert("Account created successfully 🎉");
      document.getElementById("signupForm").reset();
      passwordMessage.textContent = "";
      window.location.href = "login.html"; // redirect to login
    } else {
      alert("Error saving user!");
    }
  } catch (error) {
    console.error("Error:", error);
    alert("⚠ JSON Server not running!");
  }
}
