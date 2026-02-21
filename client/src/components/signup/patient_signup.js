import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { helperPassword, helperEmail } from "../../helperFunctions";
import { Link } from "react-router-dom";
import "../../styles/doc_sign.css";

const PatientSignup = () => {

    const navigate = useNavigate(); //this will be used to redirect to login page after signup
    
    // inputs email, password, patient_id, name, age, gender(opt)
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [patient_id, setPatientId] = useState(0)
    const [name, setName] = useState("");
    const [age, setAge] = useState(0);
    const [gender, setGender] = useState("");
    const [error, setError] = useState(null);

    // controls when signup form submitted to server (POST request)
    const sendSignup = async (e) => {
        e.preventDefault()

        if (gender !== "" || gender !== "M", gender !== "F") {
            setError("Incorrect Gender Format! Please enter M or F (or leave blank)");
        }

        // make sure all fields are full, or else no form submission love
        if (patient_id === 0 || email === "" || password === "" || name === "" || age === 0) {
            setError("Please fill in all Necessary fields!");
            return;
        }
        if (gender === "") {
            setGender("Not Specified");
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

        const new_patient = {email, password, patient_id, name, age, gender};   //create patient obj

        // send POST request to server and get response
        const req = await fetch("/signup/patient/create", {
            method: "POST",
            body: JSON.stringify(new_patient),
            headers: {"Content-Type": "application/json"}
        })
        const res = await req.json();

        // if response is good, redirect to login page, else display error
        if (req.status >= 200 && req.status < 300) {
            console.log(`Patient ${patient_id} created!`);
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
            <h2 className="signup-heading">Patient Signup</h2>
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
                    <label>Patient ID (start with 10)</label>
                    <input type="number" required value={patient_id} onChange={(e) => setPatientId(e.target.value)} />
                </div>

                <div className="form-group">
                    <label>Name</label>
                    <input type="text" required value={name} onChange={(e) => setName(e.target.value)} />
                </div>

                <div className="form-group">
                    <label>Age</label>
                    <input type="number" required value={age} onChange={(e) => setAge(e.target.value)} />
                </div>

                <div className="form-group">
                    <label>Gender (optional)</label>
                    <input type="text" onChange={(e) => setGender(e.target.value)} />
                </div>

                <button type="submit">Sign Up</button>

                {error && <span className="error">{error}</span>}
            </form>
            <div className="question">Want to chenge user type? <Link to='/signup'>Sign Up</Link> </div>
            <div className="question">Go back to login page? <Link to='/'>Login</Link> </div>
        </div>
    );
};

export default PatientSignup;