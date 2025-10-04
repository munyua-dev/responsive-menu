/*=============== SHOW MENU ===============*/
const navMenu = document.getElementById("nav-menu"),
	navToggle = document.getElementById("nav-toggle"),
	navClose = document.getElementById("nav-close"),
	navLinks = document.querySelectorAll(".nav_link"),
	dropDown = document.getElementById("dropdown");

// show menu
if (navToggle) {
	navToggle.addEventListener("click", () => {
		navMenu.classList.add("show_menu");
	});
}

// hide menu
if (navClose) {
	navClose.addEventListener("click", () => {
		navMenu.classList.remove("show_menu");
	});
}

/*=============== REMOVE MENU MOBILE ===============*/
navLinks.forEach((link) => {
	link.addEventListener("click", () => {
		navMenu.classList.remove("show_menu");
	});
});

/*=============== SHOW DROPDOWN ===============*/
dropDown.addEventListener("click", () => {
	dropDown.classList.toggle("show_dropdown");
});
