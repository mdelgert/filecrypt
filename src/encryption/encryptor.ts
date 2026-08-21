import * as crypto from 'crypto';

export interface EncryptedData {
	version: number;
	salt: string;
	iv: string;
	ciphertext: string;
	authTag: string;
}

/**
 * Derives an encryption key from a password using PBKDF2 with SHA-256
 */
export function deriveKey(password: string, salt: Buffer, iterations = 100000): Buffer {
	return crypto.pbkdf2Sync(password, salt, iterations, 32, 'sha256');
}

/**
 * Encrypts data using AES-256-GCM with password-based key derivation
 */
export function encrypt(plaintext: string | Buffer, password: string): EncryptedData {
	// Generate random salt and IV
	const salt = crypto.randomBytes(32);
	const iv = crypto.randomBytes(16);

	// Derive key from password
	const key = deriveKey(password, salt);

	// Create cipher
	const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);

	// Encrypt plaintext
	const plaintextBuffer = typeof plaintext === 'string' ? Buffer.from(plaintext, 'utf-8') : plaintext;
	const encrypted = Buffer.concat([cipher.update(plaintextBuffer), cipher.final()]);

	// Get authentication tag
	const authTag = cipher.getAuthTag();

	return {
		version: 1,
		salt: salt.toString('base64'),
		iv: iv.toString('base64'),
		ciphertext: encrypted.toString('base64'),
		authTag: authTag.toString('base64'),
	};
}

/**
 * Decrypts data encrypted with the encrypt function
 */
export function decrypt(encryptedData: EncryptedData, password: string): string {
	try {
		// Extract components
		const salt = Buffer.from(encryptedData.salt, 'base64');
		const iv = Buffer.from(encryptedData.iv, 'base64');
		const ciphertext = Buffer.from(encryptedData.ciphertext, 'base64');
		const authTag = Buffer.from(encryptedData.authTag, 'base64');

		// Derive key from password
		const key = deriveKey(password, salt);

		// Create decipher
		const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
		decipher.setAuthTag(authTag);

		// Decrypt ciphertext
		const decrypted = Buffer.concat([
			decipher.update(ciphertext),
			decipher.final(),
		]);

		return decrypted.toString('utf-8');
	} catch (error) {
		throw new Error('Decryption failed: incorrect password or corrupted data');
	}
}

/**
 * Serializes encrypted data to JSON string
 */
export function serializeEncryptedData(encryptedData: EncryptedData): string {
	return JSON.stringify(encryptedData, null, 2);
}

/**
 * Parses encrypted data from JSON string
 */
export function parseEncryptedData(json: string): EncryptedData {
	const parsed = JSON.parse(json);
	
	// Validate structure
	if (
		typeof parsed.version !== 'number' ||
		typeof parsed.salt !== 'string' ||
		typeof parsed.iv !== 'string' ||
		typeof parsed.ciphertext !== 'string' ||
		typeof parsed.authTag !== 'string'
	) {
		throw new Error('Invalid encrypted file format');
	}

	return parsed;
}
