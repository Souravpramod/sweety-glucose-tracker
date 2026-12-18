
import { useCallback, useEffect, useState } from 'react';

import {
    fetchReadings,
    addReading,
    editReading,
    removeReading,
} from '../../services/readingService';

import '../../styles/Readings.css';

const TIME_SLOTS = [
    { value: 'morning', label: 'Morning (Fasting)' },
    { value: 'after_breakfast', label: 'After breakfast' },
    { value: 'after_lunch', label: 'After lunch' },
    { value: 'after_dinner', label: 'After dinner' },
];

function Readings() {
    const [readings, setReadings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [pagination, setPagination] = useState({
        page: 1,
        limit: 20,
        total: 0,
        totalPages: 0,
        hasNextPage: false,
        hasPreviousPage: false,
    });

    const [editingId, setEditingId] = useState(null);
    const [confirmDeleteId, setConfirmDeleteId] = useState(null);

    const [notification, setNotification] = useState(null);

    const [formData, setFormData] = useState({
        reading_date: '',
        time_slot: '',
        value: '',
    });

    
    const loadReadings = useCallback(async (page = currentPage) => {
    try {
        setLoading(true);
        const data = await fetchReadings(page, 20);

        setReadings(data.readings || []);
        setPagination(data.pagination);

       
        if (
            data.readings.length === 0 &&
            page > 1 &&
            page > data.pagination.totalPages
        ) {
            setCurrentPage(data.pagination.totalPages || 1);
        }

        } catch (error) {
            setNotification({
                type: 'error',
                message: error.message,
            });
        } finally {
            setLoading(false);
        }
    }, [currentPage]);

    useEffect(() => {
        loadReadings();
    }, [loadReadings]);

    function handleNextPage() {
        if (pagination.hasNextPage) {
            setCurrentPage((previous) => previous + 1);
        }
    }

    function handlePreviousPage() {
        if (pagination.hasPreviousPage) {
            setCurrentPage((previous) => previous - 1);
        }
    }
    
    function handleChange(event) {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    }

   
    function resetForm() {
        setFormData({
            reading_date: '',
            time_slot: '',
            value: '',
        });

        setEditingId(null);
    }


    async function handleSubmit(event) {
        event.preventDefault();

        setNotification(null);
        setSubmitting(true);

        try {
            const payload = {
                reading_date: formData.reading_date,
                time_slot: formData.time_slot,
                value: formData.value,
            };

            let result;

            if (editingId !== null) {
                result = await editReading(editingId, payload);
            } else {
                result = await addReading(payload);
            }

            setNotification({
                type: 'success',
                message: result.message,
            });

            resetForm();
            setConfirmDeleteId(null);

            await loadReadings();

        } catch (error) {
           
            setNotification({
                type: 'error',
                message: error.message,
            });

        } finally {
            setSubmitting(false);
        }
    }

   
    function handleEdit(reading) {
        setEditingId(reading.id);

        setFormData({
            reading_date: String(reading.reading_date).slice(0, 10),
            time_slot: reading.time_slot,
            value: String(reading.value),
        });

        setNotification(null);
        setConfirmDeleteId(null);

        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    }


    async function handleDelete(id) {
        setNotification(null);
        setSubmitting(true);

        try {
            const result = await removeReading(id);

            setNotification({
                type: 'success',
                message: result.message,
            });

            if (String(editingId) === String(id)) {
                resetForm();
            }

            setConfirmDeleteId(null);

            await loadReadings();

        } catch (error) {
            setNotification({
                type: 'error',
                message: error.message,
            });

        } finally {
            setSubmitting(false);
        }
    }


    function formatDate(date) {
        const dateString = String(date).slice(0, 10);
        const [year, month, day] = dateString.split('-');

        if (!year || !month || !day) return dateString;

        return new Date(
            Number(year),
            Number(month) - 1,
            Number(day)
        ).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        });
    }

    function getSlotLabel(value) {
        return (
            TIME_SLOTS.find((slot) => slot.value === value)?.label ||
            value
        );
    }

    return (
        <div className="readings-page">

            <div className="readings-header">
                <div>
                    <h1>Glucose Readings</h1>
                    <p>
                        Add and manage your daily blood glucose records.
                    </p>
                </div>
            </div>

            
            {notification && (
                <div
                    className={`readings-notice readings-notice--${notification.type}`}
                    role={notification.type === 'error' ? 'alert' : 'status'}
                >
                    <span>{notification.message}</span>

                    <button
                        type="button"
                        aria-label="Dismiss notification"
                        onClick={() => setNotification(null)}
                    >
                        ×
                    </button>
                </div>
            )}

            
            <section className="readings-card">

                <div className="readings-card__header">
                    <div>
                        <h2>
                            {editingId !== null
                                ? 'Edit Reading'
                                : 'Add New Reading'}
                        </h2>

                        <p>
                            Enter the date, time slot and glucose value.
                        </p>
                    </div>
                </div>

                <form
                    className="reading-form"
                    onSubmit={handleSubmit}
                    noValidate
                >

                    <div className="reading-form__group">
                        <label htmlFor="reading_date">Reading date</label>

                        <input
                            type="date"
                            id="reading_date"
                            name="reading_date"
                            value={formData.reading_date}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="reading-form__group">
                        <label htmlFor="time_slot">Time slot</label>

                        <select
                            id="time_slot"
                            name="time_slot"
                            value={formData.time_slot}
                            onChange={handleChange}
                        >
                            <option value="">Select time slot</option>

                            {TIME_SLOTS.map((slot) => (
                                <option
                                    key={slot.value}
                                    value={slot.value}
                                >
                                    {slot.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="reading-form__group">
                        <label htmlFor="value">
                            Glucose value (mg/dl)
                        </label>

                        <input
                            type="text"
                            inputMode="decimal"
                            id="value"
                            name="value"
                            placeholder="Enter glucose value"
                            value={formData.value}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="reading-form__actions">

                        <button
                            type="submit"
                            className="reading-button reading-button--primary"
                            disabled={submitting}
                        >
                            {submitting
                                ? 'Processing...'
                                : editingId !== null
                                    ? 'Update Reading'
                                    : 'Add Reading'}
                        </button>

                        {editingId !== null && (
                            <button
                                type="button"
                                className="reading-button reading-button--secondary"
                                onClick={resetForm}
                                disabled={submitting}
                            >
                                Cancel
                            </button>
                        )}

                    </div>

                </form>
            </section>

            
            <section className="readings-card">

                <div className="readings-card__header">
                    <div>
                        <h2>Your Readings</h2>
                        <p>
                            {pagination.total} reading(s) recorded
                        </p>
                    </div>
                </div>

                {loading ? (
                    <p className="readings-empty">
                        Loading readings...
                    </p>
                ) : readings.length === 0 ? (
                    <div className="readings-empty">
                        <h3>No readings yet</h3>
                        <p>
                            Start by adding your first glucose reading.
                        </p>
                    </div>
                ) : (

                    <div className="readings-table-wrapper">
                        <table className="readings-table">
                            <thead>
                                <tr>
                                    <th>Date</th>
                                    <th>Time slot</th>
                                    <th>Glucose value</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {readings.map((reading) => (
                                    <tr key={reading.id}>

                                        <td>
                                            {formatDate(reading.reading_date)}
                                        </td>

                                        <td>
                                            {getSlotLabel(reading.time_slot)}
                                        </td>

                                        <td>
                                            <strong>
                                                {reading.value} mg/dl
                                            </strong>
                                        </td>

                                        <td>
                                            <div className="reading-row__actions">

                                                {confirmDeleteId === reading.id ? (
                                                    <>
                                                        <span>Delete?</span>

                                                        <button
                                                            type="button"
                                                            className="reading-action reading-action--delete"
                                                            onClick={() => handleDelete(reading.id)}
                                                            disabled={submitting}
                                                        >
                                                            Confirm
                                                        </button>

                                                        <button
                                                            type="button"
                                                            className="reading-action"
                                                            onClick={() => setConfirmDeleteId(null)}
                                                            disabled={submitting}
                                                        >
                                                            Cancel
                                                        </button>
                                                    </>
                                                ) : (
                                                    <>
                                                        <button
                                                            type="button"
                                                            className="reading-action"
                                                            onClick={() => handleEdit(reading)}
                                                            disabled={submitting}
                                                        >
                                                            Edit
                                                        </button>

                                                        <button
                                                            type="button"
                                                            className="reading-action reading-action--delete"
                                                            onClick={() => setConfirmDeleteId(reading.id)}
                                                            disabled={submitting}
                                                        >
                                                            Delete
                                                        </button>
                                                    </>
                                                )}

                                            </div>
                                        </td>

                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {!loading && pagination.totalPages > 1 && (
                    <div className="readings-pagination">

                        <button
                            type="button"
                            className="reading-button reading-button--secondary"
                            onClick={handlePreviousPage}
                            disabled={!pagination.hasPreviousPage}
                        >
                            Previous
                        </button>

                        <span className="readings-pagination__info">
                            Page {pagination.page} of {pagination.totalPages}
                        </span>

                        <button
                            type="button"
                            className="reading-button reading-button--secondary"
                            onClick={handleNextPage}
                            disabled={!pagination.hasNextPage}
                        >
                            Next
                        </button>

                    </div>
                )}

            </section>

        </div>
    );
}

export default Readings;
