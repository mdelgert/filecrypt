# File Encrypt/Decrypt VSCode Extension

A simple, secure VSCode extension for encrypting and decrypting files using AES-256-GCM with password-based key derivation.

## Features

- **AES-256-GCM Encryption**: Industry-standard authenticated encryption
- **Settings-Based Password**: Store password in VSCode settings.json for automatic use
- **No Prompting**: Encrypt/decrypt files without password prompts when password is configured
- **Configurable File Extension**: Choose your encrypted file extension (default: `.enc`, options: `.encrypted`, `.crypted`, etc.)
- **Simple UI**: Integrated into command palette and file explorer context menu
- **Progress Feedback**: Real-time progress notifications during encrypt/decrypt operations
- **Error Handling**: User-friendly error messages and validation
- **File Flexibility**: Works with any file type (text, binary, etc.)

## Installation

### From VSCode Marketplace
1. Open VSCode
2. Go to Extensions (Ctrl+Shift+X / Cmd+Shift+X)
3. Search for "File Encrypt/Decrypt"
4. Click Install

### From VSIX (Development)
1. Build the extension: `npm run esbuild-base -- --minify`
2. Package: `npx vsce package`
3. Install from VSIX: VSCode → Extensions → "..." → Install from VSIX

## Release and VSIX Lifecycle

### Tag and publish a release VSIX

This repo includes a GitHub Action that builds and attaches a `.vsix` to a GitHub Release when you push a `v*` tag.

1. Ensure `main` contains the release-ready changes.
2. Create and push a version tag:
   - `git tag v0.1.1`
   - `git push origin v0.1.1`
3. On GitHub, open the new release/tag and download the generated `.vsix` from release assets.

You can also run the workflow manually via **Actions → Build VSIX → Run workflow**.

### Install VSIX in VSCode

#### UI method
1. Open VSCode.
2. Go to Extensions (`Ctrl+Shift+X` / `Cmd+Shift+X`).
3. Click `...` (top-right of Extensions panel).
4. Select **Install from VSIX...**.
5. Pick the downloaded `.vsix` file.

#### Command line method
- `code --install-extension .\file-encrypt-decrypt-0.1.1.vsix`

### Uninstall the extension

#### UI method
1. Open Extensions view.
2. Find **File Encrypt/Decrypt**.
3. Click the gear icon.
4. Click **Uninstall**.
5. Reload VSCode if prompted.

#### Command line method
- `code --uninstall-extension filecrypt.file-encrypt-decrypt`

## Usage

### Setup: Configure Encryption Password

**Before you can encrypt or decrypt files, you must set an encryption password:**

1. Press `Ctrl+Shift+P` (Windows/Linux) or `Cmd+Shift+P` (macOS)
2. Type "Manage Encryption Password"
3. Select "Set/Update password"
4. Enter your encryption password
5. Password is saved to your VSCode settings.json (global scope)

### Encrypt a File

Once password is configured:

1. **Via Command Palette**:
   - Press `Ctrl+Shift+P` / `Cmd+Shift+P`
   - Type "Encrypt File"
   - Select the file to encrypt
   - File is encrypted automatically using configured password

2. **Via File Explorer**:
   - Right-click any file in the Explorer
   - Select "Encrypt File"
   - File is encrypted automatically

3. **Via Editor**:
   - Right-click in any open editor
   - Select "Encrypt File"
   - File is encrypted automatically

**Output**: Creates a `.encrypted` file in the same directory as the original file.

### Decrypt a File

Once password is configured:

1. **Via Command Palette**:
   - Press `Ctrl+Shift+P` / `Cmd+Shift+P`
   - Type "Decrypt File"
   - Select an `.encrypted` file
   - File is decrypted automatically using configured password
   - Optionally open the decrypted file in the editor

2. **Via File Explorer**:
   - Right-click any `.encrypted` file
   - Select "Decrypt File"
   - File is decrypted automatically

**Output**: Creates a file without the `.encrypted` extension in the same directory.

### Manage Encryption Password

1. Press `Ctrl+Shift+P` / `Cmd+Shift+P`
2. Type "Manage Encryption Password"
3. Choose:
   - **Set/Update password**: Save/change your encryption password
   - **Clear password**: Remove the password from settings

## Security Considerations

### Strengths
- **AES-256-GCM**: Authenticated encryption resistant to tampering
- **PBKDF2**: Key derivation with 100,000 iterations (salt-based)
- **Random IV & Salt**: Cryptographically random, unique per encryption
- **Settings Storage**: Password stored in VSCode settings.json for easy management

### User Responsibilities
- **Strong Passwords**: Use long, random passwords (12+ characters, mixed case, numbers, symbols)
- **Settings Security**: Protect your VSCode settings.json file and machine access
- **Original Files**: Keep backups of original files; encrypted files are the primary data
- **Sharing**: Share encrypted files safely; password should be transmitted via secure channel separately

