
// --- Logo DVD bounce animation ----------------

const logo = document.querySelector(".logo-bouncer");

if (logo) {

  let x = 100;
  let y = 100;

  let speedX = 2;
  let speedY = 2;

  function animateLogo() {

    const logoWidth = logo.offsetWidth;
    const logoHeight = logo.offsetHeight;

    x += speedX;
    y += speedY;

    if (x + logoWidth >= window.innerWidth || x <= 0) {
      speedX *= -1;
    }

    if (y + logoHeight >= window.innerHeight || y <= 0) {
      speedY *= -1;
    }

    logo.style.transform = `translate(${x}px, ${y}px)`;

    requestAnimationFrame(animateLogo);
  }

  animateLogo();

}
// --- Custom cursor ----------------

const cursor = document.getElementById("cursor");

if (cursor && window.matchMedia("(pointer: fine)").matches) {

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;

  let cursorX = mouseX;
  let cursorY = mouseY;

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    const hovering = e.target.closest("a, button");
    cursor.classList.toggle("is-hover", Boolean(hovering));
  });


  function animateCursor() {

    cursorX += (mouseX - cursorX) * 0.15;
    cursorY += (mouseY - cursorY) * 0.15;

    cursor.style.transform = 
      `translate3d(${cursorX - 16}px, ${cursorY - 16}px, 0)`;

    requestAnimationFrame(animateCursor);
  }

  animateCursor();

} else if (cursor) {
  cursor.remove();
}
const contactForm = document.getElementById("contact-form");
const formSuccess = document.getElementById("form-success");

if (contactForm) {
  contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const formData = new FormData(contactForm);

    try {
      const response = await fetch(contactForm.action, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json"
        }
      });

      const result = await response.json();

      if (result.success) {
        contactForm.style.display = "none";
        formSuccess.classList.add("visible");
      } else {
        alert("Something went wrong. Please try again.");
      }

    } catch (error) {
      alert("Something went wrong. Please try again.");
    }
  });
}
window.addEventListener("pageshow", function (e) {
  if (!e.persisted) return;
  document.querySelectorAll("body > *").forEach(function (el) {
    el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 800, easing: "ease" });
  });
});
/* Page d'intro */
(function () {
  const page = document.documentElement;
  const intro = document.getElementById("intro");
  if (!intro) {
    page.classList.remove("intro-ouverte");
    return;
  }
  if (!page.classList.contains("intro-ouverte")) {
    intro.remove();
    return;
  }

  /* Les vidéos s'enchaînent en boucle */
  const videos = Array.from(intro.querySelectorAll("video"));
  if (videos.length === 1) videos[0].loop = true;
  
  /* Portable : lance la vidéo, ou réessaie dès que l'écran est touché */
  function lancerVideo() {
    const video = intro.querySelector("video.active");
    if (!video) return;
    video.muted = true;
    video.play().catch(function () {});
  }
  lancerVideo();
  document.addEventListener("touchend", lancerVideo, { once: true });
  document.addEventListener("click", lancerVideo, { once: true });
  videos.forEach(function (video, i) {
    video.addEventListener("ended", function () {
      if (videos.length === 1) return;
      const suivante = videos[(i + 1) % videos.length];
      suivante.currentTime = 0;
      suivante.play().catch(function () {});
      video.classList.remove("active");
      suivante.classList.add("active");
    });
  });

  /* Clic : le nom glisse en haut à gauche, le site apparaît en fondu */
  const bouton = document.getElementById("intro-bouton");
  const nom = document.getElementById("intro-nom");
  const logo = document.querySelector(".site-header .logo");

  bouton.addEventListener("click", function () {
    bouton.disabled = true;
    try { sessionStorage.setItem("intro-vue", "oui"); } catch (e) {}

    const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duree = calme ? 0 : 1500;
    const a = nom.getBoundingClientRect();
    const b = logo.getBoundingClientRect();
    const taille = b.width / a.width;
    const x = b.left - a.left;
    const y = b.top + b.height / 2 - a.top - (a.height * taille) / 2;

    page.classList.replace("intro-ouverte", "intro-sortie");

    intro.querySelectorAll(".intro-fondu").forEach(function (el) {
      el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: duree * 0.6, easing: "ease", fill: "forwards" });
    });
    document.querySelectorAll(".site-header, main").forEach(function (el) {
      el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: duree * 0.7, delay: duree * 0.3, easing: "ease", fill: "backwards" });
    });
    nom.animate(
      [
        { transform: "none", color: "#ffffff" },
        { transform: "translate(" + x + "px, " + y + "px) scale(" + taille + ")", color: "#000000" }
      ],
      { duration: duree, easing: "cubic-bezier(0.65, 0, 0.2, 1)", fill: "forwards" }
    ).onfinish = function () {
      page.classList.remove("intro-sortie");
      intro.remove();
    };
  });
})();
