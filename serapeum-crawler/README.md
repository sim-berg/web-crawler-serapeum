# Serapeum Web Crawler API

This is a web crawler API built with TypeScript and Crawlee that allows you to crawl websites via simple HTTP requests.

## Features

- Crawl any website by providing its URL
- Save crawled content to the output folder
- RESTful API interface
- Built with Express and Crawlee

## API Endpoints

### GET /crawl?url={url}

Start crawling a website.

**Parameters:**
- `url` (required): The URL of the website to crawl

**Response:**
```json
{
  "message": "Crawling completed successfully",
  "results": [
    {
      "url": "https://example.com",
      "title": "Example Domain",
      "content": "<!doctype html><html>...</html>"
    }
  ]
}
```

### GET /health

Health check endpoint.

**Response:**
```json
{
  "status": "OK",
  "message": "Crawler API is running"
}
```

## Usage

1. Start the server:
   ```bash
   npm run start:dev
   ```

2. Make a request to crawl a website:
   ```bash
   curl "http://localhost:3000/crawl?url=https://example.com"
   ```

## Output

Crawled websites are saved as HTML files in the `output` folder located in the project root directory.

## Configuration

- The server runs on port 3000 by default
- You can change the port by setting the `PORT` environment variable
- The crawler limits requests to 5 per crawl job to prevent excessive crawling