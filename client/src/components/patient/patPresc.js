import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

// user={user}
const PatientPresc = (props) => {

    const [prescriptions, setPrescriptions] = useState(null) // array of prescriptions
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
            const req = await fetch('/patient/prescription', {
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
                setPrescriptions(res)
            } else {
                setError(res.error)
            }
        }
        getApp()

    }, [submit])

    const payPresc = async (id) => {

        const prescPay = {presc_id: id, pat_id: props.user}

        const req2 = await fetch('/patient/prescription/payment', {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(prescPay)
        })
        const res2 = await req2.json()

        if (req2.status >= 200 && req2.status < 300) {
            setSubmit(res2)
        } else {
            setError(res2.error)
        }
    }

    return (
        <div className="container">
          <h1 className="page-title">Your Prescriptions</h1>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px' }}>
            {prescriptions && prescriptions.map((prescription) => (
              <div key={prescription._id} style={{ backgroundColor: 'darkgreen', color: 'white', padding: '10px', marginBottom: '10px', borderRadius: '8px', fontSize: '14px', lineHeight: '0.8', flex: '1 1 auto', maxWidth: '400px' }}>
                <h2>Prescription ID: {prescription.prescription_id}</h2>
                <h3>Doctor ID: {prescription.doctor_id}</h3>
                <h3>Medicine ID: {prescription.medicine}</h3>
                <h3>Amount Due: {prescription.payment}</h3>
                <button onClick={() => payPresc(prescription.prescription_id)} style={{ marginTop: '10px' }}>Pay</button>
              </div>
            ))}
          </div>
          {error && <span className="error" style={{ color: 'red', display: 'block', marginTop: '10px', textAlign: 'center' }}>{error}</span>}
        </div>
      );
      
}

export default PatientPresc;