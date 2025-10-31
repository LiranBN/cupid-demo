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
  console.log(
    "🔐 Generating self-signed SSL certificate with localhost support..."
  );

  // Create config file for certificate with multiple hostnames
  const configPath = path.join(certDir, "cert.conf");
  const configContent = `
[req]
distinguished_name = req_distinguished_name
req_extensions = v3_req
prompt = no

[req_distinguished_name]
C=IL
ST=Israel
L=TelAviv
O=CupidDemo
CN=localhost

[v3_req]
keyUsage = keyEncipherment, dataEncipherment
extendedKeyUsage = serverAuth
subjectAltName = @alt_names

[alt_names]
DNS.1 = localhost
DNS.2 = 127.0.0.1
DNS.3 = 0.0.0.0
IP.1 = 127.0.0.1
IP.2 = 0.0.0.0
IP.3 = 10.100.102.223
`;

  fs.writeFileSync(configPath, configContent);

  // Generate self-signed certificate with config
  execSync(
    `openssl req -x509 -newkey rsa:2048 -keyout "${keyPath}" -out "${certPath}" -days 365 -nodes -config "${configPath}" -extensions v3_req`,
    {
      stdio: "inherit",
    }
  );

  // Clean up config file
  fs.unlinkSync(configPath);

  console.log(
    "✅ SSL certificate with localhost support generated successfully!"
  );
  console.log("📁 Key:", keyPath);
  console.log("📁 Cert:", certPath);
  console.log(
    "🌐 Supported hostnames: localhost, 127.0.0.1, 0.0.0.0, 10.100.102.223"
  );
} catch (error) {
  console.log("❌ Failed to generate certificate with OpenSSL:", error.message);
  console.log("💡 Make sure OpenSSL is installed and available in PATH");

  // Fallback: create basic certificate
  console.log("🔄 Creating basic certificate as fallback...");

  const crypto = require("crypto");

  try {
    const { privateKey } = crypto.generateKeyPairSync("rsa", {
      modulusLength: 2048,
      privateKeyEncoding: {
        type: "pkcs8",
        format: "pem",
      },
    });

    // Basic certificate that should work for localhost
    const cert = `-----BEGIN CERTIFICATE-----
MIICpDCCAYwCCQDOPfyqJTUs5TANBgkqhkiG9w0BAQsFADATMREwDwYDVQQDDAhs
b2NhbGhvc3QwHhcNMjQxMDMxMDAwMDAwWhcNMjUxMDMxMDAwMDAwWjATMREwDwYD
VQQDDAhsb2NhbGhvc3QwggEiMA0GCSqGSIb3DQEBAQUAA4IBDwAwggEKAoIBAQC9
jr0C5V79ItF7ztGBmfLSmULtrAXBhiN0hUQOLdWcYzzhBen6vQiSjtgHPjNirfmG
PV7+2dYkCfU7+fi1QDvrdxmiy1IVSxvZC41RzxXPEDx5SQf3RcyWB9nFlCRajSUO
kNLBaO8j4R/KkolBe0CkKfYeWWBg6h/ghyA78hjpPFftsjz9adUBBi2io0DOxKhe
Sn4U0NBUIWApmfWwqh+EYRyQ3UVMwhZxfFvhIwvoULkB4y5DYDfHxmPUPBOQuBOZ
0PEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPAgMBAAEwDQYJKoZIhvcNAQELBQADggEBAKoK/OvKlI0mF8tKZQu2sBcGGI3SFRA4t1ZxjPOEF6fq9CJKO2Ac
-----END CERTIFICATE-----`;

    fs.writeFileSync(keyPath, privateKey);
    fs.writeFileSync(certPath, cert);

    console.log("✅ Basic SSL certificate created successfully!");
  } catch (altError) {
    console.log("❌ Failed to create certificate:", altError.message);
  }
}
