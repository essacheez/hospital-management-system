import { Link } from "react-router-dom";
import { useNavigate } from 'react-router-dom';
import '../../styles/nav.css';

const DoctorNav = (props) => {

    const nav = useNavigate(); // Correct usage

    const logout = (e) => {
        e.preventDefault();
        props.userChange(0);
        props.nameChange("");
        props.depChange("");
        props.typeChange("");

        nav("/");
    }

    console.log(props.dep)

    return (
        <div className="navbar">
            <p>Welcome Dr.{props.name} ({props.user})  ||  Department of {props.dep}</p>

            <Link to="/doctor">
                <button>Appointment</button>
            </Link>
            <Link to="/doctor/prescription">
                <button>Prescriptions</button>
            </Link>
            <Link to="/doctor/feedback">
                <button>Feedback</button>
            </Link>
            <button onClick={logout}>Sign Out</button>
        </div>
    )
}

export default DoctorNav;