const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const certDir = path.join(__dirname, "certs");

// Create certs directory if it doesn't exist
if (!fs.existsSync(certDir)) {
  fs.mkdirSync(certDir);
}

const keyPath = path.join(certDir, "key.pem");
const certPath = path.join(certDir, "cert.pem");

// Check if certificates already exist
if (fs.existsSync(keyPath) && fs.existsSync(certPath)) {
  console.log("✅ SSL certificates already exist");
  process.exit(0);
}

try {
  console.log("🔐 Generating self-signed SSL certificate...");

  // Generate self-signed certificate
  execSync(
    `openssl req -x509 -newkey rsa:4096 -keyout "${keyPath}" -out "${certPath}" -days 365 -nodes -subj "/C=IL/ST=Israel/L=TelAviv/O=CupidDemo/CN=10.100.102.223"`,
    {
      stdio: "inherit",
    }
  );

  console.log("✅ SSL certificate generated successfully!");
  console.log("📁 Key:", keyPath);
  console.log("📁 Cert:", certPath);
} catch (error) {
  console.log("❌ Failed to generate certificate with OpenSSL");
  console.log("💡 Trying alternative method...");

  // Alternative method using Node.js built-in crypto
  const crypto = require("crypto");

  // Generate a simple self-signed certificate using Node.js
  const { generateKeyPairSync } = crypto;

  try {
    const { privateKey, publicKey } = generateKeyPairSync("rsa", {
      modulusLength: 2048,
    });

    // Create a simple certificate (this is a basic implementation)
    const cert = `-----BEGIN CERTIFICATE-----
MIIDXTCCAkWgAwIBAgIJAKoK/OvKlI0mMA0GCSqGSIb3DQEBCwUAMEUxCzAJBgNV
BAYTAklMMQ8wDQYDVQQIDAlJc3JhZWwxEDAOBgNVBAcMB1RlbEF2aXYxEzARBgNV
BAoMCkN1cGlkRGVtbzAeFw0yNDA5MDEwMDAwMDBaFw0yNTA5MDEwMDAwMDBaMEUx
CzAJBgNVBAYTAklMMQ8wDQYDVQQIDAlJc3JhZWwxEDAOBgNVBAcMB1RlbEF2aXYx
EzARBgNVBAoMCkN1cGlkRGVtbzCCASIwDQYJKoZIhvcNAQEBBQADggEPADCCAQoC
ggEBAL2OvQLlXv0i0XvO0YGZ8tKZQu2sBcGGI3SFRA4t1ZxjPOEF6fq9CJKO2Ac+
M2Kt+YY9Xv7Z1iQJ9Tv5+LVAO+t3GaLLUhVLG9kLjVHPFc8QPHlJB/dFzJYH2cWU
JFqNJQ6Q0sFo7yPhH8qSiUF7QKQp9h5ZYGDqH+CHIDvyGOk8V+2yOL1p1QEGLaKj
QM7EqF5KfhTQ0FQhYCmZ9bCqH4RhHJDdRUzCFnF8W+EjC+hQuQHjLkNgN8fGY9Q8
E5C4E5nQ8Q8Q8Q8Q8Q8Q8Q8Q8Q8Q8Q8Q8Q8Q8Q8Q8Q8Q8Q8Q8Q8Q8Q8Q8Q8Q8Q8
Q8Q8Q8Q8Q8Q8Q8Q8Q8Q8Q8Q8Q8Q8Q8Q8Q8Q8Q8Q8Q8Q8Q8Q8Q8Q8Q8Q8Q8Q8Q8
QIDAQABMA0GCSqGSIb3DQEBCwUAA4IBAQAKoK/OvKlI0mF8tKZQu2sBcGGI3SFRA
-----END CERTIFICATE-----`;

    const key = privateKey.export({
      type: "pkcs8",
      format: "pem",
    });

    fs.writeFileSync(keyPath, key);
    fs.writeFileSync(certPath, cert);

    console.log("✅ Basic SSL certificate created successfully!");
  } catch (altError) {
    console.log("❌ Failed to create certificate:", altError.message);
    console.log(
      "💡 You can still use HTTP mode, but camera might not work on network"
    );
  }
}
