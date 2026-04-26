import QRCode from "qrcode";
import { readInputFile } from "./input.js";

async function getInput(options) {
    if (options.file) return readInputFile(options.file);
    return options.args[0];
}

function buildOpts(size, extension) {
    if (!size) return {};
    return extension === ".png" ? { width: size } : { scale: size };
}

async function toTerminal(input) {
    console.log("Creating QRCode, wait...");
    console.log(await QRCode.toString(input, { type: "terminal" }));
}

async function toFile(input, opts, extension) {
    if (extension === ".png") return QRCode.toDataURL(input, opts);
    return QRCode.toString(input, { ...opts, type: "svg" });
}

export async function generateQRCode(options) {
    const { output, both, parsedSize, extension } = options;

    let input;
    try {
        input = await getInput(options);
    } catch (e) {
        console.error(
            `Error trying to read the file -> ${e.message} | ${e.cause.message}`
        );
        process.exit(1);
    }

    try {
        if (both || !output) await toTerminal(input);
        if (!output) return;
        const opts = buildOpts(parsedSize, extension);
        return await toFile(input, opts, extension);
    } catch (e) {
        console.error(`Error generating QR code -> ${e.message}`);
        process.exit(1);
    }
}
