
import fs from "node:fs";
import path from "node:path";

const TARGET_IP = process.argv[2];

if (!TARGET_IP) {
    console.error("Usage: node src/find-ip.js <IP_ADDRESS>");
    process.exit(1);
}

const ROOT_DIR = process.cwd();

const EXCLUDED_DIRS = new Set([
    "node_modules",
    ".git",
    "dist",
    "build",
    ".next",
    "coverage",
    ".vite"
]);

let filesScanned = 0;
let matchesFound = 0;

function scanDirectory(directory) {
    const entries = fs.readdirSync(directory, {
        withFileTypes: true
    });

    for (const entry of entries) {
        const fullPath = path.join(directory, entry.name);

        if (entry.isDirectory()) {
            if (!EXCLUDED_DIRS.has(entry.name)) {
                scanDirectory(fullPath);
            }
            continue;
        }

        if (!entry.isFile()) continue;

        try {
            const content = fs.readFileSync(fullPath);

            // Skip binary files
            if (content.includes(0)) continue;

            filesScanned++;

            const lines = content.toString("utf8").split(/\r?\n/);

            lines.forEach((line, index) => {
                if (line.includes(TARGET_IP)) {
                    matchesFound++;

                    console.log(
                        `\n[FOUND] ${path.relative(ROOT_DIR, fullPath)}:${index + 1}`
                    );

                    console.log(`  ${line.trim()}`);
                }
            });
        } catch (error) {
            console.error(`Cannot read: ${fullPath}`);
        }
    }
}

console.log(`Searching for: ${TARGET_IP}\n`);

scanDirectory(ROOT_DIR);

console.log("\n----------------------------");
console.log(`Files scanned: ${filesScanned}`);
console.log(`Matches found: ${matchesFound}`);
console.log("----------------------------");
