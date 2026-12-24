
function toggleMenu() {
    document.getElementById("menu").classList.toggle("active");
}

function goTo(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

    document.getElementById("menu").classList.remove("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Show Home when website opens
document.getElementById("home").classList.add("active");
