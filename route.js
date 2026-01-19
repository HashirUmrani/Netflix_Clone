const app = document.getElementById("app");
const authBtn = document.getElementById("authBtn");

// Pages
function HomePage() {
  return `
    <header class="hero">
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <h1>Unlimited movies, TV shows, and more</h1>
        <h2>Watch anywhere. Cancel anytime.</h2>
        <p>Ready to watch? Enter your email to create or restart your membership.</p>

        <div class="email-box">
          <input type="email" placeholder="Email address" />
          <button>Get Started</button>
        </div>
      </div>
    </header>

    <section class="rows">
      <div class="row">
        <h2>Trending Now</h2>
        <div class="row-posters">
          <img src="assets/thumbnails/movie1.jpg" />
          <img src="assets/thumbnails/movie2.jpg" />
          <img src="assets/thumbnails/movie3.jpg" />
          <img src="assets/thumbnails/movie4.jpg" />
          <img src="assets/thumbnails/movie5.jpg" />
        </div>
      </div>

      <div class="row">
        <h2>Top Rated</h2>
        <div class="row-posters">
          <img src="assets/thumbnails/movie2.jpg" />
          <img src="assets/thumbnails/movie3.jpg" />
          <img src="assets/thumbnails/movie4.jpg" />
          <img src="assets/thumbnails/movie5.jpg" />
          <img src="assets/thumbnails/movie1.jpg" />
        </div>
      </div>
    </section>
  `;
}

function SignInPage() {
  return `
    <div class="signin-container">
      <div class="signin-box">
        <h1>Sign In</h1>

        <form id="signinForm">
          <div class="input-group">
            <input type="email" id="email" required />
            <label>Email or phone number</label>
          </div>

          <div class="input-group">
            <input type="password" id="password" required />
            <label>Password</label>
          </div>

          <p class="error" id="errorMsg"></p>

          <button type="submit" id="signinBtn">Sign In</button>
        </form>
      </div>
    </div>
  `;
}

// Router
function navigate(path) {
  history.pushState({}, "", path);
  router();
}

function router() {
  const user = JSON.parse(localStorage.getItem("netflixUser"));
  const path = window.location.pathname;

  // Navbar logic
  if (user && user.loggedIn) {
    authBtn.textContent = "Logout";
    authBtn.onclick = () => {
      localStorage.removeItem("netflixUser");
      navigate("/");
    };
  } else {
    authBtn.textContent = "Sign In";
    authBtn.onclick = () => navigate("/signin");
  }

  // Routes
  if (path === "/signin") {
    app.innerHTML = SignInPage();
    attachSigninLogic();
  } else {
    app.innerHTML = HomePage();
  }
}

window.addEventListener("popstate", router);
router();

// Sign-in logic
function attachSigninLogic() {
  const form = document.getElementById("signinForm");
  const errorMsg = document.getElementById("errorMsg");
  const btn = document.getElementById("signinBtn");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!email || password.length < 6) {
      errorMsg.textContent = "Invalid credentials.";
      return;
    }

    btn.textContent = "Signing In...";
    btn.disabled = true;

    setTimeout(() => {
      localStorage.setItem(
        "netflixUser",
        JSON.stringify({ email, loggedIn: true }),
      );
      navigate("/");
    }, 1200);
  });
}
