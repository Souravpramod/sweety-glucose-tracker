
import {
    createReading as createReadingModel,
    getReadingsByUser,
    getReadingById,
    updateReading as updateReadingModel,
    deleteReading as deleteReadingModel,
} from '../models/readingModel.js';

const TIME_SLOTS = [
    'morning',
    'after_breakfast',
    'after_lunch',
    'after_dinner',
];


function getToday() {
    const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Kolkata',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
    }).formatToParts(new Date());

    const values = Object.fromEntries(
        parts.map(({ type, value }) => [type, value])
    );

    return `${values.year}-${values.month}-${values.day}`;
}

function isValidDate(dateString) {
    if (typeof dateString !== 'string') return false;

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

export function validateReading(body) {
    const { reading_date, time_slot, value } = body || {};

    if (!reading_date) {
        return { error: 'Please select a reading date.' };
    }

    if (!isValidDate(reading_date)) {
        return { error: 'Please enter a valid date.' };
    }

    if (reading_date > getToday()) {
        return { error: 'Date cannot be in the future.' };
    }

    if (!time_slot) {
        return { error: 'Please select a time slot.' };
    }

    if (!TIME_SLOTS.includes(time_slot)) {
        return { error: 'Please select a valid time slot.' };
    }

    if (
        value === undefined ||
        value === null ||
        (typeof value === 'string' && value.trim() === '')
    ) {
        return { error: 'Please enter a glucose value.' };
    }

    let numericValue;

    if (typeof value === 'number' && Number.isInteger(value)) {
        numericValue = value;
    } else if (
        typeof value === 'string' &&
        /^\d+$/.test(value.trim())
    ) {
        numericValue = Number(value.trim());
    } else {
        return {
            error: 'Value must be between 40 and 600 mg/dl.',
        };
    }

    if (
        !Number.isSafeInteger(numericValue) ||
        numericValue < 40 ||
        numericValue > 600
    ) {
        return {
            error: 'Value must be between 40 and 600 mg/dl.',
        };
    }

    return {
        data: {
            reading_date,
            time_slot,
            value: numericValue,
        },
    };
}

export function isValidId(id) {
    const maxBigInt = '9223372036854775807';

    if (!/^[1-9]\d*$/.test(id)) return false;

    if (id.length > maxBigInt.length) return false;

    if (
        id.length === maxBigInt.length &&
        id > maxBigInt
    ) {
        return false;
    }

    return true;
}

function handleControllerError(error, res) {
    if (error.status) {
        return res.status(error.status).json({
            success: false,
            message: error.message,
        });
    }

    console.error('Reading API error:', error);

    return res.status(500).json({
        success: false,
        message: 'Something went wrong while processing your request.',
    });
}


export async function createReading(req, res) {
    const validation = validateReading(req.body);

    if (validation.error) {
        return res.status(400).json({
            success: false,
            message: validation.error,
        });
    }

    try {
        const userId = req.session.user.id;

        const reading = await createReadingModel(
            userId,
            validation.data
        );

        return res.status(201).json({
            success: true,
            message: 'Reading added successfully.',
            reading,
        });

    } catch (error) {
        return handleControllerError(error, res);
    }
}


export async function getAllReadings(req, res) {
    try {
        const userId = req.session.user.id;

        
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 20;

        
        if (
            !Number.isInteger(page) ||
            !Number.isInteger(limit) ||
            page < 1 ||
            limit < 1 ||
            limit > 100
        ) {
            return res.status(400).json({
                success: false,
                message: 'Invalid pagination parameters.',
            });
        }

        
        const result = await getReadingsByUser(
            userId,
            page,
            limit
        );

        const totalPages = Math.ceil(result.total / limit);

        return res.status(200).json({
            success: true,
            readings: result.readings,

            pagination: {
                page,
                limit,
                total: result.total,
                totalPages,
                hasNextPage: page < totalPages,
                hasPreviousPage: page > 1,
            },
        });

    } catch (error) {
        return handleControllerError(error, res);
    }
}


export async function getSingleReading(req, res) {
    const { id } = req.params;

    if (!isValidId(id)) {
        return res.status(400).json({
            success: false,
            message: 'Invalid reading ID.',
        });
    }

    try {
        const userId = req.session.user.id;

        const reading = await getReadingById(id, userId);

        if (!reading) {
            return res.status(404).json({
                success: false,
                message: 'Reading not found.',
            });
        }

        return res.status(200).json({
            success: true,
            reading,
        });

    } catch (error) {
        return handleControllerError(error, res);
    }
}


export async function updateReading(req, res) {
    const { id } = req.params;

    if (!isValidId(id)) {
        return res.status(400).json({
            success: false,
            message: 'Invalid reading ID.',
        });
    }

    const validation = validateReading(req.body);

    if (validation.error) {
        return res.status(400).json({
            success: false,
            message: validation.error,
        });
    }

    try {
        const userId = req.session.user.id;

        const reading = await updateReadingModel(
            id,
            userId,
            validation.data
        );

        if (!reading) {
            return res.status(404).json({
                success: false,
                message: 'Reading not found.',
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Reading updated successfully.',
            reading,
        });

    } catch (error) {
        return handleControllerError(error, res);
    }
}


export async function removeReading(req, res) {
    const { id } = req.params;

    if (!isValidId(id)) {
        return res.status(400).json({
            success: false,
            message: 'Invalid reading ID.',
        });
    }

    try {
        const userId = req.session.user.id;

        const reading = await deleteReadingModel(id, userId);

        if (!reading) {
            return res.status(404).json({
                success: false,
                message: 'Reading not found.',
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Reading deleted successfully.',
        });

    } catch (error) {
        return handleControllerError(error, res);
    }
}
