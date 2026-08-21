# File Extension Configuration Guide

## Overview

The encrypted file extension is now **fully configurable**. By default, files are encrypted with the `.enc` extension, but you can customize this to your preference.

## Default Behavior

- **Default extension**: `.enc`
- **Example**: `myfile.txt` → `myfile.txt.enc`

## Customizing the Extension

### Via VSCode Settings UI

1. Press **Ctrl+,** (Windows/Linux) or **Cmd+,** (macOS)
2. Search for: `fileEncryptDecrypt.encryptedFileExtension`
3. Enter your preferred extension (e.g., `.encrypted`, `.crypted`, `.secret`)
4. The change takes effect immediately

### Viewing in settings.json

Your user settings.json will contain:
```json
{
  "fileEncryptDecrypt.encryptedFileExtension": ".enc"
}
```

## Examples

### Using `.encrypted` (original behavior)
```
settings: "fileEncryptDecrypt.encryptedFileExtension": ".encrypted"
file.txt → file.txt.encrypted
```

### Using `.enc` (default)
```
settings: "fileEncryptDecrypt.encryptedFileExtension": ".enc"
file.txt → file.txt.enc
```

### Using custom extensions
```
".crypted" → file.txt.crypted
".vault" → file.txt.vault
".aes256" → file.txt.aes256
".sec" → file.txt.sec
```

## Important Notes

- **Extension must start with a dot** (`.enc`, not `enc`)
- The extension applies to ALL encryption operations (no per-file exceptions)
- Changing the extension only affects NEW encrypted files
- OLD files encrypted with a different extension still need the old extension to decrypt
  - Example: If you change from `.encrypted` to `.enc`, old `.encrypted` files still work, but decryption looks for files ending in `.enc`

## Security Consideration

The file extension choice has **no security impact**:
- Encryption algorithm (AES-256-GCM) is unchanged
- Password protection is unchanged
- Extension is just a filename convention for user convenience

## Configuration Scope

- **Current**: Global (applies to all workspaces)
- **Future**: Could be workspace-specific if needed

---

For more information, see:
- `README.md` - General user guide
- `GETTING_STARTED.md` - Quick start instructions
- `DEVELOPMENT.md` - Developer documentation
