import * as vscode from 'vscode';
import { PasswordManager } from '../utils/passwordManager';

export async function managePasswords(): Promise<void> {
	try {
		const config = vscode.workspace.getConfiguration('fileEncryptDecrypt');
		const passwordManager = new PasswordManager(config);
		await passwordManager.managePasswords();
	} catch (error) {
		const errorMessage = error instanceof Error ? error.message : 'Unknown error';
		vscode.window.showErrorMessage(`Password management failed: ${errorMessage}`);
		console.error('Password management error:', error);
	}
}
