function attachSigninLogic() {
  const form = document.getElementById("signinForm");
  const errorMsg = document.getElementById("errorMsg");
  const button = document.getElementById("signinBtn");

  // Safety check (important for SPA)
  if (!form || !errorMsg || !button) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    errorMsg.textContent = "";

    /* ---------- VALIDATION ---------- */
    if (!email || !password) {
      errorMsg.textContent = "Please fill in all fields.";
      return;
    }

    if (password.length < 6) {
      errorMsg.textContent = "Password must be at least 6 characters.";
      return;
    }

    /* ---------- LOADING STATE ---------- */
    button.textContent = "Signing In...";
    button.disabled = true;

    /* ---------- FAKE AUTH (API SIMULATION) ---------- */
    setTimeout(() => {
      const user = {
        email,
        loggedIn: true,
      };

      localStorage.setItem("netflixUser", JSON.stringify(user));

      // SPA navigation (NO PAGE RELOAD)
      navigate("/");
    }, 1200);
  });
}
