
/* =========================================
   TECHBRIDGE SHARED SIDEBAR NAVIGATION
========================================= */

document.addEventListener("DOMContentLoaded", function () {
    const menuToggle = document.getElementById("menu-toggle");
    const siteSidebar = document.getElementById("site-sidebar");
    const sidebarOverlay = document.getElementById("sidebar-overlay");
    const sidebarClose = document.getElementById("sidebar-close");

    // Stop safely on pages without the sidebar
    if (!menuToggle || !siteSidebar || !sidebarOverlay || !sidebarClose) {
        return;
    }

    function openSidebar() {
        siteSidebar.classList.add("active");
        sidebarOverlay.classList.add("active");
        document.body.classList.add("sidebar-open");

        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Close navigation menu");
    }

    function closeSidebar() {
        siteSidebar.classList.remove("active");
        sidebarOverlay.classList.remove("active");
        document.body.classList.remove("sidebar-open");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    }

    menuToggle.addEventListener("click", function () {
        if (siteSidebar.classList.contains("active")) {
            closeSidebar();
        } else {
            openSidebar();
        }
    });

    sidebarClose.addEventListener("click", closeSidebar);
    sidebarOverlay.addEventListener("click", closeSidebar);

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeSidebar();
        }
    });

    // Close sidebar after selecting a navigation link
    siteSidebar.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", closeSidebar);
    });
});
