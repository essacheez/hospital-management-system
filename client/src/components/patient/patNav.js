import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const PatientNav = (props) => {

    const nav = useNavigate();

    const logout = (e) => {
        e.preventDefault();
        props.userChange(0);
        props.nameChange("");
        props.typeChange("");

        nav("/");
    }


    return (
        <div className="navbar">
            <p>Welcome {props.name} ({props.user})</p>
            <Link to="/patient">
                <button>Appointments</button>
            </Link>
            <Link to="/patient/prescription">
                <button>Prescriptions</button>
            </Link>
            <Link to="/patient/feedback">
                <button>Feedback</button>
            </Link>
            
            <button onClick={logout}>Sign Out</button>
        
        </div>
    )
}

export default PatientNav;