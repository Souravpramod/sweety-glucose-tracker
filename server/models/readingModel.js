
import pool from '../config/db.js';

const SLOT_LABELS = {
    morning: 'Morning',
    after_breakfast: 'After breakfast',
    after_lunch: 'After lunch',
    after_dinner: 'After dinner',
};

function createError(message, status, code) {
    const error = new Error(message);
    error.status = status;
    error.code = code;
    return error;
}

function duplicateSlotError(timeSlot) {
    const label = SLOT_LABELS[timeSlot] || timeSlot;

    return createError(
        `You already have an ${label} reading for this date.`,
        409,
        'DUPLICATE_READING'
    );
}


async function lockUserDate(client, userId, date) {
    const lockKey = `sweety:${userId}:${date}`;

    await client.query(
        'SELECT pg_advisory_xact_lock(hashtextextended($1, 0))',
        [lockKey]
    );
}


export async function createReading(userId, readingData) {
    const { reading_date, time_slot, value } = readingData;
    const client = await pool.connect();

    try {
        await client.query('BEGIN');

        await lockUserDate(client, userId, reading_date);

       
        const duplicate = await client.query(
            `SELECT id
             FROM readings
             WHERE user_id = $1
             AND reading_date = $2
             AND time_slot = $3`,
            [userId, reading_date, time_slot]
        );

        if (duplicate.rows.length > 0) {
            throw duplicateSlotError(time_slot);
        }

        
        const countResult = await client.query(
            `SELECT COUNT(*) AS count
             FROM readings
             WHERE user_id = $1
             AND reading_date = $2`,
            [userId, reading_date]
        );

        if (Number(countResult.rows[0].count) >= 4) {
            throw createError(
                'You can add only 4 readings per day.',
                409,
                'DAILY_LIMIT_REACHED'
            );
        }

        const result = await client.query(
            `INSERT INTO readings
                (user_id, reading_date, time_slot, value)
             VALUES ($1, $2, $3, $4)
             RETURNING *`,
            [userId, reading_date, time_slot, value]
        );

        await client.query('COMMIT');

        return result.rows[0];

    } catch (error) {
        await client.query('ROLLBACK').catch(() => {});

        if (error.code === '23505') {
            throw duplicateSlotError(time_slot);
        }

        throw error;

    } finally {
        client.release();
    }
}


export async function getReadingsByUser(userId, page, limit) {
    const offset = (page - 1) * limit;

    
    const readingsResult = await pool.query(
        `SELECT *
         FROM readings
         WHERE user_id = $1
         ORDER BY reading_date DESC,
         CASE time_slot
             WHEN 'morning' THEN 1
             WHEN 'after_breakfast' THEN 2
             WHEN 'after_lunch' THEN 3
             WHEN 'after_dinner' THEN 4
         END ASC
         LIMIT $2 OFFSET $3`,
        [userId, limit, offset]
    );

    
    const countResult = await pool.query(
        `SELECT COUNT(*) AS total
         FROM readings
         WHERE user_id = $1`,
        [userId]
    );

    return {
        readings: readingsResult.rows,
        total: Number(countResult.rows[0].total),
    };
}


export async function getReadingById(id, userId) {
    const result = await pool.query(
        `SELECT *
         FROM readings
         WHERE id = $1
         AND user_id = $2`,
        [id, userId]
    );

    return result.rows[0] || null;
}


export async function updateReading(id, userId, readingData) {
    const { reading_date, time_slot, value } = readingData;
    const client = await pool.connect();

    try {
        await client.query('BEGIN');


        const existingResult = await client.query(
            `SELECT *
             FROM readings
             WHERE id = $1 AND user_id = $2
             FOR UPDATE`,
            [id, userId]
        );

        if (existingResult.rows.length === 0) {
            await client.query('ROLLBACK');
            return null;
        }

        const existing = existingResult.rows[0];


        const datesToLock = [
            ...new Set([existing.reading_date, reading_date])
        ].sort();

        for (const date of datesToLock) {
            await lockUserDate(client, userId, date);
        }


        const duplicate = await client.query(
            `SELECT id
             FROM readings
             WHERE user_id = $1
             AND reading_date = $2
             AND time_slot = $3
             AND id <> $4`,
            [userId, reading_date, time_slot, id]
        );

        if (duplicate.rows.length > 0) {
            throw duplicateSlotError(time_slot);
        }


        if (reading_date !== existing.reading_date) {
            const countResult = await client.query(
                `SELECT COUNT(*) AS count
                 FROM readings
                 WHERE user_id = $1
                 AND reading_date = $2`,
                [userId, reading_date]
            );

            if (Number(countResult.rows[0].count) >= 4) {
                throw createError(
                    'You can add only 4 readings per day.',
                    409,
                    'DAILY_LIMIT_REACHED'
                );
            }
        }

        const result = await client.query(
            `UPDATE readings
             SET reading_date = $1,
                 time_slot = $2,
                 value = $3,
                 updated_at = CURRENT_TIMESTAMP
             WHERE id = $4 AND user_id = $5
             RETURNING *`,
            [reading_date, time_slot, value, id, userId]
        );

        await client.query('COMMIT');

        return result.rows[0];

    } catch (error) {
        await client.query('ROLLBACK').catch(() => {});

        if (error.code === '23505') {
            throw duplicateSlotError(time_slot);
        }

        throw error;

    } finally {
        client.release();
    }
}


export async function deleteReading(id, userId) {
    const result = await pool.query(
        `DELETE FROM readings
         WHERE id = $1
         AND user_id = $2
         RETURNING *`,
        [id, userId]
    );

    return result.rows[0] || null;
}
