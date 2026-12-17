
import { useCallback, useEffect, useState } from 'react';

import { fetchReports } from '../../services/reportService';

import '../../styles/Reports.css';


function getToday() {
    const now = new Date();

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}


function formatDate(dateString) {
    if (!dateString) return '—';

    const [year, month, day] = dateString.slice(0, 10).split('-');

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

const TIME_SLOTS = {
    morning: 'Morning (Fasting)',
    after_breakfast: 'After breakfast',
    after_lunch: 'After lunch',
    after_dinner: 'After dinner',
};


function ReportSummary({ title, dateRange, summary }) {
    return (
        <section className="report-card">

            <div className="report-card__header">
                <div>
                    <h2>{title}</h2>
                    <p>{dateRange}</p>
                </div>
            </div>

            {summary.isEmpty ? (
                <div className="report-empty">
                    <h3>No readings recorded</h3>
                    <p>
                        {summary.emptyMessage ||
                            'No readings recorded for this period.'}
                    </p>
                </div>
            ) : (
                <div className="report-stats">

                    <div className="report-stat">
                        <span className="report-stat__label">
                            Highest
                        </span>
                        <strong>{summary.highest}</strong>
                        <small>mg/dl</small>
                    </div>

                    <div className="report-stat">
                        <span className="report-stat__label">
                            Lowest
                        </span>
                        <strong>{summary.lowest}</strong>
                        <small>mg/dl</small>
                    </div>

                    <div className="report-stat">
                        <span className="report-stat__label">
                            Average
                        </span>
                        <strong>
                            {Number(summary.average).toFixed(1)}
                        </strong>
                        <small>mg/dl</small>
                    </div>

                    <div className="report-stat">
                        <span className="report-stat__label">
                            Readings
                        </span>
                        <strong>{summary.readingCount}</strong>
                        <small>total</small>
                    </div>

                </div>
            )}

        </section>
    );
}

function Reports() {
    const [selectedDate, setSelectedDate] = useState(getToday());

    const [reportData, setReportData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [notification, setNotification] = useState(null);

    const loadReports = useCallback(async (date, isCurrentRequest) => {
        setLoading(true);
        setNotification(null);

        try {
            const data = await fetchReports(date);

            if (!isCurrentRequest()) return;

            setReportData(data.reports);

        } catch (error) {
            if (!isCurrentRequest()) return;

            setReportData(null);

            setNotification({
                type: 'error',
                message: error.message,
            });

        } finally {
            if (isCurrentRequest()) {
                setLoading(false);
            }
        }
    }, []);


    useEffect(() => {
        let active = true;

        loadReports(selectedDate, () => active);

        return () => {
            active = false;
        };
    }, [selectedDate, loadReports]);

    function handleDateChange(event) {
        setSelectedDate(event.target.value);
    }

    function getSlotLabel(timeSlot) {
        return TIME_SLOTS[timeSlot] || timeSlot;
    }

    return (
        <div className="reports-page">

            
            <div className="reports-header">
                <div>
                    <h1>Glucose Reports</h1>
                    <p>
                        Review your glucose statistics and daily readings.
                    </p>
                </div>
            </div>

           
            <section className="reports-filter">
                <div>
                    <label htmlFor="report-date">
                        Select report date
                    </label>

                    <p>
                        All report periods are calculated based on this date.
                    </p>
                </div>

                <input
                    type="date"
                    id="report-date"
                    value={selectedDate}
                    max={getToday()}
                    onChange={handleDateChange}
                />
            </section>

            
            {notification && (
                <div
                    className="reports-notice"
                    role="alert"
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

            
            {loading ? (
                <div className="reports-loading">
                    Loading your reports...
                </div>
            ) : reportData ? (
                <>

                    
                    <ReportSummary
                        title="Daily Report"
                        dateRange={formatDate(
                            reportData.daily.date
                        )}
                        summary={reportData.daily.summary}
                    />

                    
                    <section className="report-card">

                        <div className="report-card__header">
                            <div>
                                <h2>Daily Reading Details</h2>
                                <p>
                                    Individual readings for {formatDate(
                                        reportData.daily.date
                                    )}
                                </p>
                            </div>
                        </div>

                        {reportData.daily.readings.length === 0 ? (
                            <div className="report-empty">
                                <h3>No daily readings</h3>
                                <p>
                                    There are no readings recorded for
                                    this selected date.
                                </p>
                            </div>
                        ) : (
                            <div className="report-table-wrapper">
                                <table className="report-table">
                                    <thead>
                                        <tr>
                                            <th>Time slot</th>
                                            <th>Glucose value</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {reportData.daily.readings.map(
                                            (reading) => (
                                                <tr key={reading.id}>
                                                    <td>
                                                        {getSlotLabel(
                                                            reading.time_slot
                                                        )}
                                                    </td>

                                                    <td>
                                                        <strong>
                                                            {reading.value} mg/dl
                                                        </strong>
                                                    </td>
                                                </tr>
                                            )
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        )}

                    </section>

                    
                    <ReportSummary
                        title="Month-to-date Report"
                        dateRange={`${formatDate(
                            reportData.monthToDate.startDate
                        )} – ${formatDate(
                            reportData.monthToDate.endDate
                        )}`}
                        summary={reportData.monthToDate.summary}
                    />

                    
                    <ReportSummary
                        title="Previous Monthly Report"
                        dateRange={`${formatDate(
                            reportData.monthly.startDate
                        )} – ${formatDate(
                            reportData.monthly.endDate
                        )}`}
                        summary={reportData.monthly.summary}
                    />

                </>
            ) : null}

        </div>
    );
}

export default Reports;
