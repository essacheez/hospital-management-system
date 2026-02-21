import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

// user={user}
const Staff = (props) => {

    const [appointments, setAppointments] = useState(null) // array of appointments
    const [app, setApp] = useState(0) // appointment id
    const [app2, setApp2] = useState(0) // appointment id
    const [admit, setAdmit] = useState(0) // admit period
    const [update, setUpdate] = useState(null) // update appointment
    const [error, setError] = useState(null) // error message
    const [error2, setError2] = useState(null) // error message
    const [error3, setError3] = useState(null) // error message

    const sendUser = { st_id: props.user}

    const navigate = useNavigate();

    useEffect(() => {

        if (props.type !== 'staff') {
            window.alert("You are not authorized to view this page!");
            navigate('/');
        }
        console.log('in staff ' + props.type)

        const getApp = async () => {
            const req = await fetch('/staff/appointment', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(sendUser)
            })
            const res = await req.json()
            
            if (req.status >= 200 && req.status < 300) {
                setError(null)
                setError2(null)
                setError3(null)
                setAppointments(res)
            } else {
                setError(res.error)
            }
        }
        getApp()

    }, [update])

    const admitPatient = async (e) => {
            
            e.preventDefault()
    
            const admitPat = {app_id: app, st_id: props.user ,admit_period: admit}

            const req2 = await fetch('/staff/appointment/admit', {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(admitPat)
            })
            const res2 = await req2.json()

            if (req2.status >= 200 && req2.status < 300) {
                setError2(null)
                setError3(null)
                setUpdate(res2)
            }
            else {
                setError2(res2.error)
            }
    }

    const deleteAppointment = async (e) => {

        e.preventDefault()

        const deleteApp = {app_id: app2, st_id: props.user}

        const req3 = await fetch('/staff/appointment/delete', {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(deleteApp)
        })
        const res3 = await req3.json()

        if (req3.status >= 200 && req3.status < 300) {
            setError2(null)
            setError3(null)
            setUpdate(res3)
        }
        else {
            setError3(res3.error)
        }
    }
    


    return (
        <div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <h1>Appointments</h1>

            {/* Update and Delete forms container */}
            <div style={{ display: 'flex', gap: '20px' }}>

            {/* Update form */}
            <div style={{ backgroundColor: 'white', padding: '20px', boxSizing: 'border-box', marginBottom: '20px', borderRadius: '8px', width: 'fit-content' }}>
                <form onSubmit={admitPatient} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <h2 style={{ color: 'black' }}>Update patient's admit period:</h2>
                <label style={{ color: 'black' }}>Appointment ID: </label>
                <input type="number" value={app} required onChange={(e) => setApp(e.target.value)} />
                <label style={{ color: 'black' }}>Admit Period: </label>
                <input type="number" value={admit} required onChange={(e) => setAdmit(e.target.value)} />
                <button type="submit" style={{ alignSelf: 'center' }}>Admit</button>
                {error2 && <span className="error" style={{ marginTop: '10px', color: 'red' }}>{error2}</span>}
                </form>
            </div>

            {/* Delete form */}
            <div style={{ backgroundColor: 'white', padding: '20px', boxSizing: 'border-box', marginBottom: '20px', borderRadius: '8px', width: 'fit-content' }}>
                <form onSubmit={deleteAppointment} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <h2 style={{ color: 'black' }}>Delete appointment:</h2>
                <label style={{ color: 'black' }}>Appointment ID: </label>
                <input type="number" value={app2} required onChange={(e) => setApp2(e.target.value)} />
                <button type="submit" style={{ alignSelf: 'center' }}>Delete</button>
                {error3 && <span className="error" style={{ marginTop: '10px', color: 'red' }}>{error3}</span>}
                </form>
            </div>

            </div>
            </div>

            <h2 style={{color:"white"}}>Your Appointments:</h2>
            <div className="appointments" style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
            {appointments && appointments.map((app) => (
                <div key={app._id} className="appointment" style={{ backgroundColor: 'darkgreen', color: 'white', padding: '10px', marginBottom: '10px', borderRadius: '8px', fontSize: '14px', lineHeight: '0.8', flex: '1 1 auto', maxWidth: '1000px', margin: '0 auto' }}>
                <h3 style={{ marginBottom: '5px' }}>Appointment ID: {app.appointment_id}</h3>
                <h4 style={{ marginBottom: '5px' }}>Patient ID: {app.patient_id}</h4>
                <h4 style={{ marginBottom: '5px' }}>Doctor ID: {app.doctor_id}</h4>
                <h4 style={{ marginBottom: '5px' }}>Date: {app.date}</h4>
                <h4 style={{ marginBottom: '5px' }}>Diagnosis: {app.diagnosis}</h4>
                <h4>Admit Period: {app.admit_period}</h4>
                </div>
            ))}
            {error && <span className="error" style={{ color: 'red' }}>{error}</span>}
            </div>


        </div>
);

      
      



}

export default Staff;