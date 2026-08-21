import * as vscode from 'vscode';
import * as path from 'path';
import { encrypt, serializeEncryptedData } from '../encryption/encryptor';
import { PasswordManager } from '../utils/passwordManager';
import {
	getFilePath,
	readFile,
	writeFile,
	getEncryptedFilePath,
	confirmOperation,
	isFileSizeReasonable,
	fileExists,
} from '../utils/fileHandler';

export async function encryptFile(_context: vscode.ExtensionContext): Promise<void> {
	try {
		// Show progress
		await vscode.window.withProgress(
			{
				location: vscode.ProgressLocation.Notification,
				title: 'Encrypting file...',
				cancellable: false,
			},
			async (progress) => {
				progress.report({ increment: 0 });

				// Get file path
				const filePath = await getFilePath();
				if (!filePath) {
					return;
				}

				progress.report({ increment: 20 });

				// Check file size
				if (!isFileSizeReasonable(filePath)) {
					vscode.window.showErrorMessage('File is too large (max 500 MB)');
					return;
				}

				// Get encrypted file path
				const encryptedFilePath = getEncryptedFilePath(filePath);

				// Check if encrypted file already exists
				if (fileExists(encryptedFilePath)) {
					const overwrite = await confirmOperation(
						`File ${path.basename(encryptedFilePath)} already exists. Overwrite?`
					);
					if (!overwrite) {
						return;
					}
				}

				progress.report({ increment: 30 });

				// Get password from settings
				const config = vscode.workspace.getConfiguration('fileEncryptDecrypt');
				const passwordManager = new PasswordManager(config);
				const password = await passwordManager.getPassword();

				// If no password in settings, prompt user to set one
				if (!password) {
					vscode.window.showWarningMessage('No encryption password set. Use "Manage Encryption Password" command to set one.');
					return;
				}

				progress.report({ increment: 50 });

				// Read file
				const plaintext = await readFile(filePath);

				// Encrypt
				const encrypted = encrypt(plaintext, password);
				const encryptedJson = serializeEncryptedData(encrypted);

				// Write encrypted file
				await writeFile(encryptedFilePath, encryptedJson);

				progress.report({ increment: 100 });

				vscode.window.showInformationMessage(
					`File encrypted successfully: ${path.basename(encryptedFilePath)}`
				);
			}
		);
	} catch (error) {
		const errorMessage = error instanceof Error ? error.message : 'Unknown error';
		vscode.window.showErrorMessage(`Encryption failed: ${errorMessage}`);
		console.error('Encryption error:', error);
	}
}
