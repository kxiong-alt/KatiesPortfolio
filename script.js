const btn = document.getElementById("menuBtn");
const nav = document.getElementById("menu");

btn.onclick = function () {
  if (nav.style.display === "flex") {
    nav.style.display = "none";
  } else {
    nav.style.display = "flex";
  }
};

const arrow = document.getElementById("scrollArrow");

arrow.onclick = function () {
  document.getElementById("about").scrollIntoView({
    behavior: "smooth"
  });
};
