import * as vscode from 'vscode';
import * as fs from 'fs';
import * as path from 'path';
import { getConfig } from './config';

/**
 * Reads a file from disk
 */
export async function readFile(filePath: string): Promise<string> {
	try {
		const content = fs.readFileSync(filePath, 'utf-8');
		return content;
	} catch (error) {
		throw new Error(`Failed to read file: ${error instanceof Error ? error.message : 'Unknown error'}`);
	}
}

/**
 * Reads a file as binary
 */
export async function readFileAsBuffer(filePath: string): Promise<Buffer> {
	try {
		return fs.readFileSync(filePath);
	} catch (error) {
		throw new Error(`Failed to read file: ${error instanceof Error ? error.message : 'Unknown error'}`);
	}
}

/**
 * Writes content to a file
 */
export async function writeFile(filePath: string, content: string | Buffer): Promise<void> {
	try {
		fs.writeFileSync(filePath, content);
	} catch (error) {
		throw new Error(`Failed to write file: ${error instanceof Error ? error.message : 'Unknown error'}`);
	}
}

/**
 * Gets the encryption file path (appends configured extension)
 */
export function getEncryptedFilePath(originalPath: string): string {
	const ext = getConfig().getEncryptedFileExtension();
	return `${originalPath}${ext}`;
}

/**
 * Gets the decrypted file path (removes configured extension)
 */
export function getDecryptedFilePath(encryptedPath: string): string {
	const ext = getConfig().getEncryptedFileExtension();
	if (!encryptedPath.endsWith(ext)) {
		throw new Error(`File does not have ${ext} extension`);
	}
	return encryptedPath.slice(0, -ext.length);
}

/**
 * Checks if a file exists
 */
export function fileExists(filePath: string): boolean {
	return fs.existsSync(filePath);
}

/**
 * Shows file picker dialog
 */
export async function pickFile(options?: { title?: string; canSelectMany?: boolean }): Promise<vscode.Uri[] | undefined> {
	return vscode.window.showOpenDialog({
		canSelectFiles: true,
		canSelectFolders: false,
		canSelectMany: options?.canSelectMany ?? false,
		title: options?.title ?? 'Select a file',
	});
}

/**
 * Gets the file path from the current editor or file picker
 */
export async function getFilePath(): Promise<string | undefined> {
	// Try to get from active editor first
	if (vscode.window.activeTextEditor) {
		return vscode.window.activeTextEditor.document.fileName;
	}

	// Fall back to file picker
	const picked = await pickFile({ title: 'Select file to encrypt/decrypt' });
	if (picked && picked.length > 0) {
		return picked[0].fsPath;
	}

	return undefined;
}

/**
 * Shows a confirmation dialog before file operations
 */
export async function confirmOperation(message: string): Promise<boolean> {
	const result = await vscode.window.showWarningMessage(
		message,
		{ modal: true },
		'Yes',
		'No'
	);
	return result === 'Yes';
}

/**
 * Shows save dialog for encrypted file
 */
export async function showSaveDialog(defaultUri: vscode.Uri, defaultFileName: string): Promise<vscode.Uri | undefined> {
	return vscode.window.showSaveDialog({
		defaultUri: vscode.Uri.file(path.join(defaultUri.fsPath, defaultFileName)),
		filters: { 'All files': ['*'] },
	});
}

/**
 * Deletes a file
 */
export async function deleteFile(filePath: string): Promise<void> {
	try {
		if (fileExists(filePath)) {
			fs.unlinkSync(filePath);
		}
	} catch (error) {
		console.error(`Failed to delete file: ${error}`);
	}
}

/**
 * Gets file size in bytes
 */
export function getFileSize(filePath: string): number {
	try {
		const stats = fs.statSync(filePath);
		return stats.size;
	} catch (error) {
		return 0;
	}
}

/**
 * Checks if file size is reasonable (< 500 MB)
 */
export function isFileSizeReasonable(filePath: string, maxSizeMB = 500): boolean {
	const sizeBytes = getFileSize(filePath);
	const sizeMB = sizeBytes / (1024 * 1024);
	return sizeMB < maxSizeMB;
}
