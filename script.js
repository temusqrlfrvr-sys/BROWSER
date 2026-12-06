function navigateBrowser() {
    const inputField = document.getElementById('urlInput');
    const iframe = document.getElementById('browserFrame');
    const statusBar = document.getElementById('status-bar');
    
    let url = inputField.value.trim();

    // Ensure the URL has a protocol
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
        url = 'https://' + url;
        inputField.value = url;
    }

    statusBar.innerText = "Status: Loading " + url + "...";

    // Standard iframe assignment (works for sites that allow embedding)
    iframe.src = url;

    // Optional handler to check if it loads successfully
    iframe.onload = function() {
        statusBar.innerText = "Status: Loaded successfully.";
    };
    
    iframe.onerror = function() {
        statusBar.innerText = "Status: Error loading page (may be blocked by site security).";
    };
}