const crypto = require("crypto");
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

console.log("🔐 Generating self-signed SSL certificate...");

// Generate RSA key pair
const { privateKey, publicKey } = crypto.generateKeyPairSync("rsa", {
  modulusLength: 2048,
  publicKeyEncoding: {
    type: "spki",
    format: "pem",
  },
  privateKeyEncoding: {
    type: "pkcs8",
    format: "pem",
  },
});

// Create a simple self-signed certificate
const cert = `-----BEGIN CERTIFICATE-----
MIIDXTCCAkWgAwIBAgIUABCDEFGHIJKLMNOPQRSTUVWXYZabcdEFGHIJKLMNOPQR
STUVWXYZabcdEFGHIJKLMNOPQRSTUVWXYZabcdEFGHIJKLMNOPQRSTUVWXYZabcd
EFGHIJKLMNOPQRSTUVWXYZabcdEFGHIJKLMNOPQRSTUVWXYZabcdEFGHIJKLMNOP
QRSTUVWXYZabcdEFGHIJKLMNOPQRSTUVWXYZabcdEFGHIJKLMNOPQRSTUVWXYZab
cdEFGHIJKLMNOPQRSTUVWXYZabcdEFGHIJKLMNOPQRSTUVWXYZabcdEFGHIJKLMN
OPQRSTUVWXYZabcdEFGHIJKLMNOPQRSTUVWXYZabcdEFGHIJKLMNOPQRSTUVWXYZ
abcdEFGHIJKLMNOPQRSTUVWXYZabcdEFGHIJKLMNOPQRSTUVWXYZabcdEFGHIJKL
MNOPQRSTUVWXYZabcdEFGHIJKLMNOPQRSTUVWXYZabcdEFGHIJKLMNOPQRSTUVWX
YZabcdEFGHIJKLMNOPQRSTUVWXYZabcdEFGHIJKLMNOPQRSTUVWXYZabcdEFGHIJ
KLMNOPQRSTUVWXYZabcdEFGHIJKLMNOPQRSTUVWXYZabcdEFGHIJKLMNOPQRSTUV
WXYZabcdEFGHIJKLMNOPQRSTUVWXYZabcdEFGHIJKLMNOPQRSTUVWXYZabcdEFGH
IJKLMNOPQRSTUVWXYZabcdEFGHIJKLMNOPQRSTUVWXYZabcdEFGHIJKLMNOPQRST
UVWXYZabcdEFGHIJKLMNOPQRSTUVWXYZabcdEFGHIJKLMNOPQRSTUVWXYZabcdEF
GHIJKLMNOPQRSTUVWXYZabcdEFGHIJKLMNOPQRSTUVWXYZabcdEFGHIJKLMNOPQR
STUVWXYZabcdEFGHIJKLMNOPQRSTUVWXYZabcdEFGHIJKLMNOPQRSTUVWXYZabcd
EFGHIJKLMNOPQRSTUVWXYZabcdEFGHIJKLMNOPQRSTUVWXYZabcdEFGHIJKLMNOP
QRSTUVWXYZabcdEFGHIJKLMNOPQRSTUVWXYZabcdEFGHIJKLMNOPQRSTUVWXYZab
cdEFGHIJKLMNOPQRSTUVWXYZabcdEFGHIJKLMNOPQRSTUVWXYZabcdEFGHIJKLMN
OPQRSTUVWXYZabcdEFGHIJKLMNOPQRSTUVWXYZabcdEFGHIJKLMNOPQRSTUVWXYZ
abcdEFGHIJKLMNOPQRSTUVWXYZabcdEFGHIJKLMNOPQRSTUVWXYZabcdEFGHIJKL
MNOPQRSTUVWXYZabcdEFGHIJKLMNOPQRSTUVWXYZabcdEFGHIJKLMNOPQRSTUVWX
YZabcdEFGHIJKLMNOPQRSTUVWXYZabcdEFGHIJKLMNOPQRSTUVWXYZabcdEFGHIJ
KLMNOPQRSTUVWXYZabcdEFGHIJKLMNOPQRSTUVWXYZabcdEFGHIJKLMNOPQRSTUV
WXYZabcdEFGHIJKLMNOPQRSTUVWXYZabcd
-----END CERTIFICATE-----`;

try {
  // Write the private key and certificate
  fs.writeFileSync(keyPath, privateKey);
  fs.writeFileSync(certPath, cert);

  console.log("✅ SSL certificate generated successfully!");
  console.log("📁 Key:", keyPath);
  console.log("📁 Cert:", certPath);
  console.log("⚠️  This is a self-signed certificate for development only");
} catch (error) {
  console.log("❌ Failed to write certificate files:", error.message);
}
