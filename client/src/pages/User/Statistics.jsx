import { useEffect, useState } from 'react';

import {
    ResponsiveContainer,
    LineChart,
    Line,
    CartesianGrid,
    XAxis,
    YAxis,
    Tooltip,
    Legend,
} from 'recharts';

import { fetchMonthlyStatistics } from '../../services/statisticsService';

import '../../styles/Statistics.css';


const SERIES = [
    {
        key: 'morning',
        name: 'Morning (Fasting)',
        color: '#2563EB',
    },
    {
        key: 'after_breakfast',
        name: 'After breakfast',
        color: '#16A085',
    },
    {
        key: 'after_lunch',
        name: 'After lunch',
        color: '#E59A24',
    },
    {
        key: 'after_dinner',
        name: 'After dinner',
        color: '#8B5CF6',
    },
];


function getCurrentMonth() {
    const now = new Date();

    return `${now.getFullYear()}-${String(
        now.getMonth() + 1
    ).padStart(2, '0')}`;
}


function Statistics() {
    const [selectedMonth, setSelectedMonth] = useState(getCurrentMonth());

    const [statistics, setStatistics] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState('');


    useEffect(() => {
        let isActive = true;

        async function loadStatistics() {
            setLoading(true);
            setError('');

            try {
                const data = await fetchMonthlyStatistics(selectedMonth);

                if (isActive) {
                    setStatistics(data);
                }

            } catch (error) {
                if (isActive) {
                    setError(error.message);
                    setStatistics(null);
                }

            } finally {
                if (isActive) {
                    setLoading(false);
                }
            }
        }

        loadStatistics();

        return () => {
            isActive = false;
        };

    }, [selectedMonth]);


    function formatMonth(month) {
        const [year, monthNumber] = month.split('-');

        return new Date(
            Number(year),
            Number(monthNumber) - 1,
            1
        ).toLocaleDateString('en-IN', {
            month: 'long',
            year: 'numeric',
        });
    }


    return (
        <section className="statistics">

            <div className="statistics__header">
                <div>
                    <h1>Statistics</h1>
                    <p>
                        Understand your glucose patterns throughout the month.
                    </p>
                </div>

                <div className="statistics__month">
                    <label htmlFor="statistics-month">
                        Select month
                    </label>

                    <input
                        id="statistics-month"
                        type="month"
                        value={selectedMonth}
                        max={getCurrentMonth()}
                        onChange={(event) =>
                            setSelectedMonth(event.target.value)
                        }
                    />
                </div>
            </div>


            {loading && (
                <div className="statistics__state">
                    Loading your statistics...
                </div>
            )}


            {!loading && error && (
                <div className="statistics__notice statistics__notice--error">
                    {error}
                </div>
            )}


            {!loading && !error && statistics && (
                <>

                    <div className="statistics__summary">

                        <article className="statistics__card">
                            <span>Total readings</span>
                            <strong>
                                {statistics.summary.totalReadings}
                            </strong>
                            <small>For {formatMonth(selectedMonth)}</small>
                        </article>

                        <article className="statistics__card">
                            <span>Monthly average</span>
                            <strong>
                                {statistics.summary.average ?? '--'}
                            </strong>
                            <small>mg/dL</small>
                        </article>

                        <article className="statistics__card">
                            <span>Highest reading</span>
                            <strong>
                                {statistics.summary.highest ?? '--'}
                            </strong>
                            <small>mg/dL</small>
                        </article>

                        <article className="statistics__card">
                            <span>Lowest reading</span>
                            <strong>
                                {statistics.summary.lowest ?? '--'}
                            </strong>
                            <small>mg/dL</small>
                        </article>

                    </div>


                    <div className="statistics__chart-card">

                        <div className="statistics__chart-header">
                            <div>
                                <h2>Glucose trends</h2>
                                <p>
                                    Daily readings by time slot · mg/dL
                                </p>
                            </div>
                        </div>


                        {statistics.summary.totalReadings === 0 ? (

                            <div className="statistics__empty">
                                <h3>No readings for this month</h3>
                                <p>
                                    Add glucose readings to see your monthly trends here.
                                </p>
                            </div>

                        ) : (

                            <div className="statistics__chart">
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart
                                        data={statistics.dailyData}
                                        margin={{
                                            top: 15,
                                            right: 20,
                                            left: 0,
                                            bottom: 5,
                                        }}
                                    >

                                        <CartesianGrid
                                            strokeDasharray="3 3"
                                            vertical={false}
                                        />

                                        <XAxis
                                            dataKey="reading_date"
                                            tickFormatter={(date) =>
                                                Number(date.slice(8, 10))
                                            }
                                            tick={{ fontSize: 12 }}
                                            tickLine={false}
                                            axisLine={false}
                                        />

                                        <YAxis
                                            width={45}
                                            domain={['auto', 'auto']}
                                            tick={{ fontSize: 12 }}
                                            tickLine={false}
                                            axisLine={false}
                                            label={{
                                                value: 'mg/dL',
                                                angle: -90,
                                                position: 'insideLeft',
                                                style: {
                                                    textAnchor: 'middle',
                                                },
                                            }}
                                        />

                                        <Tooltip
                                            labelFormatter={(date) => {
                                                const [year, month, day] =
                                                    date.split('-');

                                                return `${day}/${month}/${year}`;
                                            }}
                                            formatter={(value, name) => [
                                                value === null ? '--' : `${value} mg/dL`,
                                                name,
                                            ]}
                                        />

                                        <Legend />

                                        {SERIES.map((series) => (
                                            <Line
                                                key={series.key}
                                                type="monotone"
                                                dataKey={series.key}
                                                name={series.name}
                                                stroke={series.color}
                                                strokeWidth={2.5}
                                                dot={{ r: 3 }}
                                                activeDot={{ r: 6 }}
                                                connectNulls={false}
                                                isAnimationActive={false}
                                            />
                                        ))}

                                    </LineChart>
                                </ResponsiveContainer>
                            </div>

                        )}

                    </div>

                </>
            )}

        </section>
    );
}

export default Statistics;