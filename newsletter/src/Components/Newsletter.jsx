import { useState } from "react";
import illustration from "../assets/images/illustration-sign-up-desktop.svg";
import icon from "../assets/images/icon-list.svg";
import "./Newsletter.css";
import Success from "./Success";

function Newsletter() {
    const [email, setEmail] = useState("");
    const [error, setError] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const handleSubmit = (e) => {
        e.preventDefault();

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            setError(true);
            return;
        }

        setError(false);

        setSubmitted(true);
    };
    if (submitted) {
        return (
            <Success
                email={email}
                dismiss={() => {
                    setSubmitted(false);
                    setEmail("");
                }}
            />
        );
    }
    return (
        <div className="container">
            <div className="left">
                <h1>Stay updated!</h1>

                <p>
                    Join 60,000+ product managers receiving monthly
                    <br />
                    updates on:
                </p>

                <ul>
                    <li>
                        <img src={icon} alt="" />
                        <span>Product discovery and building what matters</span>
                    </li>

                    <li>
                        <img src={icon} alt="" />
                        <span>Measuring to ensure updates are a success</span>
                    </li>

                    <li>
                        <img src={icon} alt="" />
                        <span>And much more!</span>
                    </li>
                </ul>

                <form className="form" onSubmit={handleSubmit} noValidate>
                    <div className="label-row">
                        <label>Email address</label>

                        {error && (
                            <span className="error-text">
                                Valid email required
                            </span>
                        )}
                    </div>

                    <input
                        type="email"
                        placeholder="email@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={error ? "input-error" : ""}
                    />



                    <button>
                        Subscribe to monthly newsletter
                    </button>
                </form>
            </div>

            <div className="right">
                <img
                    className="newsletter-image"
                    src={illustration}
                    alt="newsletter"
                />
            </div>
        </div>
    );
}

export default Newsletter;