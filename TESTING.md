# Testing Guide: File Encrypt/Decrypt Extension

## Prerequisites
- VSCode installed
- Node.js 18+ installed
- This repository cloned locally

## Quick Start Testing (5 minutes)

### Step 1: Launch the Extension in Debug Mode
```bash
# From repository root
npm install  # (if needed)
npm run esbuild  # Build the extension
```

Then in VSCode:
1. Press `F5` (or Debug → Start Debugging)
2. A new VSCode window opens with the extension loaded
3. You should see "File Encrypt/Decrypt" in the Command Palette

### Step 2: Set Encryption Password
1. Press `Ctrl+Shift+P` (Windows/Linux) or `Cmd+Shift+P` (macOS)
2. Type: `Manage Encryption Password`
3. Select "Set/Update password"
4. Enter a test password (e.g., `TestPassword123!`)
5. Confirm the password is saved

**Verification**: 
- Check VSCode settings: `Ctrl+,` → Search `fileEncryptDecrypt.password`
- You should see your password listed

### Step 3: Test Encryption
1. Create a test file: `test.txt` with content `Hello World`
2. Right-click the file in Explorer
3. Select "Encrypt File"
4. Wait for success notification
5. Verify `test.txt.encrypted` file is created

**Expected Result**:
- `test.txt.encrypted` is a JSON file with encrypted data
- Original `test.txt` is unchanged (file stays as-is)

### Step 4: Test Decryption
1. Right-click `test.txt.encrypted`
2. Select "Decrypt File"
3. Wait for success notification
4. Verify `test.txt.decrypted` file is created with original content

**Expected Result**:
- `test.txt.decrypted` contains `Hello World`
- Decryption works without any password prompt

### Step 5: Test Wrong Password
1. Change the password: `Manage Encryption Password` → Set to `WrongPassword123!`
2. Try to decrypt `test.txt.encrypted` again
3. Should see error: "Decryption failed: incorrect password or corrupted data"

**Expected Result**:
- Decryption correctly rejects wrong password
- Original encrypted file is not modified

### Step 6: Test Large File
1. Create a large file: `large.txt` (10+ MB)
2. Encrypt it with correct password
3. Decrypt the encrypted file
4. Verify decrypted content matches original

**Expected Result**:
- Large files are handled correctly
- No UI freezing (though operation may take a few seconds)

## What Success Looks Like

✅ **All tests pass when you see:**
- `test.txt.encrypted` created (JSON format)
- `test.txt.decrypted` matches `test.txt` content
- Wrong password rejected with error
- No password prompts during encrypt/decrypt
- Settings show password in `fileEncryptDecrypt.password`
- Large files handled without crashes

## Troubleshooting

### "No encryption password set"
- Run "Manage Encryption Password" → Set password first
- Verify password appears in VSCode settings

### "Decryption failed: incorrect password"
- Verify you're using the SAME password that encrypted the file
- Check VSCode settings for the current password
- If password changed, re-encrypt with new password

### File not found error
- Make sure file path is correct
- Try with absolute paths if relative paths fail
- Check file has read/write permissions

### Extension not loading
- Ensure `npm run esbuild` was run before F5
- Check Debug Console for error messages
- Reload the debug window (Ctrl+R)

## Manual Testing Checklist

- [ ] Debug extension launches (F5)
- [ ] "Manage Encryption Password" command appears
- [ ] Password saves to settings.json
- [ ] Can encrypt a text file
- [ ] Can decrypt the encrypted file
- [ ] Decrypted content matches original
- [ ] Wrong password is rejected
- [ ] No password prompts during encrypt/decrypt
- [ ] Large files work correctly
- [ ] Unicode text is handled correctly
- [ ] Context menu appears on file right-click
- [ ] Commands work from editor context menu

## Cleanup After Testing

```bash
# Delete test files
rm -f test.txt test.txt.encrypted test.txt.decrypted
rm -f large.txt large.txt.encrypted large.txt.decrypted

# Optional: Reset password in settings
# Ctrl+, → Search "fileEncryptDecrypt" → Clear the setting
```

## Next Steps After Successful Testing

1. **Package for Distribution**:
   ```bash
   npm run vscode:prepublish  # Creates production bundle
   # Then use vsce to package as .vsix
   ```

2. **Publish to VSCode Marketplace**:
   - Follow https://code.visualstudio.com/api/working-with-extensions/publishing-extension

3. **Share with Others**:
   - Share `.vsix` file for manual installation
   - Or share GitHub repo link
