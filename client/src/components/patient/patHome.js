import { useEffect, useState } from "react";
import { helperDate } from "../../helperFunctions";
import { useNavigate } from "react-router-dom";

// user={user}
const Patient = (props) => {

    const [appointments, setAppointments] = useState(null) // array of appointments
    const [doc, setDoc] = useState(0) // doc id
    const [staff, setStaff] = useState(0) // staff id
    const [date, setDate] = useState("") // date
    const [submit, setSubmit] = useState(null) // submit
    const [error, setError] = useState(null) // error message
    const [error2, setError2] = useState(null) // error message

    const sendUser = { pat_id: props.user}

    const navigate = useNavigate();

    useEffect(() => {

        if (props.type !== 'patient') {
            window.alert("You are not authorized to view this page!");
            navigate('/');
        }

        const getApp = async () => {
            const req = await fetch('/patient/appointment', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(sendUser)
            })
            const res = await req.json()
            
            if (req.status >= 200 && req.status < 300) {
                setError2(null)
                setError(null)
                setAppointments(res)
            } else {
                setError(res.error)
            }
        }
        getApp()

    }, [submit])

    const bookApp = async (e) => {
        e.preventDefault()

        const checkDate = helperDate(date)

        //check date format
        if (!checkDate) {
            setError2("Invalid Date. Please enter date in format DD/MM/YYYY and after 01/12/2023")
            return
        }

        const sendApp = {pat_id: props.user, doc_id: doc, st_id: staff, date: date}

        const req2 = await fetch('/patient/appointment/schedule', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(sendApp)
        })
        const res2 = await req2.json()

        if (req2.status >= 200 && req2.status < 300) {
            setError2(null)
            setSubmit(res2)
        } else {
            setError2(res2.error)
        }
    }

    return (
        <div className="container">
          <h1 className="page-title">Appointments</h1>
          <form className="form-container" onSubmit={bookApp} style={{ backgroundColor: 'white', color: 'black', padding: '20px', boxSizing: 'border-box', textAlign: 'center', marginBottom: '20px', borderRadius: '8px', maxWidth: '400px', margin: 'auto' }}>
            <label>Doctor ID</label>
            <input type="number" value={doc} required onChange={(e) => setDoc(e.target.value)} />
            <label>Staff ID</label>
            <input type="number" value={staff} required onChange={(e) => setStaff(e.target.value)} />
            <label>Date</label>
            <input type="text" value={date} required onChange={(e) => setDate(e.target.value)} />
            <button type="submit" style={{ marginTop: '10px' }}>Book Appointment</button>
            {error2 && <span className="error" style={{ color: 'red', display: 'block', marginTop: '10px' }}>Failed to book appointment: {error2}</span>}
          </form>
          <h2 style={{ color: 'white', textAlign: 'center' }}>Your Appointments:</h2>
          <div className="appointments" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px' }}>
            {appointments && appointments.map((appointment) => (
              <div key={appointment._id} className="appointment-details" style={{ backgroundColor: 'darkgreen', color: 'white', padding: '10px', marginBottom: '10px', borderRadius: '8px', fontSize: '14px', lineHeight: '0.8', flex: '1 1 auto', maxWidth: '1000px' }}>
                <h2>Appointment ID: {appointment.appointment_id}</h2>
                <h3>Doctor ID: {appointment.doctor_id}</h3>
                <h3>Staff ID: {appointment.staff_id}</h3>
                <h3>Date: {appointment.date}</h3>
                <h3>Diagnosis: {appointment.diagnosis}</h3>
                <h3>Admit Period: {appointment.admit_period}</h3>
              </div>
            ))}
          </div>
          {error && <span className="error" style={{ color: 'red', display: 'block', marginTop: '10px', textAlign: 'center' }}>No Appointments Fetched: {error}</span>}
        </div>
      );
      

}

export default Patient;