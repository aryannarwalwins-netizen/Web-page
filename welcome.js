document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("profileForm");
  const uploadInput = document.getElementById("uploadPhoto");
  const container = document.getElementById("photosContainer");
  const cancelBtn = document.getElementById("cancelBtn");
  const profileSection = document.getElementById("profileSection");

  let currentUser = JSON.parse(localStorage.getItem("currentUser"));

  // ✅ Function to capitalize first letter
  function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  }

  // ✅ Show Profile Section with data
  window.showProfile = function () {
    if (!currentUser) {
      alert("No user logged in!");
      return;
    }

    const [fname, lname = ""] = currentUser.fullname.split(" ");
    document.getElementById("firstname").value = fname;
    document.getElementById("lastname").value = lname;
    document.getElementById("email").value = currentUser.email;
    document.getElementById("phone").value = currentUser.phone;
    document.getElementById("gender").value = currentUser.gender?.toLowerCase();
    document.getElementById("password").value = currentUser.password;

    profileSection.style.display = "block";
  };

  // ✅ Logout Function
  window.logout = function () {
    localStorage.clear();
    alert("You have been logged out!");
    window.location.href = "login.html";
  };

  // ✅ Photo Upload Preview
  uploadInput.addEventListener("change", (e) => {
    container.innerHTML = "";
    Array.from(e.target.files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = document.createElement("img");
        img.src = event.target.result;
        img.style.width = "80px";
        img.style.margin = "5px";
        container.appendChild(img);
      };
      reader.readAsDataURL(file);
    });
  });

  // ✅ Form Submit → Update user in JSON Server
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    let fname = document.getElementById("firstname").value.trim();
    let lname = document.getElementById("lastname").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const gender = document.getElementById("gender").value;
    const password = document.getElementById("password").value.trim();

    if (!/^[0-9]{10}$/.test(phone)) {
      alert("📛 Phone number must be exactly 10 digits.");
      return;
    }

    if (password.length < 8) {
      alert("📛 Password must be at least 8 characters.");
      return;
    }

    fname = capitalizeFirst(fname);
    lname = capitalizeFirst(lname);
    const fullname = `${fname} ${lname}`;

    const updatedUser = { ...currentUser, fullname, email, phone, gender, password };

    try {
      const res = await fetch(`http://localhost:3000/users/${currentUser.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedUser),
      });

      if (res.ok) {
        alert("✅ Profile Updated Successfully!");
        localStorage.setItem("currentUser", JSON.stringify(updatedUser));
        currentUser = updatedUser;
      } else {
        alert("❌ Error updating profile!");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("⚠ JSON Server not running!");
    }
  });

  // ✅ Cancel button reset
  cancelBtn.addEventListener("click", () => {
    form.reset();
    container.innerHTML = "";
    profileSection.style.display = "none";
  });
});
