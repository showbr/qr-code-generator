import fs from "fs/promises";

export async function readInputFile(filePath) {
    try {
        const content = await fs.readFile(filePath, "utf8");
        return content;
    } catch (e) {
        if (e.code === "ENOENT")
            throw new Error(`File not found ${filePath}`, { cause: e });
        else {
            throw new Error(`Unexpected error happened: ${e.message}`, {
                cause: e,
            });
        }
    }
}
