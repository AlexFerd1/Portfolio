
// ========================================
// PROJECT WINDOW
// ========================================

let projectTrigger = null;

function openProject(page) {

    const modal = document.getElementById("project-modal");
    const frame = document.getElementById("project-frame");

    if (!modal || !frame || modal.open) return;

    projectTrigger = document.activeElement;

    window.scrollTo({
        top: window.scrollY,
        left: window.scrollX,
        behavior: "instant"
    });

    frame.src = page;
    modal.showModal();
}


// ========================================
// CLOSE PROJECT
// ========================================

function closeProject() {

    const modal = document.getElementById("project-modal");

    if (modal?.open) {
        modal.close();
    }
}


// ========================================
// MODAL EVENTS
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    const modal = document.getElementById("project-modal");
    const frame = document.getElementById("project-frame");

    if (!modal || !frame) return;


    // Stop videos and unload project when closed

    modal.addEventListener("close", () => {

        if (modal.open) return;

        frame.src = "about:blank";

        if (projectTrigger) {
            projectTrigger.focus({
                preventScroll: true
            });
        }

    });


    // Close when clicking outside the window

    modal.addEventListener("click", event => {

        if (event.target !== modal) return;

        const rect = modal.getBoundingClientRect();

        const outside =
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom;

        if (outside) {
            closeProject();
        }

    });


    // Receive close requests from project page

    window.addEventListener("message", event => {

        if (
            event.origin === window.location.origin &&
            event.source === frame.contentWindow &&
            event.data === "close-project"
        ) {
            closeProject();
        }

    });

});
