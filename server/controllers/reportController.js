
import {
    getReportStatistics,
    getDailyReportReadings,
} from '../models/reportModel.js';


function isValidDate(dateString) {
    if (typeof dateString !== 'string') {
        return false;
    }

    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateString);

    if (!match) return false;

    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);

    if (year < 1000) return false;

    const date = new Date(Date.UTC(year, month - 1, day));

    return (
        date.getUTCFullYear() === year &&
        date.getUTCMonth() === month - 1 &&
        date.getUTCDate() === day
    );
}


function formatDate(date) {
    return date.toISOString().slice(0, 10);
}


function getReportDateRanges(selectedDate) {
    const [year, month, day] = selectedDate.split('-').map(Number);

    const selected = new Date(
        Date.UTC(year, month - 1, day)
    );

    const currentMonthStart = new Date(
        Date.UTC(year, month - 1, 1)
    );

    const previousMonthStart = new Date(
        Date.UTC(year, month - 2, 1)
    );

    const previousMonthEnd = new Date(
        currentMonthStart.getTime()
    );

    previousMonthEnd.setUTCDate(
        previousMonthEnd.getUTCDate() - 1
    );

    return {
        selectedDate: formatDate(selected),
        monthStart: formatDate(currentMonthStart),
        previousMonthStart: formatDate(previousMonthStart),
        previousMonthEnd: formatDate(previousMonthEnd),
    };
}


function buildSummary(row, prefix) {
    const readingCount = Number(row[`${prefix}_count`]);

    return {
        highest:
            row[`${prefix}_highest`] === null
                ? null
                : Number(row[`${prefix}_highest`]),

        lowest:
            row[`${prefix}_lowest`] === null
                ? null
                : Number(row[`${prefix}_lowest`]),

        average:
            row[`${prefix}_average`] === null
                ? null
                : Number(row[`${prefix}_average`]),

        readingCount,
        isEmpty: readingCount === 0,

        emptyMessage:
            readingCount === 0
                ? 'No readings recorded for this period.'
                : null,
    };
}


export async function getReports(req, res) {
    const selectedDate = req.query.date;

    if (!selectedDate) {
        return res.status(400).json({
            success: false,
            message: 'Please provide a report date in YYYY-MM-DD format.',
        });
    }

    if (!isValidDate(selectedDate)) {
        return res.status(400).json({
            success: false,
            message: 'Please provide a valid report date.',
        });
    }

    try {
       
        const userId = req.session.user.id;

        const dates = getReportDateRanges(selectedDate);

        const statistics = await getReportStatistics(userId, dates);

        const dailyReadings = await getDailyReportReadings(
            userId,
            dates.selectedDate
        );

        return res.status(200).json({
            success: true,

            selectedDate: dates.selectedDate,

            reports: {
                daily: {
                    date: dates.selectedDate,

                    summary: buildSummary(statistics, 'daily'),

                    readings: dailyReadings,
                },

                monthToDate: {
                    startDate: dates.monthStart,
                    endDate: dates.selectedDate,

                    summary: buildSummary(statistics, 'mtd'),
                },

                monthly: {
                    startDate: dates.previousMonthStart,
                    endDate: dates.previousMonthEnd,

                    summary: buildSummary(statistics, 'monthly'),
                },
            },
        });

    } catch (error) {
        console.error('Report API error:', error);

        return res.status(500).json({
            success: false,
            message: 'Unable to generate reports. Please try again.',
        });
    }
}
