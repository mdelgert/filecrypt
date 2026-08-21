# Development Guide

This guide explains how to set up, build, test, and publish the File Encrypt/Decrypt VSCode extension.

## Prerequisites

- Node.js 18+ ([download](https://nodejs.org/))
- VSCode 1.90.0+ ([download](https://code.visualstudio.com/))
- Git

## Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/yourusername/file-encrypt-decrypt.git
   cd file-encrypt-decrypt
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Build the extension**:
   ```bash
   npm run esbuild
   ```

## Development Workflow

### Watch Mode (Live Recompilation)

For interactive development with automatic recompilation:

```bash
npm run esbuild-watch
```

Then in VSCode:
1. Press `F5` or go to Run → Start Debugging
2. A new VSCode window opens with the extension loaded
3. Changes to TypeScript files are automatically compiled

### Linting

Check for code style issues:

```bash
npm run lint
```

Fix linting issues automatically:

```bash
npm run lint:fix
```

## Testing

### Run Unit Tests

```bash
npm test
```

This will:
1. Compile TypeScript to JavaScript (`out/` directory)
2. Run Mocha test suite
3. Report results

### Test Coverage

The test suite covers:
- **Encryption/Decryption**: Core encryption logic with various inputs
- **Key Derivation**: PBKDF2 key generation consistency
- **Edge Cases**: Empty files, unicode characters, large files, wrong passwords
- **File Formats**: Serialization and parsing of encrypted data

### Writing Tests

Add tests to `src/test/encryption.test.ts`:

```typescript
test('should do something', () => {
    const result = someFunction();
    assert.strictEqual(result, expectedValue);
});
```

Run `npm test` to verify.

## Building for Release

### Development Build

For testing locally:

```bash
npm run esbuild
```

This creates `dist/extension.js` with source maps for debugging.

### Production Build (Minified)

For publishing to VSCode Marketplace:

```bash
npm run vscode:prepublish
```

This creates a minified `dist/extension.js`.

### Package as VSIX

Create a `.vsix` file for distribution:

```bash
npx vsce package
```

This creates `file-encrypt-decrypt-0.1.0.vsix` in the current directory.

**Note**: You need `vsce` installed globally or locally:
```bash
npm install -g vsce
# or
npx vsce --version
```

## Project Structure

```
file-encrypt-decrypt/
├── src/
│   ├── extension.ts                  # Extension entry point
│   ├── encryption/
│   │   └── encryptor.ts             # AES-256-GCM encryption logic
│   ├── commands/
│   │   ├── encryptCommand.ts        # "Encrypt File" command
│   │   ├── decryptCommand.ts        # "Decrypt File" command
│   │   └── passwordManager.ts       # "Manage Passwords" command
│   ├── utils/
│   │   ├── passwordManager.ts       # VSCode SecretStorage integration
│   │   └── fileHandler.ts           # File I/O utilities
│   └── test/
│       ├── encryption.test.ts       # Unit tests
│       └── runTest.ts               # Test runner
├── dist/                             # Compiled extension (generated)
├── out/                              # Compiled tests (generated)
├── package.json
├── tsconfig.json
├── .eslintrc.json
├── README.md                         # User guide
├── DEVELOPMENT.md                    # This file
└── LICENSE
```

## Code Organization

### Encryption Module (`src/encryption/encryptor.ts`)

Core cryptographic operations:
- `deriveKey()`: PBKDF2 key derivation
- `encrypt()`: AES-256-GCM encryption
- `decrypt()`: AES-256-GCM decryption
- `serializeEncryptedData()`: JSON serialization
- `parseEncryptedData()`: JSON parsing and validation

**Key Design**:
- Uses Node.js built-in `crypto` module (no external dependencies)
- PBKDF2 with 100,000 iterations for key derivation
- Random 32-byte salt and 16-byte IV for each encryption
- Authenticated encryption (GCM mode) prevents tampering

### Commands Module (`src/commands/`)

VSCode command handlers:
- `encryptCommand.ts`: File encryption workflow
- `decryptCommand.ts`: File decryption workflow
- `passwordManager.ts`: Password management commands

**Features**:
- Progress notifications
- File existence checks and overwrite confirmation
- Error handling with user-friendly messages
- Optional file opening after decryption

### Utils Module (`src/utils/`)

Utilities and integrations:
- `passwordManager.ts`: VSCode SecretStorage API wrapper
- `fileHandler.ts`: File I/O and path utilities

**Password Management**:
- Uses VSCode's `SecretStorage` API for secure storage
- Passwords stored in OS credential manager:
  - Windows: Credential Manager
  - macOS: Keychain
  - Linux: pass or libsecret

## Debugging

### VSCode Debugger

1. Set breakpoints in the code (click line number)
2. Press `F5` or Run → Start Debugging
3. A new VSCode instance opens with the extension
4. Breakpoints are hit when commands are executed

### Console Logging

```typescript
console.log('Debug message:', value);
console.error('Error message:', error);
```

Output appears in VSCode's Debug Console (Debug tab).

### Debugging Tests

Add breakpoints to test files and run:

```bash
npm test
```

The test runner will pause at breakpoints.

## Performance Considerations

### Encryption Performance

- **Small files (<10 MB)**: Instant
- **Medium files (10-100 MB)**: Few seconds
- **Large files (100-500 MB)**: May take 10-30 seconds

### UI Responsiveness

- Files larger than 500 MB are rejected to prevent UI freeze
- Consider streaming encryption for future versions
- Progress notifications provide feedback during operations

## Security Checklist

Before publishing:

- [ ] Code review completed
- [ ] Security audit performed
- [ ] All tests passing
- [ ] No secrets in code
- [ ] Linting passes
- [ ] Documentation updated

## Publishing to Marketplace

Requires a [Microsoft publisher account](https://marketplace.visualstudio.com/).

1. Create account and verify email
2. Create Personal Access Token (PAT) in Azure DevOps
3. Install vsce: `npm install -g vsce`
4. Create `$HOME/.vsce` with your token:
   ```
   your-token
   ```
5. Publish:
   ```bash
   vsce publish
   ```

## Troubleshooting Development

### Build errors
- Clear `dist/` and `out/` directories: `rm -rf dist out` (Unix) or `rmdir /s dist out` (Windows)
- Reinstall dependencies: `rm -rf node_modules package-lock.json && npm install`
- Check Node.js version: `node --version` (should be 18+)

### Tests not running
- Compile tests: `npm run compile-tests`
- Check `out/test/` directory exists
- Verify Mocha is installed: `npm list mocha`

### Extension not loading
- Check `F1` → Developer: Reload Window
- Verify no TypeScript errors: `npm run lint`
- Check extension logs: View → Output → (Extension Host)

## Contributing

1. Create a feature branch: `git checkout -b feature/my-feature`
2. Make changes and commit: `git commit -am 'Add my feature'`
3. Push: `git push origin feature/my-feature`
4. Create Pull Request on GitHub

## License

See LICENSE file.
