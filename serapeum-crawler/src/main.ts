import express from 'express';
import { CheerioCrawler } from 'crawlee';
import { mkdirSync, writeFileSync } from 'fs';
import { join } from 'path';

const app = express();
const port = process.env.PORT || 3000;

// Middleware to parse JSON
app.use(express.json());

// Ensure output directory exists
const outputDir = join(process.cwd(), '..', 'output');
try {
    mkdirSync(outputDir, { recursive: true });
} catch (error) {
    console.log('Output directory already exists or cannot be created');
}

// Function to crawl a website
async function crawlWebsite(url: string) {
    const results: any[] = [];
    
    // Create a CheerioCrawler instance
    const crawler = new CheerioCrawler({
        maxRequestsPerCrawl: 5, // Limit to 5 requests for demo purposes
        
        async requestHandler({ request, $, body, log }) {
            const title = $('title').text();
            const pageUrl = request.loadedUrl;
            
            log.info(`Processing ${pageUrl}...`);
            
            // Save page data
            const result = {
                url: pageUrl,
                title,
                content: body, // Limiting content size?
            };
            
            results.push(result);
            
            // Save full HTML to output folder
            const fileName = `${pageUrl.replace(/[^a-zA-Z0-9]/g, '_')}.html`;
            const filePath = join(outputDir, fileName);
            writeFileSync(filePath, body || '');
        },

        // Error handling
        failedRequestHandler({ request, log }) {
            log.error(`Request ${request.url} failed too many times`);
        },
    });

    // Run the crawler
    await crawler.run([url]);
    
    return results;
}

// API endpoint to crawl a website
app.get('/crawl', async (req, res) => {
    const { url } = req.query;
    
    // Validate URL parameter
    if (!url || typeof url !== 'string') {
        return res.status(400).json({ error: 'URL parameter is required' });
    }
    
    try {
        // Validate URL format
        new URL(url);
        
        // Start crawling
        const results = await crawlWebsite(url);
        
        // Return results
        return res.json({
            message: 'Crawling completed successfully',
            results,
        });
    } catch (error: any) {
        return res.status(500).json({ 
            error: 'Crawling failed', 
            details: error.message 
        });
    }
});

// Health check endpoint
app.get('/health', (_req, res) => {
    return res.json({ status: 'OK', message: 'Crawler API is running' });
});

// Start the server
app.listen(port, () => {
    console.log(`Crawler API server running at http://localhost:${port}`);
});