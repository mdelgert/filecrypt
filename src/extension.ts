import * as vscode from 'vscode';
import { encryptFile } from './commands/encryptCommand';
import { decryptFile } from './commands/decryptCommand';
import { managePasswords } from './commands/passwordManager';

export function activate(context: vscode.ExtensionContext) {
	// Register commands
	const encryptCommand = vscode.commands.registerCommand(
		'fileEncryptDecrypt.encryptFile',
		() => encryptFile(context)
	);

	const decryptCommand = vscode.commands.registerCommand(
		'fileEncryptDecrypt.decryptFile',
		() => decryptFile(context)
	);

	const passwordsCommand = vscode.commands.registerCommand(
		'fileEncryptDecrypt.managePasswords',
		() => managePasswords(context)
	);

	context.subscriptions.push(encryptCommand, decryptCommand, passwordsCommand);
}

export function deactivate() {
	// No-op
}
