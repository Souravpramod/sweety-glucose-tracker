
import bcrypt from 'bcrypt';
import pool from './config/db.js';

const DEMO_USER = {
    name: 'Demo User',
    email: 'demo@sweety.test',
    password: 'Sweety@12',
};

const TIME_SLOTS = [
    'morning',
    'after_breakfast',
    'after_lunch',
    'after_dinner',
];

// Fictional sample glucose readings for the last 7 days.
// Each row represents one day; columns follow TIME_SLOTS order.
const SAMPLE_READINGS = [
    [108, 146, 132, 124],
    [112, 151, 138, 129],
    [105, 143, 127, 121],
    [115, 158, 141, 133],
    [110, 149, 135, 126],
    [103, 140, 130, 119],
    [109, 147, 134, 125],
];

async function seedDemoData() {
    let client;

    try {
        // Hash the password using the same algorithm as authentication.
        const passwordHash = await bcrypt.hash(DEMO_USER.password, 12);

        client = await pool.connect();

        await client.query('BEGIN');

        // Create the demo user or update the existing demo account.
        const userResult = await client.query(
            `INSERT INTO users (name, email, password_hash)
             VALUES ($1, $2, $3)
             ON CONFLICT (email)
             DO UPDATE SET
                 name = EXCLUDED.name,
                 password_hash = EXCLUDED.password_hash
             RETURNING id, name, email`,
            [
                DEMO_USER.name,
                DEMO_USER.email,
                passwordHash,
            ]
        );

        const demoUser = userResult.rows[0];

        // Use the database's current date to avoid future reading dates.
        const dateResult = await client.query(
            'SELECT CURRENT_DATE::text AS today'
        );

        const today = new Date(
            `${dateResult.rows[0].today}T00:00:00.000Z`
        );

        let insertedCount = 0;

        // Generate 7 days of readings, with 4 readings per day.
        for (let dayIndex = 0; dayIndex < 7; dayIndex++) {
            const readingDate = new Date(today);

            readingDate.setUTCDate(
                today.getUTCDate() - (6 - dayIndex)
            );

            const dateString = readingDate.toISOString().slice(0, 10);

            for (let slotIndex = 0; slotIndex < TIME_SLOTS.length; slotIndex++) {
                const timeSlot = TIME_SLOTS[slotIndex];
                const value = SAMPLE_READINGS[dayIndex][slotIndex];

                await client.query(
                    `INSERT INTO readings
                        (user_id, reading_date, time_slot, value)
                     VALUES ($1, $2, $3, $4)
                     ON CONFLICT (user_id, reading_date, time_slot)
                     DO UPDATE SET
                         value = EXCLUDED.value,
                         updated_at = CURRENT_TIMESTAMP`,
                    [
                        demoUser.id,
                        dateString,
                        timeSlot,
                        value,
                    ]
                );

                insertedCount++;
            }
        }

        await client.query('COMMIT');

        console.log('\nDemo data created successfully!');
        console.log('--------------------------------');
        console.log(`User: ${demoUser.name}`);
        console.log(`Email: ${DEMO_USER.email}`);
        console.log(`Password: ${DEMO_USER.password}`);
        console.log(`Readings: ${insertedCount}`);
        console.log('Period: Last 7 days');
        console.log('--------------------------------\n');

    } catch (error) {
        if (client) {
            await client.query('ROLLBACK').catch(() => {});
        }

        console.error('Failed to seed demo data:', error);
        process.exitCode = 1;

    } finally {
        if (client) {
            client.release();
        }

        await pool.end();
    }
}

seedDemoData();
