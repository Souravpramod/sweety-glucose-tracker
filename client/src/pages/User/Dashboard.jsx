
import { Link } from 'react-router-dom';
import '../../styles/Dashboard.css';

function Dashboard() {
    return (
        <main className="dashboard">

            {/* Welcome section */}
            <section className="dashboard__welcome">
                <span className="dashboard__eyebrow">
                    WELCOME TO SWEETY
                </span>

                <h1>
                    Take control of your glucose tracking.
                </h1>

                <p>
                    Sweety helps you record your daily blood glucose
                    readings and understand your tracking history
                    through simple reports.
                </p>

                <div className="dashboard__actions">
                    <Link
                        to="/readings"
                        className="dashboard__button dashboard__button--primary"
                    >
                        Manage Readings →
                    </Link>

                    <Link
                        to="/reports"
                        className="dashboard__button dashboard__button--secondary"
                    >
                        View Reports
                    </Link>
                </div>
            </section>

            {/* How Sweety works */}
            <section className="dashboard__section">
                <div className="dashboard__section-heading">
                    <h2>How Sweety works</h2>
                    <p>
                        Everything you need to keep your glucose
                        records organized.
                    </p>
                </div>

                <div className="dashboard__features">

                    <article className="dashboard__feature">
                        <div className="dashboard__feature-icon">📝</div>
                        <h3>Record your readings</h3>
                        <p>
                            Add your glucose readings for four daily
                            time slots. You can view, edit and delete
                            your records whenever needed.
                        </p>
                        <Link to="/readings">
                            Go to Readings →
                        </Link>
                    </article>

                    <article className="dashboard__feature">
                        <div className="dashboard__feature-icon">📊</div>
                        <h3>Understand your reports</h3>
                        <p>
                            View your highest, lowest and average
                            glucose readings through daily,
                            month-to-date and monthly reports.
                        </p>
                        <Link to="/reports">
                            Explore Reports →
                        </Link>
                    </article>

                    <article className="dashboard__feature">
                        <div className="dashboard__feature-icon">🔒</div>
                        <h3>Your personal space</h3>
                        <p>
                            Your account keeps your glucose records
                            associated with your login, so you can
                            access your own tracking history.
                        </p>
                    </article>

                </div>
            </section>

            {/* Reading slots */}
            <section className="dashboard__section">
                <div className="dashboard__section-heading">
                    <h2>Your four daily reading slots</h2>
                    <p>
                        Keep your records organized by recording
                        readings at these four time slots.
                    </p>
                </div>

                <div className="dashboard__slots">
                    <div className="dashboard__slot">
                        <span>01</span>
                        <div>
                            <h3>Morning</h3>
                            <p>Fasting</p>
                        </div>
                    </div>

                    <div className="dashboard__slot">
                        <span>02</span>
                        <div>
                            <h3>After breakfast</h3>
                            <p>Post-breakfast reading</p>
                        </div>
                    </div>

                    <div className="dashboard__slot">
                        <span>03</span>
                        <div>
                            <h3>After lunch</h3>
                            <p>Post-lunch reading</p>
                        </div>
                    </div>

                    <div className="dashboard__slot">
                        <span>04</span>
                        <div>
                            <h3>After dinner</h3>
                            <p>Post-dinner reading</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Getting started */}
            <section className="dashboard__getting-started">
                <div>
                    <h2>Ready to get started?</h2>
                    <p>
                        Start recording your glucose readings and
                        keep your records organized with Sweety.
                    </p>
                </div>

                <Link
                    to="/readings"
                    className="dashboard__button dashboard__button--primary"
                >
                    Add Your First Reading →
                </Link>
            </section>

        </main>
    );
}

export default Dashboard;
