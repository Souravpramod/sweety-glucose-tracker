import SweetyLogo from "../components/SweetyLogo";
import FeatureCard from "../components/home/FeatureCard";
import { homeFeatures } from "../data/homeFeatures";
import Footer from "../components/layout/Footer";
import { Link } from "react-router-dom";
import "../styles/Home.css"

function Home(){

    return (
        <div className="home">
            <header className="topbar">
                <nav className="topbar__actions" aria-label="Account navigation">
                    <a className="button button--primary" href="/signup">
                        Sign up
                    </a>
                    
                    <a className="button button--secondary" href="/login">
                        Login
                    </a>
                </nav>
            </header>

            <main>
                <section className="hero">
                    <div className="hero__brand">
                        <SweetyLogo />
                    </div>

                    <h1>
                        Get your Own personal Glucose Tracker
                    </h1>

                    <p className="hero__subtitle">
                        Understand your readings. Stay on top of your tracking.
                    </p>
                </section>

                <section className="features">
                    <h2>Simple tools for consistent record keeping</h2>

                    <div className="features__grid">
                        {homeFeatures.map((feature)=>(
                            <FeatureCard 
                                key={feature.title}
                                icon={feature.icon}
                                title={feature.title}
                                description={feature.description}
                            />
                        ))}
                    </div>
                </section>

                <section className="cta" id="get-started">
                    <h2>Start keeping track with Sweety.</h2>

                    <p>Your readings, organized in one place.</p>

                    <Link to="/signup" className="button button--primary cta__button">
                        Create your account <span aria-hidden="true">→</span>
                    </Link>

                    <p className="cta__login">
                        Already a member? <Link to="/login">Login</Link>
                    </p>
                </section>
            </main>
            <Footer />
        </div>

    )
}

export default Home;