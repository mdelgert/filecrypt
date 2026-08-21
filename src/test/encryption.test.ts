import * as assert from 'assert';
import {
	encrypt,
	decrypt,
	serializeEncryptedData,
	parseEncryptedData,
	deriveKey,
} from '../encryption/encryptor';
import * as crypto from 'crypto';

suite('Encryption Service Tests', () => {
	test('should encrypt and decrypt text correctly', () => {
		const plaintext = 'Hello, World! This is a secret message.';
		const password = 'mySecurePassword123!';

		// Encrypt
		const encrypted = encrypt(plaintext, password);

		// Verify structure
		assert.strictEqual(encrypted.version, 1);
		assert.ok(encrypted.salt);
		assert.ok(encrypted.iv);
		assert.ok(encrypted.ciphertext);
		assert.ok(encrypted.authTag);

		// Decrypt
		const decrypted = decrypt(encrypted, password);

		// Verify
		assert.strictEqual(decrypted, plaintext);
	});

	test('should encrypt and decrypt binary data correctly', () => {
		const plaintext = Buffer.from([0x00, 0x01, 0x02, 0x03, 0xFF]);
		const password = 'binaryPassword456!';

		// Encrypt
		const encrypted = encrypt(plaintext, password);

		// Decrypt
		const decrypted = decrypt(encrypted, password);

		// Verify
		assert.strictEqual(decrypted, plaintext.toString('utf-8'));
	});

	test('should produce different ciphertexts for same plaintext (random IV/salt)', () => {
		const plaintext = 'Same message';
		const password = 'samePassword';

		const encrypted1 = encrypt(plaintext, password);
		const encrypted2 = encrypt(plaintext, password);

		// IV and salt should be different
		assert.notStrictEqual(encrypted1.iv, encrypted2.iv);
		assert.notStrictEqual(encrypted1.salt, encrypted2.salt);

		// Ciphertext should be different (due to different IVs)
		assert.notStrictEqual(encrypted1.ciphertext, encrypted2.ciphertext);

		// Both should decrypt to the same plaintext
		const decrypted1 = decrypt(encrypted1, password);
		const decrypted2 = decrypt(encrypted2, password);
		assert.strictEqual(decrypted1, plaintext);
		assert.strictEqual(decrypted2, plaintext);
	});

	test('should fail with wrong password', () => {
		const plaintext = 'Secret data';
		const password = 'correctPassword123!';
		const wrongPassword = 'wrongPassword456!';

		const encrypted = encrypt(plaintext, password);

		// Should throw error
		assert.throws(() => {
			decrypt(encrypted, wrongPassword);
		}, /Decryption failed/);
	});

	test('should handle empty string', () => {
		const plaintext = '';
		const password = 'password123!';

		const encrypted = encrypt(plaintext, password);
		const decrypted = decrypt(encrypted, password);

		assert.strictEqual(decrypted, plaintext);
	});

	test('should handle special characters and unicode', () => {
		const plaintext = '你好世界🔒 Special: !@#$%^&*() "quotes" \'apostrophes\'';
		const password = 'üñíçødé_pässwørd_💻';

		const encrypted = encrypt(plaintext, password);
		const decrypted = decrypt(encrypted, password);

		assert.strictEqual(decrypted, plaintext);
	});

	test('should handle long text', () => {
		const plaintext = 'A'.repeat(10000);
		const password = 'longTextPassword!';

		const encrypted = encrypt(plaintext, password);
		const decrypted = decrypt(encrypted, password);

		assert.strictEqual(decrypted, plaintext);
		assert.strictEqual(decrypted.length, 10000);
	});

	test('should serialize and deserialize encrypted data', () => {
		const plaintext = 'Serialization test';
		const password = 'serializePassword!';

		const encrypted = encrypt(plaintext, password);
		const json = serializeEncryptedData(encrypted);
		const parsed = parseEncryptedData(json);

		// Verify structure is preserved
		assert.deepStrictEqual(parsed, encrypted);

		// Verify can still decrypt
		const decrypted = decrypt(parsed, password);
		assert.strictEqual(decrypted, plaintext);
	});

	test('should reject invalid encrypted data format', () => {
		const invalidJson = JSON.stringify({
			version: 1,
			salt: 'invalid',
			iv: 'invalid',
			// Missing ciphertext and authTag
		});

		assert.throws(() => {
			parseEncryptedData(invalidJson);
		}, /Invalid encrypted file format/);
	});

	test('should reject malformed JSON', () => {
		const malformedJson = '{ invalid json }';

		assert.throws(() => {
			parseEncryptedData(malformedJson);
		});
	});

	test('should derive consistent keys from same password and salt', () => {
		const password = 'consistentPassword!';
		const salt = Buffer.from('fixedSalt1234567890');

		const key1 = deriveKey(password, salt);
		const key2 = deriveKey(password, salt);

		assert.deepStrictEqual(key1, key2);
	});

	test('should derive different keys for different passwords', () => {
		const salt = Buffer.from('fixedSalt1234567890');
		const key1 = deriveKey('password1', salt);
		const key2 = deriveKey('password2', salt);

		assert.notDeepStrictEqual(key1, key2);
	});

	test('should derive different keys for different salts', () => {
		const password = 'samePassword!';
		const salt1 = Buffer.from('salt1');
		const salt2 = Buffer.from('salt2');

		const key1 = deriveKey(password, salt1);
		const key2 = deriveKey(password, salt2);

		assert.notDeepStrictEqual(key1, key2);
	});

	test('should produce 32-byte keys (256 bits)', () => {
		const password = 'testPassword!';
		const salt = crypto.randomBytes(32);

		const key = deriveKey(password, salt);

		assert.strictEqual(key.length, 32);
	});
});
