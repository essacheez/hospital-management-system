import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const StaffNav = (props) => {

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
            <Link to="/staff">
                <button>Appointments</button>
            </Link>
            <Link to="/staff/feedback">
                <button>Feedback</button>
            </Link>
            
            <button onClick={logout}>Sign Out</button>
        
        </div>
    )
}

export default StaffNav;