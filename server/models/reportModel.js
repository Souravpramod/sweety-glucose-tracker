
import pool from '../config/db.js';


export async function getReportStatistics(userId, dates) {
    const { selectedDate, monthStart, previousMonthStart } = dates;

    const query = `
        SELECT
            -- Daily report
            COUNT(*) FILTER (
                WHERE reading_date = $2::date
            ) AS daily_count,

            MAX(value) FILTER (
                WHERE reading_date = $2::date
            ) AS daily_highest,

            MIN(value) FILTER (
                WHERE reading_date = $2::date
            ) AS daily_lowest,

            ROUND(
                AVG(value) FILTER (
                    WHERE reading_date = $2::date
                ),
                1
            ) AS daily_average,

            -- Month-to-date report
            COUNT(*) FILTER (
                WHERE reading_date >= $3::date
                  AND reading_date <= $2::date
            ) AS mtd_count,

            MAX(value) FILTER (
                WHERE reading_date >= $3::date
                  AND reading_date <= $2::date
            ) AS mtd_highest,

            MIN(value) FILTER (
                WHERE reading_date >= $3::date
                  AND reading_date <= $2::date
            ) AS mtd_lowest,

            ROUND(
                AVG(value) FILTER (
                    WHERE reading_date >= $3::date
                      AND reading_date <= $2::date
                ),
                1
            ) AS mtd_average,

            -- Previous full month report
            COUNT(*) FILTER (
                WHERE reading_date >= $4::date
                  AND reading_date < $3::date
            ) AS monthly_count,

            MAX(value) FILTER (
                WHERE reading_date >= $4::date
                  AND reading_date < $3::date
            ) AS monthly_highest,

            MIN(value) FILTER (
                WHERE reading_date >= $4::date
                  AND reading_date < $3::date
            ) AS monthly_lowest,

            ROUND(
                AVG(value) FILTER (
                    WHERE reading_date >= $4::date
                      AND reading_date < $3::date
                ),
                1
            ) AS monthly_average

        FROM readings
        WHERE user_id = $1
          AND reading_date >= $4::date
          AND reading_date <= $2::date
    `;

    const result = await pool.query(query, [
        userId,
        selectedDate,
        monthStart,
        previousMonthStart,
    ]);

    return result.rows[0];
}


export async function getDailyReportReadings(userId, selectedDate) {
    const query = `
        SELECT
            id,
            reading_date,
            time_slot,
            value
        FROM readings
        WHERE user_id = $1
          AND reading_date = $2::date
        ORDER BY
            CASE time_slot
                WHEN 'morning' THEN 1
                WHEN 'after_breakfast' THEN 2
                WHEN 'after_lunch' THEN 3
                WHEN 'after_dinner' THEN 4
            END ASC
    `;

    const result = await pool.query(query, [userId, selectedDate]);

    return result.rows;
}
