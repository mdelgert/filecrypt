import * as vscode from 'vscode';

/**
 * Manages extension configuration settings
 */
export class ExtensionConfig {
	private config: vscode.WorkspaceConfiguration;

	constructor() {
		this.config = vscode.workspace.getConfiguration('fileEncryptDecrypt');
	}

	/**
	 * Gets the encryption file extension (default: .enc)
	 * Examples: .enc, .encrypted, .crypted
	 */
	getEncryptedFileExtension(): string {
		const ext = this.config.get<string>('encryptedFileExtension');
		return ext || '.enc';
	}

	/**
	 * Sets the encryption file extension
	 */
	async setEncryptedFileExtension(extension: string): Promise<void> {
		await this.config.update(
			'encryptedFileExtension',
			extension,
			vscode.ConfigurationTarget.Global
		);
	}

	/**
	 * Gets the password from settings
	 */
	getPassword(): string | undefined {
		return this.config.get<string>('password');
	}

	/**
	 * Sets the password in settings
	 */
	async setPassword(password: string): Promise<void> {
		await this.config.update('password', password, vscode.ConfigurationTarget.Global);
	}

	/**
	 * Clears the password from settings
	 */
	async clearPassword(): Promise<void> {
		await this.config.update('password', undefined, vscode.ConfigurationTarget.Global);
	}

	/**
	 * Refreshes the configuration from disk
	 */
	refresh(): void {
		this.config = vscode.workspace.getConfiguration('fileEncryptDecrypt');
	}
}

// Singleton instance
let configInstance: ExtensionConfig | undefined;

/**
 * Gets the singleton configuration instance
 */
export function getConfig(): ExtensionConfig {
	if (!configInstance) {
		configInstance = new ExtensionConfig();
	}
	return configInstance;
}
