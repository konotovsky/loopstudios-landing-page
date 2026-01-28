"use strict";

let openBtn = document.getElementById("open-btn");
let closeBtn = document.getElementById("close-btn");
let popupMenu = document.getElementById("popup-menu");

openBtn.addEventListener("click", () => {
  popupMenu.style.display = "block";
  document.body.style.overflow = "hidden";
});

closeBtn.addEventListener("click", () => {
  popupMenu.style.display = "none";
  document.body.style.overflow = "auto";
});
