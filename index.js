import { getOptions } from "./src/cli.js";
import { generateQRCode } from "./src/qrcode.js";
import { saveQRCode } from "./src/output.js";

const options = getOptions();
const file = await generateQRCode(options);
if (file) await saveQRCode(file, options.output);
