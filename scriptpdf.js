function openPage(page) {
    window.location.href = page;
}

// Function to open the PDF in an iframe without allowing downloads
function openPdf(pdfFile) {
    const viewer = document.getElementById("pdfViewer");
    const frame = document.getElementById("pdfFrame");

    // Show the PDF viewer
    viewer.classList.remove("hidden");
    frame.src = pdfFile + "#toolbar=0&navpanes=0&scrollbar=0"; // Disabling toolbar and download
}
