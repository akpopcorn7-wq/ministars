
// ===================================
// MINISTARS WEBSITE JAVASCRIPT
// ===================================


// MENU ELEMENTS
const menuBtn = document.getElementById("menuBtn");
const menuPanel = document.getElementById("menuPanel");


// ===================================
// OPEN AND CLOSE MENU
// ===================================

function openMenu() {

    menuPanel.classList.add("active");
    menuBtn.classList.add("active");

    menuBtn.setAttribute("aria-expanded", "true");
    menuBtn.setAttribute("aria-label", "Close menu");

}

function closeMenu() {

    menuPanel.classList.remove("active");
    menuBtn.classList.remove("active");

    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Open menu");

}


// MENU BUTTON CLICK
menuBtn.addEventListener("click", function() {

    if (menuPanel.classList.contains("active")) {
        closeMenu();
    } else {
        openMenu();
    }

});


// ===================================
// SWITCH WEBSITE PAGES
// ===================================

function showPage(pageId) {

    // Hide all pages
    document.querySelectorAll(".page").forEach(function(page) {

        page.classList.remove("active");

    });

    // Show selected page
    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {

        selectedPage.classList.add("active");

    }

    // Close menu
    closeMenu();

    // Scroll to top
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// ===================================
// CLOSE MENU WITH ESCAPE KEY
// ===================================

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeMenu();

    }

});


// ===================================
// CLOSE MENU WHEN CLICKING OUTSIDE
// ===================================

document.addEventListener("click", function(event) {

    if (
        menuPanel.classList.contains("active") &&
        !menuPanel.contains(event.target) &&
        !menuBtn.contains(event.target)
    ) {

        closeMenu();

    }

});


// ===================================
// MINISTARS WEBSITE READY
// ===================================

console.log("MiniStars Website Loaded Successfully!");
