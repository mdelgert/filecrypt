import * as vscode from 'vscode';

const PASSWORD_KEY = 'fileEncryptDecrypt.password';

/**
 * Manages secure password storage using VSCode's SecretStorage API
 */
export class PasswordManager {
	constructor(private secretStorage: vscode.SecretStorage) {}

	/**
	 * Prompts user for a password with optional "Remember password" checkbox
	 */
	async getPassword(title: string, promptMessage: string, showRememberOption = true): Promise<string | undefined> {
		const options: vscode.InputBoxOptions = {
			title,
			prompt: promptMessage,
			password: true,
			ignoreFocusOut: true,
		};

		const password = await vscode.window.showInputBox(options);

		if (password === undefined) {
			return undefined;
		}

		// Optionally offer to save password
		if (showRememberOption) {
			const remember = await vscode.window.showQuickPick(
				['Yes', 'No'],
				{
					title: 'Remember password for future use?',
					canPickMany: false,
				}
			);

			if (remember === 'Yes') {
				await this.savePassword(password);
			}
		}

		return password;
	}

	/**
	 * Gets the stored password from SecretStorage
	 */
	async getStoredPassword(): Promise<string | undefined> {
		return this.secretStorage.get(PASSWORD_KEY);
	}

	/**
	 * Saves password to SecretStorage (encrypted by VSCode)
	 */
	async savePassword(password: string): Promise<void> {
		await this.secretStorage.store(PASSWORD_KEY, password);
	}

	/**
	 * Clears the stored password
	 */
	async clearPassword(): Promise<void> {
		await this.secretStorage.delete(PASSWORD_KEY);
	}

	/**
	 * Gets password, first checking storage, then prompting user
	 */
	async getPasswordWithFallback(
		title: string,
		promptMessage: string,
		allowStorageUse = true
	): Promise<string | undefined> {
		// Try to get stored password first
		if (allowStorageUse) {
			const stored = await this.getStoredPassword();
			if (stored) {
				const useStored = await vscode.window.showQuickPick(
					['Use stored password', 'Enter new password'],
					{
						title: 'Encryption password',
						canPickMany: false,
					}
				);

				if (useStored === 'Use stored password') {
					return stored;
				}
			}
		}

		// Prompt for new password
		return this.getPassword(title, promptMessage, allowStorageUse);
	}

	/**
	 * Shows password management UI (view/update/clear)
	 */
	async managePasswords(): Promise<void> {
		const hasPassword = await this.getStoredPassword();

		const action = await vscode.window.showQuickPick(
			[
				'Set/Update password',
				hasPassword ? 'Clear stored password' : undefined,
			].filter(Boolean) as string[],
			{
				title: 'Manage Encryption Passwords',
				canPickMany: false,
			}
		);

		if (!action) {
			return;
		}

		if (action === 'Set/Update password') {
			const newPassword = await this.getPassword(
				'Set Encryption Password',
				'Enter a strong password for file encryption:',
				false
			);

			if (newPassword) {
				await this.savePassword(newPassword);
				vscode.window.showInformationMessage('Encryption password saved successfully');
			}
		} else if (action === 'Clear stored password') {
			await this.clearPassword();
			vscode.window.showInformationMessage('Encryption password cleared');
		}
	}
}
