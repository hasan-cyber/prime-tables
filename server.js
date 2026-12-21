
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const {
    generatePrimes,
    generateMultiplicationTable
} = require("./index");

const PORT = 3000;

const server = http.createServer((req, res) => {

    // This handles the prime table request.
    if (req.method === "POST" && req.url === "/api/table") {

        let body = "";

        req.on("data", chunk => {
            body += chunk;

            if (body.length > 10000) {
                res.writeHead(413);
                res.end(JSON.stringify({
                    error: "Request too large."
                }));
                req.destroy();
            }
        });

        req.on("end", () => {
            try {
                const { count } = JSON.parse(body);

                if (!Number.isSafeInteger(count) ||
                    count < 1 || count > 100) {

                    res.writeHead(400, {
                        "Content-Type": "application/json"
                    });

                    res.end(JSON.stringify({
                        error: "Please enter a whole number between 1 and 100."
                    }));

                    return;
                }

                const primes = generatePrimes(count);

                const table = generateMultiplicationTable(primes);

                res.writeHead(200, {
                    "Content-Type": "application/json"
                });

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

    const requestedPath = req.url === "/"
        ? "index.html"
        : decodeURIComponent(req.url.split("?")[0].slice(1));

    const filePath = path.resolve(__dirname, requestedPath);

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
    console.log(`Prime Tables website running at http://localhost:${PORT}`);
});
