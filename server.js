require("dotenv").config({ quiet: true });

const dns = require("node:dns");

const app = require("./src/app");
const connectDB = require("./src/config/db");

const port = Number(process.env.PORT) || 3000;
const dnsServers = process.env.DNS_SERVERS
    ?.split(",")
    .map((server) => server.trim())
    .filter(Boolean);

if (dnsServers?.length) {
    dns.setServers(dnsServers);
}

async function startServer() {
    await connectDB();

    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });
}

startServer().catch((error) => {
    console.error("Failed to start server:", error.message);
    process.exit(1);
});
