import * as vscode from 'vscode';
import * as path from 'path';
import { decrypt, parseEncryptedData } from '../encryption/encryptor';
import { PasswordManager } from '../utils/passwordManager';
import { getConfig } from '../utils/config';
import {
	getFilePath,
	readFile,
	writeFile,
	getDecryptedFilePath,
	confirmOperation,
	fileExists,
} from '../utils/fileHandler';

export async function decryptFile(_context: vscode.ExtensionContext): Promise<void> {
	try {
		// Show progress
		await vscode.window.withProgress(
			{
				location: vscode.ProgressLocation.Notification,
				title: 'Decrypting file...',
				cancellable: false,
			},
			async (progress) => {
				progress.report({ increment: 0 });

				// Get file path
				const filePath = await getFilePath();
				if (!filePath) {
					return;
				}

				// Check if file has encrypted extension
				const ext = getConfig().getEncryptedFileExtension();
				if (!filePath.endsWith(ext)) {
					vscode.window.showErrorMessage(`File must have ${ext} extension`);
					return;
				}

				progress.report({ increment: 20 });

				// Get decrypted file path
				const decryptedFilePath = getDecryptedFilePath(filePath);

				// Check if decrypted file already exists
				if (fileExists(decryptedFilePath)) {
					const overwrite = await confirmOperation(
						`File ${path.basename(decryptedFilePath)} already exists. Overwrite?`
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

				// Read encrypted file
				const encryptedJson = await readFile(filePath);

				// Parse encrypted data
				let encryptedData;
				try {
					encryptedData = parseEncryptedData(encryptedJson);
				} catch (error) {
					throw new Error('Invalid encrypted file format');
				}

				progress.report({ increment: 70 });

				// Decrypt
				const plaintext = decrypt(encryptedData, password);

				// Write decrypted file
				await writeFile(decryptedFilePath, plaintext);

				progress.report({ increment: 100 });

				vscode.window.showInformationMessage(
					`File decrypted successfully: ${path.basename(decryptedFilePath)}`
				);

				// Optionally open decrypted file
				const openFile = await vscode.window.showQuickPick(
					['Yes', 'No'],
					{
						title: 'Open decrypted file?',
						canPickMany: false,
					}
				);

				if (openFile === 'Yes') {
					const document = await vscode.workspace.openTextDocument(decryptedFilePath);
					await vscode.window.showTextDocument(document);
				}
			}
		);
	} catch (error) {
		const errorMessage = error instanceof Error ? error.message : 'Unknown error';
		vscode.window.showErrorMessage(`Decryption failed: ${errorMessage}`);
		console.error('Decryption error:', error);
	}
}
