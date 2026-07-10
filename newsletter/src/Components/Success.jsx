import successIcon from "../assets/images/icon-success.svg";
import "./Success.css";

function Success({ email, dismiss }) {
  return (
    <div className="success-container">

      <img src={successIcon} alt="success" />

      <h1>Thanks for subscribing!</h1>

      <p>
        A confirmation email has been sent to
        <strong> {email}</strong>.
        Please open it and click the button inside
        to confirm your subscription.
      </p>

      <button onClick={dismiss}>
        Dismiss message
      </button>

    </div>
  );
}

export default Success;