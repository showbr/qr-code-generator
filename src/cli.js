import { Command } from "commander";
import { extname } from "node:path";

const program = new Command();

program
    .name("qr-code-generator")
    .description("CLI QR Code generator")
    .version("1.0.0");

program
    .argument("[input]", "Text to encode into a QR code")
    .option(
        "-f, --file <path>",
        "Read input from a text file instead of an inline argument"
    )
    .option(
        "-o, --output [path]",
        'Save QR code to a file (.png or .svg). Example: "./qrcodes/qrcode.png"'
    )
    .option(
        "-O, --both",
        "Print to terminal and save to file (requires --output)"
    )
    .option(
        "-s, --size <number>",
        "Size of the QR code (pixels for PNG, scale for SVG)"
    )
    .addHelpText(
        "after",
        `
Examples:
  $ node index.js "Hello world"
  $ node index.js "Hello world" --output ./hello.png
  $ node index.js --file ./data.txt --output ./code.svg
  $ node index.js "Hello" --output ./code.png --both
            `
    )
    .addHelpText(
        "after",
        "If no output is specified, the QR code will be printed to the terminal"
    );

program.parse();

const options = program.opts();
const args = program.args;

function validateInput() {
    if (args.length === 0 && !options.file) {
        console.error(
            "No input provided. Pass a text argument or use -f, --file to read from a file"
        );
        return false;
    }

    if (args.length > 0 && options.file) {
        console.error(
            "Conflicting inputs. Use either a text argument or -f, --file, not both"
        );
        return false;
    }

    if (options.both && !options.output) {
        console.error(
            "The -O, --both flag requires -o, --output to be specified"
        );
        return false;
    }

    return true;
}

function getExtension() {
    if (!options.output || options.output === true) return undefined;

    const extension = extname(options.output);
    if (extension === "") {
        console.error(
            'No file extension provided. Use .png or .svg. (default: "./qrcodes/qrcode.png")'
        );
        return null;
    } else if (![".svg", ".png"].includes(extension)) {
        console.error(
            "File extension not supported! Extensions supported: .png, .svg"
        );
        return null;
    }

    return extension;
}

function parseSize() {
    const size = options.size;
    if (!size) return undefined;

    const raw = size.endsWith("px") ? size.slice(0, -2) : size;
    const parsed = Number(raw);

    if (Number.isNaN(parsed) || parsed <= 0) {
        console.error("Size must be a valid number or pixel count");
        return null;
    }

    return parsed;
}

export function getOptions() {
    if (!validateInput()) process.exit(1);

    const extension = getExtension();
    if (extension === null) process.exit(1);

    const parsedSize = parseSize();
    if (parsedSize === null) process.exit(1);

    return { ...options, args, extension, parsedSize };
}
