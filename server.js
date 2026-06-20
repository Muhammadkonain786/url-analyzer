const express = require('express');
const axios = require('axios');
const cheerio = require('cheerio');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/analyze', async (req, res) => {
    const { url } = req.body;
    if (!url) return res.status(400).json({ error: 'URL daalna zaroori hai!' });

    try {
        const parsedUrl = new URL(url);
        const response = await axios.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
        const $ = cheerio.load(response.data);
        const pageTitle = $('title').text() || 'No title found';
        const metaDescription = $('meta[name="description"]').attr('content') || 'No description found';

        res.json({
            success: true,
            domain: parsedUrl.host,
            protocol: parsedUrl.protocol,
            is_secure: parsedUrl.protocol === 'https:',
            title: pageTitle,
            description: metaDescription
        });
    } catch (error) {
        res.status(500).json({ error: 'URL sahi nahi hai ya website data nahi de rahi.' });
    }
});

app.listen(5000, () => {
    console.log('🚀 Server run ho raha hai port 5000 par!');
});