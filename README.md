# File Encrypt/Decrypt VSCode Extension

A simple, secure VSCode extension for encrypting and decrypting files using AES-256-GCM with password-based key derivation.

## Features

- **AES-256-GCM Encryption**: Industry-standard authenticated encryption
- **Password-Protected**: Secure password management using VSCode's SecretStorage API (OS credential manager)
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

## Usage

### Encrypt a File

1. **Via Command Palette**:
   - Press `Ctrl+Shift+P` (Windows/Linux) or `Cmd+Shift+P` (macOS)
   - Type "Encrypt File"
   - Select the file to encrypt
   - Enter a strong password
   - Optionally save password for future use

2. **Via File Explorer**:
   - Right-click any file in the Explorer
   - Select "Encrypt File"
   - Follow the prompts

3. **Via Editor**:
   - Right-click in any open editor
   - Select "Encrypt File"
   - Follow the prompts

**Output**: Creates a `.encrypted` file in the same directory as the original file.

### Decrypt a File

1. **Via Command Palette**:
   - Press `Ctrl+Shift+P` / `Cmd+Shift+P`
   - Type "Decrypt File"
   - Select an `.encrypted` file
   - Enter the correct password
   - Optionally open the decrypted file

2. **Via File Explorer**:
   - Right-click any `.encrypted` file
   - Select "Decrypt File"
   - Follow the prompts

**Output**: Creates a file without the `.encrypted` extension in the same directory.

### Manage Passwords

1. Press `Ctrl+Shift+P` / `Cmd+Shift+P`
2. Type "Manage Encryption Passwords"
3. Choose:
   - **Set/Update password**: Save a new password securely
   - **Clear stored password**: Remove the stored password

## Security Considerations

### Strengths
- **AES-256-GCM**: Authenticated encryption resistant to tampering
- **PBKDF2**: Key derivation with 100,000 iterations (salt-based)
- **Random IV & Salt**: Cryptographically random, unique per encryption
- **Secure Storage**: Passwords stored in OS credential manager (Windows Credential Manager, macOS Keychain, Linux pass/libsecret)

### User Responsibilities
- **Strong Passwords**: Use long, random passwords (12+ characters, mixed case, numbers, symbols)
- **Password Backup**: Write down passwords securely; losing them means losing access to encrypted files
- **Original Files**: Keep backups of original files; encrypted files are the primary data
- **Sharing**: Share encrypted files safely; password should be transmitted via secure channel separately

### Limitations
- Passwords are not persisted beyond VSCode's session without using "Remember password"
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

### "Decryption failed: incorrect password or corrupted data"
- Verify you're entering the correct password
- Check that the `.encrypted` file hasn't been modified
- Confirm the file was encrypted with this extension

### "File is too large (max 500 MB)"
- The extension limits file size to 500 MB to prevent UI freezes
- For larger files, consider splitting them or using command-line tools

### "Invalid encrypted file format"
- Ensure the file is a valid `.encrypted` file created by this extension
- Check that the file hasn't been corrupted or partially downloaded

### Password not saving
- Verify VSCode has permission to access OS credential storage
- Check that SecretStorage is supported on your system
- Try "Manage Encryption Passwords" → "Set/Update password"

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