
// ========================================
// PROJECT MEDIA GALLERY
// ========================================

function showMedia(type, source, caption, button) {

    const container =
        document.getElementById("project-media");

    const mediaCaption =
        document.getElementById("media-caption");

    if (!container) return;


    // Stop previous videos

    container.querySelectorAll("video")
        .forEach(video => video.pause());

    container.replaceChildren();


    // Missing media placeholder

    function showPlaceholder() {

        container.replaceChildren();

        const placeholder = document.createElement("p");

        placeholder.textContent = "Media coming soon";
        placeholder.style.color = "#b1aebb";
        placeholder.style.textAlign = "center";

        container.appendChild(placeholder);
    }


    // ========================================
    // IMAGES
    // ========================================

    if (type === "image") {

        const image = document.createElement("img");

        image.alt = caption;

        image.addEventListener("error", showPlaceholder);

        image.addEventListener("click", () => {
            openImage(image.src, caption);
        });

        container.appendChild(image);


        // Enlarge image button

        const expand = document.createElement("button");

        expand.type = "button";
        expand.className = "media-expand";
        expand.textContent = "⛶";

        expand.setAttribute("aria-label", "Enlarge image");

        expand.addEventListener("click", () => {
            openImage(image.src, caption);
        });

        container.appendChild(expand);

        image.src = source;
    }


    // ========================================
    // VIDEOS
    // ========================================

    if (type === "video") {

        const video = document.createElement("video");

        video.controls = true;
        video.playsInline = true;
        video.preload = "metadata";

        video.addEventListener("error", showPlaceholder);

        container.appendChild(video);

        video.src = source;
    }


    // Update media caption

    if (mediaCaption) {
        mediaCaption.textContent = caption;
    }


    // Update active gallery tab

    document.querySelectorAll(".media-tab")
        .forEach(tab => {

            tab.classList.remove("active");
            tab.setAttribute("aria-pressed", "false");

        });

    if (button) {

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

    }
}


// ========================================
// ENLARGE IMAGE
// ========================================

function openImage(source, caption = "Project image") {

    const viewer =
        document.getElementById("image-viewer");

    const image =
        document.getElementById("enlarged-image");

    if (!viewer || !image) return;

    image.src = source;
    image.alt = caption;

    if (!viewer.open) {
        viewer.showModal();
    }
}


// ========================================
// CLOSE IMAGE VIEWER
// ========================================

function closeImage() {

    const viewer =
        document.getElementById("image-viewer");

    if (viewer?.open) {
        viewer.close();
    }
}


// ========================================
// CLOSE ENTIRE PROJECT
// ========================================

function requestProjectClose() {

    if (window.parent !== window) {

        window.parent.postMessage(
            "close-project",
            window.location.origin
        );

    }
}


// ========================================
// INITIALIZE PROJECT PAGE
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    const tabs = document.querySelectorAll(".media-tab");

    tabs.forEach(tab => {

        tab.addEventListener("click", () => {

            showMedia(
                tab.dataset.type,
                tab.dataset.src,
                tab.dataset.caption,
                tab
            );

        });

    });


    // Automatically display first gallery item

    if (tabs.length > 0) {
        tabs[0].click();
    }


    // Escape key functionality

    document.addEventListener("keydown", event => {

        if (event.key !== "Escape") return;

        const viewer =
            document.getElementById("image-viewer");

        if (viewer?.open) {

            event.preventDefault();
            closeImage();

        } else {

            requestProjectClose();

        }

    });


    // Close enlarged image by clicking outside

    const viewer =
        document.getElementById("image-viewer");

    viewer?.addEventListener("click", event => {

        if (event.target !== viewer) return;

        const rect = viewer.getBoundingClientRect();

        if (
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom
        ) {
            closeImage();
        }

    });

});
