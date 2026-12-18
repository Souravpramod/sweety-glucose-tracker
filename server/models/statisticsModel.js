import pool from '../config/db.js';

export async function getMonthlyStatistics(userId, monthStart, nextMonthStart) {
    const result = await pool.query(
        `SELECT
            TO_CHAR(calendar.day, 'YYYY-MM-DD') AS reading_date,

            MAX(r.value) FILTER (
                WHERE r.time_slot = 'morning'
            ) AS morning,

            MAX(r.value) FILTER (
                WHERE r.time_slot = 'after_breakfast'
            ) AS after_breakfast,

            MAX(r.value) FILTER (
                WHERE r.time_slot = 'after_lunch'
            ) AS after_lunch,

            MAX(r.value) FILTER (
                WHERE r.time_slot = 'after_dinner'
            ) AS after_dinner

         FROM generate_series(
            $2::date,
            ($3::date - INTERVAL '1 day')::date,
            INTERVAL '1 day'
         ) AS calendar(day)

         LEFT JOIN readings r
            ON r.reading_date = calendar.day::date
            AND r.user_id = $1

         GROUP BY calendar.day
         ORDER BY calendar.day ASC`,
        [userId, monthStart, nextMonthStart]
    );

    return result.rows;
}