const NavMenu = document.getElementById("NavMenu");
const navList2 = document.getElementById("nav-list2");
const NavClose = document.getElementById("NavClose");



function sideNav() {
    navList2.style.opacity = "1";
    navList2.style.scale = "1";
    NavMenu.style.scale="0";
    NavClose.style.display = "block";
    NavClose.style.scale = "1";
    navList2.style.animation="play"
}

function closeNav() {
    navList2.style.opacity = "0";
    NavMenu.style.display = "block";
    NavMenu.style.scale="1";
    NavClose.style.scale = "0";
}

