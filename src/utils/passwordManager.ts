import * as vscode from 'vscode';

const PASSWORD_KEY = 'fileEncryptDecrypt.password';

/**
 * Manages password storage using VSCode settings (settings.json)
 */
export class PasswordManager {
	constructor(private config: vscode.WorkspaceConfiguration) {}

	/**
	 * Gets the password from settings
	 */
	async getPassword(): Promise<string | undefined> {
		return this.config.get<string>(PASSWORD_KEY);
	}

	/**
	 * Checks if password is set
	 */
	async hasPassword(): Promise<boolean> {
		const password = await this.getPassword();
		return !!password;
	}

	/**
	 * Saves password to settings
	 */
	async setPassword(password: string): Promise<void> {
		await this.config.update(PASSWORD_KEY, password, vscode.ConfigurationTarget.Global);
		vscode.window.showInformationMessage('Encryption password saved to settings');
	}

	/**
	 * Clears the password from settings
	 */
	async clearPassword(): Promise<void> {
		await this.config.update(PASSWORD_KEY, undefined, vscode.ConfigurationTarget.Global);
		vscode.window.showInformationMessage('Encryption password cleared');
	}

	/**
	 * Prompts user to set a password
	 */
	async promptForPassword(title: string, promptMessage: string): Promise<string | undefined> {
		const password = await vscode.window.showInputBox({
			title,
			prompt: promptMessage,
			password: true,
			ignoreFocusOut: true,
		});

		if (password) {
			const save = await vscode.window.showQuickPick(
				['Yes', 'No'],
				{
					title: 'Save password to settings for future use?',
					canPickMany: false,
				}
			);

			if (save === 'Yes') {
				await this.setPassword(password);
			}
		}

		return password;
	}

	/**
	 * Shows password management UI
	 */
	async managePasswords(): Promise<void> {
		const hasPassword = await this.hasPassword();

		const action = await vscode.window.showQuickPick(
			[
				'Set/Update password',
				hasPassword ? 'Clear password' : undefined,
			].filter(Boolean) as string[],
			{
				title: 'Manage Encryption Password',
				canPickMany: false,
			}
		);

		if (!action) {
			return;
		}

		if (action === 'Set/Update password') {
			const password = await vscode.window.showInputBox({
				title: 'Set Encryption Password',
				prompt: 'Enter a strong password for file encryption:',
				password: true,
				ignoreFocusOut: true,
			});

			if (password) {
				await this.setPassword(password);
			}
		} else if (action === 'Clear password') {
			await this.clearPassword();
		}
	}
}
