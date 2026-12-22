const links = document.getElementById("links");
document.getElementById("menu").addEventListener("click", () => links.classList.toggle("open"));
links.addEventListener("click", () => links.classList.remove("open"));
document.getElementById("year").textContent = new Date().getFullYear();
