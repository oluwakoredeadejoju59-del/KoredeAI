// KOREDEAI MAIN APPLICATION SCRIPT

document.addEventListener("DOMContentLoaded", () => {

    console.log("KoredeAI is ready!");

    // IMAGE PREVIEW
    function previewFile(input, id) {
        const file = input.files[0];

        if (file) {
            const img = document.getElementById(id);
            img.src = URL.createObjectURL(file);
            img.style.display = "block";
        }
    }

    window.previewFile = previewFile;

    // IMAGE UPLOAD
    const uploadInputs = document.querySelectorAll('input[type="file"]');

    uploadInputs.forEach(input => {
        input.addEventListener("change", () => {
            if (input.files.length > 0) {
                console.log("File selected:", input.files[0].name);
            }
        });
    });

    // NAVIGATION
    document.querySelectorAll("[data-page]").forEach(button => {
        button.addEventListener("click", () => {
            const page = button.dataset.page;

            document.querySelectorAll(".page").forEach(section => {
                section.style.display = "none";
            });

            const selectedPage = document.getElementById(page);

            if (selectedPage) {
                selectedPage.style.display = "block";
            }
        });
    });

    // BUTTON FEEDBACK
    document.querySelectorAll("[data-coming-soon]").forEach(button => {
        button.addEventListener("click", () => {
            alert("This KoredeAI feature is coming soon!");
        });
    });

});
