import * as vscode from 'vscode';
import { PasswordManager } from '../utils/passwordManager';

export async function managePasswords(context: vscode.ExtensionContext): Promise<void> {
	try {
		const passwordManager = new PasswordManager(context.secrets);
		await passwordManager.managePasswords();
	} catch (error) {
		const errorMessage = error instanceof Error ? error.message : 'Unknown error';
		vscode.window.showErrorMessage(`Password management failed: ${errorMessage}`);
		console.error('Password management error:', error);
	}
}
