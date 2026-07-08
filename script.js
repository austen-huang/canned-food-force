let lastScroll = 0;
const header = document.querySelector("header");
const nav = document.querySelector("nav");

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll > lastScroll && currentScroll > 100) {
    header.style.top = "-100px";
    nav.style.top = "-50px";
  } else {
    header.style.top = "0";
    nav.style.top = "76px";
  }

  lastScroll = currentScroll;
});
