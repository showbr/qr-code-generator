import fs from "fs/promises";
import { dirname } from "node:path";

export async function saveQRCode(file, outputPath) {
    try {
        await fs.mkdir(dirname(outputPath), { recursive: true });
        let buffer = file;
        if (file.startsWith("data:image/png;base64,")) {
            const slicedFile = file.slice("data:image/png;base64,".length);
            buffer = Buffer.from(slicedFile, "base64");
        }
        await fs.writeFile(outputPath, buffer);
    } catch (e) {
        console.error(`Error trying to create the QRCode file -> ${e.message}`);
        process.exit(1);
    }
}
