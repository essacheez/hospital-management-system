import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { helperPassword, helperEmail } from "../../helperFunctions";
import { Link } from "react-router-dom";
import "../../styles/doc_sign.css";

const StaffSignup = () => {

    const navigate = useNavigate(); //this will be used to redirect to login page after signup
    
    // inputs email, password, staff_id, name, years_of_experience
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [staff_id, setStaffID] = useState(0)
    const [name, setName] = useState("");
    const [years_of_experience, setYearsOfExperience] = useState(0);
    const [error, setError] = useState(null);

    // controls when signup form submitted to server (POST request)
    const sendSignup = async (e) => {
        e.preventDefault()

        // make sure all fields are full, or else no form submission love
        if (staff_id === 0 || email === "" || password === "" || name === "") {
            setError("Please fill in all fields!");
            return;
        }

        //check password strength
        const check = helperPassword(password);
        if (!check) {
            setError("WEAK PASSWORD: Password must be at least 8 characters, contain an upper case, a lower case, and a number!");
            return;
        }

        //check if email is valid
        const check_email = helperEmail(email);
        if (!check_email) {
            setError("INVALID EMAIL: Please enter a valid email!");
            return;
        }

        const new_staff = {email, password, staff_id, name, years_of_experience};   // new staff object

        // send POST request to server and get response
        const req = await fetch("/signup/staff/create", {
            method: "POST",
            body: JSON.stringify(new_staff),
            headers: {"Content-Type": "application/json"}
        })
        const res = await req.json();

        // if response is good, redirect to login page, else display error
        if (req.status >= 200 && req.status < 300) {
            console.log(`Patient ${staff_id} created!`);
            setError(null);
            navigate("/"); // redirect to login page
        }
        else {
            setError(res.error);
        }
    }


    // presents a form -> new user fills in details -> sends a POST request to /doctor/create
    return (
        <div>
            <h2 className="signup-heading">Staff Signup</h2>
            <form className="patient-sign" onSubmit={sendSignup}>

                <div className="form-group">    
                    <label>Email</label>
                    <input type="text" required value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>

                <div className="form-group">
                    <label>Password</label>
                    <input type="text" required value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>

                <div className="form-group">
                    <label>Staff ID (start with 30)</label>
                    <input type="number" required value={staff_id} onChange={(e) => setStaffID(e.target.value)} />
                </div>

                <div className="form-group">
                    <label>Name</label>
                    <input type="text" required value={name} onChange={(e) => setName(e.target.value)} />
                </div>

                <div className="form-group">
                    <label>Years of Experience</label>
                    <input type="number" required value={years_of_experience} onChange={(e) => setYearsOfExperience(e.target.value)} />
                </div>

                <button type="submit">Sign Up</button>

                {error && <span className="error">{error}</span>}
            </form>
            <div className="question">Want to chenge user type? <Link to='/signup'>Sign Up</Link> </div>
            <div className="question">Go back to login page? <Link to='/'>Login</Link> </div>
        </div>
    );
};

export default StaffSignup;