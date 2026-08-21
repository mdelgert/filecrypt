# Getting Started with File Encrypt/Decrypt Extension

## TL;DR (Quick Start)

```bash
# 1. Build the extension
npm run esbuild

# 2. Launch in VSCode (press F5)
# This opens a new VSCode window with the extension loaded

# 3. Set password
# Ctrl+Shift+P → "Manage Encryption Password" → Enter password

# 4. Test it
# Right-click any file → "Encrypt File"
# Right-click encrypted file → "Decrypt File"
```

---

## Step 1: Prerequisites

- ✅ VSCode installed (version 1.90.0 or later)
- ✅ Node.js 18+ installed (`node --version`)
- ✅ Repository cloned locally
- ✅ Dependencies installed (`npm install` - already done)

## Step 2: Build the Extension

```bash
npm run esbuild
```

This creates `dist/extension.js` (13.9 KB bundled).

## Step 3: Launch Debug Mode

In VSCode, with this repository folder open:

1. Press **F5** (or go to Debug → Start Debugging)
2. A new VSCode window opens with the extension loaded
3. You should see a notification or can open Command Palette

## Step 4: Set Encryption Password

1. Press **Ctrl+Shift+P** (Windows/Linux) or **Cmd+Shift+P** (Mac)
2. Type: `Manage Encryption Password`
3. Press Enter
4. Select: `Set/Update password`
5. Enter a strong password (e.g., `MySecurePass123!`)
6. Confirm

**Verify it saved**:
- Press Ctrl+, (Windows/Linux) or Cmd+, (Mac)
- Search for: `fileEncryptDecrypt`
- You should see your password listed

## Step 5: Test Encryption

1. Create a test file `test.txt` with content `Hello World`
2. Right-click the file in Explorer
3. Click "Encrypt File"
4. Wait for success notification
5. You should see `test.txt.encrypted` (JSON file with encrypted data)

## Step 6: Test Decryption

1. Right-click `test.txt.encrypted`
2. Click "Decrypt File"
3. Wait for success notification
4. You should see `test.txt.decrypted` with content `Hello World`

## Step 7: Verify It Works

Check that:
- ✅ `test.txt.encrypted` was created
- ✅ `test.txt.decrypted` has original content
- ✅ No password prompts appeared
- ✅ Password appears in settings (Ctrl+,)

---

## Where Is My Password Saved?

**Windows**:
```
C:\Users\<YourUsername>\AppData\Roaming\Code\User\settings.json
```

**macOS**:
```
~/Library/Application Support/Code/User/settings.json
```

**Linux**:
```
~/.config/Code/User/settings.json
```

Inside settings.json:
```json
{
  "fileEncryptDecrypt.password": "your_password_here"
}
```

---

## Commands Available

| Command | Shortcut | What It Does |
|---------|----------|--------------|
| Encrypt File | Right-click file | Encrypts a file to `.encrypted` format |
| Decrypt File | Right-click `.encrypted` | Decrypts back to original content |
| Manage Encryption Password | Ctrl+Shift+P | Set or clear password in settings |

---

## Keyboard Shortcuts

- **Ctrl+Shift+P** (Windows/Linux) - Open Command Palette
- **Cmd+Shift+P** (macOS) - Open Command Palette
- **Ctrl+,** (Windows/Linux) - Open Settings
- **Cmd+,** (macOS) - Open Settings
- **F5** - Start debugging

---

## Troubleshooting

### Extension doesn't load
- Make sure `npm run esbuild` was run first
- Check Debug Console for errors (View → Debug Console)
- Reload (Ctrl+R in debug window)

### "No encryption password set" error
- Run "Manage Encryption Password" command
- Select "Set/Update password"
- Enter a password and confirm

### "Decryption failed" error
- Check that password in settings matches the one used to encrypt
- Verify file wasn't corrupted or modified

### Can't find settings.json
- Press Ctrl+, → Search "fileEncryptDecrypt.password"
- Or manually navigate to path listed above

### Password appearing in plaintext?
- Yes, that's expected! The password is stored in settings.json in plaintext
- This is a trade-off for no-prompt behavior and simplicity
- Protect your machine access

---

## What's Encrypted?

The extension uses **AES-256-GCM** encryption:

- **File**: `test.txt` → `test.txt.encrypted`
- **Format**: JSON (human-readable)
- **Includes**: Version, salt, IV, ciphertext, auth tag
- **Security**: Authenticated encryption (detects tampering)

Example encrypted file:
```json
{
  "version": 1,
  "salt": "base64-encoded-32-byte-salt",
  "iv": "base64-encoded-16-byte-iv",
  "ciphertext": "base64-encoded-encrypted-data",
  "authTag": "base64-encoded-16-byte-auth-tag"
}
```

---

## Testing Checklist

- [ ] VSCode opens with F5
- [ ] "Manage Encryption Password" command appears
- [ ] Password saves to settings
- [ ] Can encrypt a test file
- [ ] Can decrypt the encrypted file
- [ ] Decrypted content matches original
- [ ] No password prompts during operations
- [ ] Wrong password is rejected

---

## Next Steps

### After Successful Testing

1. **Share with others**:
   - Share this GitHub repository
   - Or package as `.vsix` file

2. **Package for distribution**:
   ```bash
   npm run vscode:prepublish
   npm install -g @vscode/vsce
   vsce package
   ```

3. **Publish to marketplace** (optional):
   - Create publisher account
   - Follow https://code.visualstudio.com/api/working-with-extensions/publishing-extension

### For Development

- See `DEVELOPMENT.md` for dev setup
- See `TESTING.md` for detailed testing procedures
- See `FINAL_STATUS.md` for complete implementation overview

---

## Common Questions

**Q: Why is my password in plaintext?**
A: You requested no-prompt behavior, which requires accessible password storage. This is a security trade-off for convenience.

**Q: Can I use different passwords for different files?**
A: Currently no, single password per VSCode instance. Future versions could support per-file passwords.

**Q: What if I forget my password?**
A: There's no recovery mechanism. Keep encrypted files and original files backed up.

**Q: Is this secure?**
A: Yes, AES-256-GCM is industry-standard encryption. The password is the only security boundary.

**Q: Can I encrypt large files?**
A: Yes, but files >500MB may cause brief UI freeze.

---

## Support

- **Issue**: Extension won't load → Check Debug Console (View → Debug Console)
- **Issue**: Password not saving → Verify configuration in package.json
- **Issue**: Can't decrypt → Check password in settings (Ctrl+,)
- **Issue**: File corrupted → Keep original backups, encryption can't recover damaged files

---

**You're all set!** 🚀

Press **F5** to start testing the extension.
