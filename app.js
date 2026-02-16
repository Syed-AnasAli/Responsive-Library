const res = document.querySelector(".res");

let bWidth = 1920;
let bHeight = 1080;

const baseWidth = res.offsetWidth;
const baseHeight = res.offsetHeight;

function updateSize() {
  let width = window.innerWidth;
  let height = window.innerHeight;

  let scaleW = width / bWidth;
  let scaleH = height / bHeight;

  let fWidth = baseWidth * scaleW;
  let fHeight = baseHeight * scaleH;

  res.style.width = fWidth + "px";
  res.style.height = fHeight + "px";
}

updateSize();
window.addEventListener("resize", updateSize);
