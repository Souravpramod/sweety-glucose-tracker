
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';


process.env.DATABASE_URL ??= 'postgresql://test:test@localhost:5432/test';

const {
    validateReading,
    isValidId,
} = await import('../controllers/readingController.js');

describe('Reading validation', () => {
    const validReading = {
        reading_date: '2020-01-15',
        time_slot: 'morning',
        value: 120,
    };

    it('accepts a valid glucose reading', () => {
        const result = validateReading(validReading);

        assert.equal(result.error, undefined);
        assert.deepEqual(result.data, validReading);
    });

    it('rejects a missing reading date', () => {
        const result = validateReading({
            ...validReading,
            reading_date: '',
        });

        assert.equal(result.error, 'Please select a reading date.');
    });

    it('rejects an invalid calendar date', () => {
        const result = validateReading({
            ...validReading,
            reading_date: '2025-02-30',
        });

        assert.equal(result.error, 'Please enter a valid date.');
    });

    it('rejects a future reading date', () => {
        const result = validateReading({
            ...validReading,
            reading_date: '2999-12-31',
        });

        assert.equal(result.error, 'Date cannot be in the future.');
    });

    it('rejects an unsupported time slot', () => {
        const result = validateReading({
            ...validReading,
            time_slot: 'midnight',
        });

        assert.equal(result.error, 'Please select a valid time slot.');
    });

    it('rejects glucose values below 40', () => {
        const result = validateReading({
            ...validReading,
            value: 39,
        });

        assert.equal(
            result.error,
            'Value must be between 40 and 600 mg/dl.'
        );
    });

    it('rejects glucose values above 600', () => {
        const result = validateReading({
            ...validReading,
            value: 601,
        });

        assert.equal(
            result.error,
            'Value must be between 40 and 600 mg/dl.'
        );
    });

    it('rejects decimal glucose values', () => {
        const result = validateReading({
            ...validReading,
            value: 120.5,
        });

        assert.equal(
            result.error,
            'Value must be between 40 and 600 mg/dl.'
        );
    });

    it('rejects an empty glucose value', () => {
        const result = validateReading({
            ...validReading,
            value: '',
        });

        assert.equal(result.error, 'Please enter a glucose value.');
    });

    it('accepts numeric string values and converts them to numbers', () => {
        const result = validateReading({
            ...validReading,
            value: '145',
        });

        assert.equal(result.error, undefined);
        assert.equal(result.data.value, 145);
        assert.equal(typeof result.data.value, 'number');
    });

    it('accepts the minimum and maximum glucose values', () => {
        const minimum = validateReading({
            ...validReading,
            value: 40,
        });

        const maximum = validateReading({
            ...validReading,
            value: 600,
        });

        assert.equal(minimum.error, undefined);
        assert.equal(maximum.error, undefined);
    });
});

describe('Reading ID validation', () => {
    it('accepts a valid positive integer ID', () => {
        assert.equal(isValidId('123'), true);
    });

    it('rejects zero', () => {
        assert.equal(isValidId('0'), false);
    });

    it('rejects negative IDs', () => {
        assert.equal(isValidId('-10'), false);
    });

    it('rejects non-numeric IDs', () => {
        assert.equal(isValidId('abc'), false);
    });

    it('rejects decimal IDs', () => {
        assert.equal(isValidId('12.5'), false);
    });

    it('rejects IDs exceeding the PostgreSQL BIGINT limit', () => {
        assert.equal(isValidId('9223372036854775808'), false);
    });

    it('accepts the maximum PostgreSQL BIGINT value', () => {
        assert.equal(isValidId('9223372036854775807'), true);
    });
});
