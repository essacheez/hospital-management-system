import { Link } from 'react-router-dom';
import '../../styles/signup.css';

const SignUpPage = () => {
  return (
    <div className="signup-page">
      <h1>Sign Up Page</h1>
      <p>Choose your account type:</p>

      {/* Buttons for different account types */}
      <div className="button-container">
        <Link to="/signup/doctor">
          <button className="signup-button">Doctor</button>
        </Link>
        <Link to="/signup/patient">
          <button className="signup-button">Patient</button>
        </Link>
        <Link to="/signup/staff">
          <button className="signup-button">Staff</button>
        </Link>
      </div>
    </div>
  );
};

export default SignUpPage;