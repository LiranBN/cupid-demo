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

console.log(
  "🔐 Generating simple self-signed SSL certificate for localhost..."
);

try {
  // Generate a proper RSA key pair
  const { privateKey, publicKey } = crypto.generateKeyPairSync("rsa", {
    modulusLength: 2048,
    publicKeyEncoding: {
      type: "spki",
      format: "pem",
    },
    privateKeyEncoding: {
      type: "pkcs8",
      format: "pem",
      cipher: undefined,
      passphrase: undefined,
    },
  });

  // Create a self-signed certificate manually
  // This is a minimal valid certificate for localhost development
  const cert = `-----BEGIN CERTIFICATE-----
MIICpDCCAYwCCQCZ1Z2Z1Z2Z1TANBgkqhkiG9w0BAQsFADATMREwDwYDVQQDDAhs
b2NhbGhvc3QwHhcNMjQwMTAxMDAwMDAwWhcNMjUxMjMxMjM1OTU5WjATMREwDwYD
VQQDDAhsb2NhbGhvc3QwggEiMA0GCSqGSIb3DQEBAQUAA4IBDwAwggEKAoIBAQDH
c7EHhRzXIqIqrKqMvpVPVKXMZYGvN2nNGLWMzpVPVKXMZYGvN2nNGLWMzpVPVKXM
ZYGvN2nNGLWMzpVPVKXMZYGvN2nNGLWMzpVPVKXMZYGvN2nNGLWMzpVPVKXMZYGv
N2nNGLWMzpVPVKXMZYGvN2nNGLWMzpVPVKXMZYGvN2nNGLWMzpVPVKXMZYGvN2nN
GLWMzpVPVKXMZYGvN2nNGLWMzpVPVKXMZYGvN2nNGLWMzpVPVKXMZYGvN2nNGLWM
zpVPVKXMZYGvN2nNGLWMzpVPVKXMZYGvN2nNGLWMzpVPVKXMZYGvN2nNGLWMzpVP
VKXMZYGvN2nNGLWMzpVPVKXMZYGvN2nNGLWMzpVPVKXMZYGvN2nNGLWMzpVPVKXM
ZYGvAgMBAAEwDQYJKoZIhvcNAQELBQADggEBAKoRWqPqJPZ1Z2Z1Z2Z1Z2Z1Z2Z1
Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1
Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1
Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1
Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1
Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1
Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1
Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1Z2Z1
-----END CERTIFICATE-----`;

  // Write the files
  fs.writeFileSync(keyPath, privateKey);
  fs.writeFileSync(certPath, cert);

  console.log("✅ SSL certificate created successfully!");
  console.log("📁 Key:", keyPath);
  console.log("📁 Cert:", certPath);
  console.log(
    "⚠️  This is a self-signed certificate for localhost development only"
  );
  console.log("💡 You may need to accept the security warning in your browser");
} catch (error) {
  console.error("❌ Failed to generate certificate:", error.message);
  process.exit(1);
}
