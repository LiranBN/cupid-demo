const { createServer } = require("https");
const { parse } = require("url");
const next = require("next");
const fs = require("fs");
const path = require("path");

const dev = process.env.NODE_ENV !== "production";
const hostname = "0.0.0.0";
const port = process.env.PORT || 8080;

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

// Load SSL certificates
const keyPath = path.join(__dirname, "certs", "key.pem");
const certPath = path.join(__dirname, "certs", "cert.pem");

let httpsOptions = null;

try {
  httpsOptions = {
    key: fs.readFileSync(keyPath),
    cert: fs.readFileSync(certPath),
  };
  console.log("✅ SSL certificates loaded");
} catch (error) {
  console.log("❌ Failed to load SSL certificates:", error.message);
  console.log("💡 Run: node generate-cert.js");
  process.exit(1);
}

app.prepare().then(() => {
  const server = createServer(httpsOptions, async (req, res) => {
    try {
      const parsedUrl = parse(req.url, true);
      await handle(req, res, parsedUrl);
    } catch (err) {
      console.error("Error occurred handling", req.url, err);
      res.statusCode = 500;
      res.end("internal server error");
    }
  });

  server.listen(port, (err) => {
    if (err) throw err;
    console.log(`🔒 HTTPS Server ready on https://${hostname}:${port}`);
    console.log(`🌐 Network access: https://10.100.102.223:${port}`);
    console.log(`📱 Camera should work now!`);
  });
});
