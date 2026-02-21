import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

// user={user}
const Doctor = (props) => {

    const [appointments, setAppointments] = useState(null) // array of appointments
    const [app, setApp] = useState(0) // appointment id
    const [diag, setDiag] = useState("") // diagnosis
    const [update, setUpdate] = useState(null) // update diagnosis
    const [error, setError] = useState(null) // error message
    const [error2, setError2] = useState(null) // error message

    const sendUser = { doc_id: props.user };

    const navigate = useNavigate();

    useEffect(() => {

        if (props.type !== 'doctor') {
            window.alert("You are not authorized to view this page!");
            navigate('/');
        }

        const fetchData = async () => {
            const req = await fetch('/doctor/appointment', {
                method: "POST",
                body: JSON.stringify(sendUser),
                headers: { "Content-Type": "application/json" }
            })
            const res = await req.json();

            if (req.status >= 200 && req.status < 300) {
                setError(null);
                setError2(null);
                setAppointments(res);
            }
            else {
                setError(res.error);
            }
        };

        fetchData();
    }, [update]);


    const diagnose = async (e) => {
        e.preventDefault();

        const sendDiag = { app_id: app, doc_id: props.user ,diagnosis: diag};

        const req2 = await fetch('/doctor/appointment/diagnose', {
            method: "PATCH",
            body: JSON.stringify(sendDiag),
            headers: { "Content-Type": "application/json" }
        })
        const res2 = await req2.json();

        if (req2.status >= 200 && req2.status < 300) {
            setUpdate(res2);
            setError2(null);
        }
        else {
            setError2(res2.error);
        }
    }



    return (
        <div className="container">
          <h1 className="page-title">Appointments</h1>
      
          <form className="form-container" onSubmit={diagnose} style={{ backgroundColor: 'white', color: 'black', padding: '20px', borderRadius: '8px', width: '300px', margin: '0 auto', textAlign: 'center' }}>
            <h2>Update patient diagnosis in appointment</h2>
            <label className="form-label">Appointment ID: </label>
            <input type="text" className="form-input" required value={app} onChange={(e) => setApp(e.target.value)} />
            <label className="form-label">Diagnosis: </label>
            <input type="text" className="form-input" required value={diag} onChange={(e) => setDiag(e.target.value)} />
            <button type="submit" className="submit-button" style={{ marginTop: '10px' }}>Update Diagnosis</button>
            {error2 && <span className="error" style={{ display: 'block', marginTop: '10px' }}>Failed to update: {error2}</span>}
          </form>
      
          <h2 style={{ color: 'white'}}>Your Appointments:</h2>
          <div className="appointments" style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
            {appointments && appointments.map((appointment) => (
              <div className="appointment-details" key={appointment._id} style={{ backgroundColor: 'darkgreen', color: 'white', padding: '10px', marginBottom: '10px', borderRadius: '8px', fontSize: '14px', lineHeight: '0.8', flex: '1 1 auto', maxWidth: '1000px', margin: '0 auto' }}>
                <h2>Appointment ID: {appointment.appointment_id}</h2>
                <h3><strong>Patient ID:</strong> {appointment.patient_id}</h3>
                <h3><strong>Staff ID:</strong> {appointment.staff_id}</h3>
                <h3><strong>Date:</strong> {appointment.date}</h3>
                <h3><strong>Diagnosis:</strong> {appointment.diagnosis}</h3>
                <h3><strong>Admit Period:</strong> {appointment.admit_period}</h3>
              </div>
            ))}
            {error && <span className="error" style={{ color: 'red', display: 'block', marginTop: '10px' }}>No Appointments Fetched: {error}</span>}
          </div>
        </div>
      );
      
}

export default Doctor;