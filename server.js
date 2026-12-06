const express = require('express');
const axios = require('axios');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/proxy', async (req, res) => {
    const targetUrl = req.query.url;
    if (!targetUrl) {
        return res.status(400).send('Missing "url" query parameter.');
    }

    try {
        // Fetch the external website data
        const response = await axios.get(targetUrl, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            },
            responseType: 'text'
        });

        // Remove security headers that block framing
        res.removeHeader('X-Frame-Options');
        res.removeHeader('Content-Security-Policy');
        
        // Send the modified HTML back to your browser app
        res.send(response.data);
    } catch (error) {
        res.status(500).send('Error fetching page: ' + error.message);
    }
});

app.listen(PORT, () => {
    console.log(`Proxy server running on port ${PORT}`);
});