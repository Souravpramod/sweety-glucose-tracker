import { getMonthlyStatistics } from '../models/statisticsModel.js';

function isValidMonth(month) {
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) {
        return false;
    }

    const [year, monthNumber] = month.split('-').map(Number);

    return (
        year >= 2000 &&
        year <= 9999 &&
        monthNumber >= 1 &&
        monthNumber <= 12
    );
}

export async function getStatistics(req, res) {
    try {
        const month = req.query.month;

        if (!month || !isValidMonth(month)) {
            return res.status(400).json({
                success: false,
                message: 'Please provide a valid month in YYYY-MM format.',
            });
        }

        const currentDate = new Date().toLocaleDateString('en-CA', {
            timeZone: 'Asia/Kolkata',
        });

        const currentMonth = currentDate.slice(0, 7);

        if (month > currentMonth) {
            return res.status(400).json({
                success: false,
                message: 'Future months cannot be selected.',
            });
        }

        const [year, monthNumber] = month.split('-').map(Number);

        const monthStart = `${month}-01`;

        const nextMonthDate = new Date(
            Date.UTC(year, monthNumber, 1)
        );

        const nextMonthStart = nextMonthDate
            .toISOString()
            .slice(0, 10);

        const userId = req.session.user.id;

        const dailyData = await getMonthlyStatistics(
            userId,
            monthStart,
            nextMonthStart
        );

        // Collect all available readings for the month
        const values = dailyData.flatMap((day) => [
            day.morning,
            day.after_breakfast,
            day.after_lunch,
            day.after_dinner,
        ]).filter((value) => value !== null);

        const totalReadings = values.length;

        const summary = {
            totalReadings,
            highest: totalReadings ? Math.max(...values) : null,
            lowest: totalReadings ? Math.min(...values) : null,
            average: totalReadings
                ? Number(
                    (values.reduce((sum, value) => sum + Number(value), 0)
                    / totalReadings).toFixed(1)
                )
                : null,
        };

        return res.status(200).json({
            success: true,
            month,
            summary,
            dailyData,
        });

    } catch (error) {
        console.error('Statistics API error:', error);

        return res.status(500).json({
            success: false,
            message: 'Unable to fetch monthly statistics.',
        });
    }
}