### Limitations
- Password is stored in plaintext in settings.json (accessible to anyone with machine access)
- No key recovery mechanism if password is lost
- Large files (>500 MB) may cause temporary UI freeze during encryption

## File Format

Encrypted files are stored as JSON with the following structure:

```json
{
  "version": 1,
  "salt": "base64-encoded-salt",
  "iv": "base64-encoded-initialization-vector",
  "ciphertext": "base64-encoded-encrypted-data",
  "authTag": "base64-encoded-authentication-tag"
}
```

This format is:
- **Human-readable**: Can be inspected in any text editor
- **Portable**: Works across Windows, macOS, Linux
- **Versioned**: Allows future format updates

## Troubleshooting

### "No encryption password set. Use 'Manage Encryption Password' command to set one."
- You must configure a password before encrypting or decrypting files
- Use "Manage Encryption Password" command to set a password
- Password is stored in VSCode settings.json (accessible globally across your workspace)

### "Decryption failed: incorrect password or corrupted data"
- Verify the password in settings matches the one used to encrypt
- Check that the `.encrypted` file hasn't been modified or corrupted
- Confirm the file was encrypted with this extension

### "File is too large (max 500 MB)"
- The extension limits file size to 500 MB to prevent UI freezes
- For larger files, consider splitting them or using command-line tools

### "Invalid encrypted file format"
- Ensure the file is a valid `.encrypted` file created by this extension
- Check that the file hasn't been corrupted or partially downloaded

### Password not saving
- Ensure you're using "Manage Encryption Password" command to set the password
- The password is saved to your VSCode user settings.json (global scope)
- You can view/edit the password in VSCode settings: Press Ctrl+, (Cmd+,), search for "fileEncryptDecrypt"

## Configuration

### Password Setting

The extension stores the encryption password in VSCode settings under the key `fileEncryptDecrypt.password`.

To view or manually edit:
1. Press `Ctrl+,` (Windows/Linux) or `Cmd+,` (macOS) to open Settings
2. Search for "fileEncryptDecrypt.password"
3. You will see the password setting (if configured)

**Note**: The password is stored in plaintext in your local settings.json. Protect your machine access accordingly.

### Encrypted File Extension

The encrypted file extension is configurable via `fileEncryptDecrypt.encryptedFileExtension` setting:

**Default**: `.enc`

**To customize**:
1. Press `Ctrl+,` (Windows/Linux) or `Cmd+,` (macOS)
2. Search for `fileEncryptDecrypt.encryptedFileExtension`
3. Enter your preferred extension (e.g., `.encrypted`, `.crypted`, `.vault`)

**Examples**:
- `.enc` (default) → `file.txt.enc`
- `.encrypted` → `file.txt.encrypted`
- `.crypted` → `file.txt.crypted`

For detailed information, see `FILE_EXTENSION_CONFIG.md`

### Password Scope

- **User Settings** (Default): Password applies to all workspaces on your machine
- **Workspace Settings** (Optional): You can set different passwords per workspace

## Architecture

```
src/
├── extension.ts              # Entry point, command registration
├── encryption/
│   └── encryptor.ts         # AES-256-GCM encryption logic
├── commands/
│   ├── encryptCommand.ts    # "Encrypt File" command
│   ├── decryptCommand.ts    # "Decrypt File" command
│   └── passwordManager.ts   # "Manage Passwords" command
└── utils/
    ├── passwordManager.ts   # VSCode SecretStorage integration
    └── fileHandler.ts       # File I/O operations
```

## Development

### Prerequisites
- Node.js 18+
- npm or yarn
- VSCode 1.90.0+

### Setup
```bash
# Clone the repository
git clone https://github.com/yourusername/file-encrypt-decrypt.git
cd file-encrypt-decrypt

# Install dependencies
npm install

# Build
npm run esbuild

# Watch mode for development
npm run esbuild-watch

# Lint
npm run lint
npm run lint:fix
```

### Testing
```bash
# Run tests
npm test

# Run tests with coverage
npm run test -- --coverage
```

### Building for Release
```bash
# Minified build
npm run vscode:prepublish

# Package as VSIX
npx vsce package
```

## Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/my-feature`)
3. Commit changes (`git commit -am 'Add my feature'`)
4. Push to the branch (`git push origin feature/my-feature`)
5. Create a Pull Request

## License

See LICENSE file for details.

## Disclaimer

This extension is provided "as-is" for educational and general use. While it uses industry-standard encryption algorithms, users are responsible for:
- Choosing strong passwords
- Securely storing passwords
- Backing up important files before encryption
- Understanding the limitations and risks of password-based encryption

**Important**: Lost passwords cannot be recovered. Encrypted files become inaccessible without the correct password.

## Support

For issues, feature requests, or questions:
- Create an issue on GitHub
- Check existing issues for solutions
- Review the troubleshooting section above

## Changelog

### v0.1.0 (Initial Release)
- AES-256-GCM encryption/decryption
- VSCode command palette integration
- File explorer context menu
- Password management with SecretStorage
- Progress notifications
- Cross-platform support (Windows, macOS, Linux)