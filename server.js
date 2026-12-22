 // Import the built-in Node.js modules needed to create the server
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

// Import the functions used to generate prime numbers and the multiplication table.
const {
    generatePrimes,
    generateMultiplicationTable
} = require("./index");

// This set the port number that the server will use.
const PORT = 3000;

const server = http.createServer((req, res) => {

    // This handles the prime table request.
    if (req.method === "POST" && req.url === "/api/table") {

        let body = "";

        req.on("data", chunk => {
            body += chunk;

            // This checks that the request body does not exceed 10,000 characters.
            if (body.length > 10000) {
                res.writeHead(413);
                res.end(JSON.stringify({
                    error: "Request too large."
                }));
                req.destroy();
            }
        });

        // Run this function once all the request data has been received.
        req.on("end", () => {
            try {
                const { count } = JSON.parse(body);

                // This Checks that the requested count is a valid whole number
                if (!Number.isSafeInteger(count) ||
                    count < 1 || count > 100) {

                    res.writeHead(400, {
                        "Content-Type": "application/json"
                    });

                    // This sends an error message back to the browser.
                    res.end(JSON.stringify({
                        error: "Please enter a whole number between 1 and 100."
                    }));

                    return;
                }

                // This generates the requested number of prime numbers.
                const primes = generatePrimes(count);

                // Use the generated prime numbers to create the multiplication table.
                const table = generateMultiplicationTable(primes);

                res.writeHead(200, {
                    "Content-Type": "application/json"
                });

                // This converts the prime numbers and multiplication table into JSON
                res.end(JSON.stringify({
                    primes,
                    table
                }));

            } catch (error) {
                res.writeHead(400, {
                    "Content-Type": "application/json"
                });

                res.end(JSON.stringify({
                    error: "Invalid request. Please try again."
                }));
            }
        });

        return;
    }

     // Load index.html when the user visits the root URL.
    const requestedPath = req.url === "/"
        ? "index.html"
        : decodeURIComponent(req.url.split("?")[0].slice(1));

    const filePath = path.resolve(__dirname, requestedPath);

    // Check that the requested file is inside the project directory.
    if (!filePath.startsWith(__dirname + path.sep)) {
        res.writeHead(403);
        res.end("Forbidden");
        return;
    }

    const contentTypes = {
        ".html": "text/html",
        ".js": "text/javascript",
        ".css": "text/css"
    };

    fs.readFile(filePath, (error, content) => {

        if (error) {
            res.writeHead(404);
            res.end("File not found");
            return;
        }

        const contentType = contentTypes[path.extname(filePath)]
            || "application/octet-stream";

        res.writeHead(200, {
            "Content-Type": contentType
        });

        res.end(content);
    });

});

server.listen(PORT, () => {
    
    // Display a message in the terminal confirming that the server has started.
    console.log(`Prime Tables website running at http://localhost:${PORT}`);
});
