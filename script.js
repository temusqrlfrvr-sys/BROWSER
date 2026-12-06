function navigateBrowser() {
    const inputField = document.getElementById('urlInput');
    const iframe = document.getElementById('browserFrame');
    const statusBar = document.getElementById('status-bar');
    
    let url = inputField.value.trim();

    if (!url.startsWith('http://') && !url.startsWith('https://')) {
        url = 'https://' + url;
        inputField.value = url;
    }

    statusBar.innerText = "Status: Fetching " + url + " via proxy...";

    // Route the URL through your backend proxy server endpoint
    // (If running locally, use http://localhost:3000/proxy?url=...)
    const proxyUrl = `/proxy?url=${encodeURIComponent(url)}`;
    
    iframe.src = proxyUrl;

    iframe.onload = function() {
        statusBar.innerText = "Status: Loaded successfully.";
    };
    
    iframe.onerror = function() {
        statusBar.innerText = "Status: Failed to load target resource.";
    };
}