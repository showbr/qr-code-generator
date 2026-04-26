# qr-code-generator

A CLI QR code generator that supports terminal output and file export (.png and .svg), built with Node.js.

## Requirements

- Node.js 22+

## Installation

```bash
git clone <repository-url>
cd qr-code-generator
npm install
```

## Usage

```bash
node index.js [input] [options]
```

## Options

| Flag | Description |
|------|-------------|
| `[input]` | Text to encode into a QR code |
| `-f, --file <path>` | Read input from a text file instead of an inline argument |
| `-o, --output <path>` | Save QR code to a file (.png or .svg) |
| `-O, --both` | Print to terminal and save to file (requires --output) |
| `-s, --size <number>` | Size of the QR code (pixels for PNG, scale for SVG) |
| `-h, --help` | Display help message |
| `-V, --version` | Display version number |

If no output is specified, the QR code will be printed to the terminal.

## Examples

```bash
# Print QR code to terminal
node index.js "Hello world"

# Save QR code as PNG
node index.js "Hello world" --output ./hello.png

# Save QR code as SVG
node index.js "Hello world" --output ./hello.svg

# Read input from a file and save as PNG
node index.js --file ./data.txt --output ./code.png

# Print to terminal and save to file
node index.js "Hello" --output ./code.png --both

# Generate a larger QR code
node index.js "Hello world" --output ./hello.png --size 512
```

## Project Structure

```
qr-code-generator/
├── src/
│   ├── cli.js        # Argument parsing and validation
│   ├── input.js      # File reading logic
│   ├── qrcode.js     # QR code generation logic
│   └── output.js     # File writing logic
├── index.js          # Entry point
├── eslint.config.js
├── .prettierrc
├── package.json
└── .gitignore
```