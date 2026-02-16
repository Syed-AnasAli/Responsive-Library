let width = window.innerWidth;
let height = window.innerHeight;

let reqWidth = res.getAttribute("data-width");
let minSize = res.getAttribute("data-min");

reqWidth == null ? (reqWidth = 10000) : null;

const el = document.querySelector(".res");

let elWidth = el.offsetWidth;
let elHeight = el.offsetHeight;

let vw = (elWidth / width) * 100;
let vh = (elHeight / height) * 100;
let aspect_ratio = elWidth / elHeight;

window.addEventListener("resize", () => {
  console.log("Screen changed!");
});

if (width < reqWidth) {
  res.style.width = `clamp(${elWidth}px, ${vw}vw, ${elWidth}px)`;
  res.style.aspectRatio = aspect_ratio;
}
