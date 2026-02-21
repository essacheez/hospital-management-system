import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

// user={user}
const DoctorPrescriptions = (props) => {

    const [prescriptions, setPrescriptions] = useState(null) // array of prescriptions
    const [pat, setPat] = useState(0) // patient id
    const [med, setMed] = useState("") // medicine
    const [bill, setBill] = useState(0) // bill
    const [update, setUpdate] = useState(null) // prescription generation message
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
            const req = await fetch('/doctor/prescription', {
                method: "POST",
                body: JSON.stringify(sendUser),
                headers: { "Content-Type": "application/json" }
            })
            const res = await req.json();

            if (req.status >= 200 && req.status < 300) {
                setError2(null);
                setError(null);
                setPrescriptions(res);
            }
            else {
                setError(res.error);
            }
        };

        fetchData();
    }, [update]);


    const prescribe = async (e) => {
        e.preventDefault();

        const sendDiag = { pat_id: pat, doc_id: props.user ,medicine: med, payment: bill};

        const req = await fetch('/doctor/prescription/generate', {
            method: "POST",
            body: JSON.stringify(sendDiag),
            headers: { "Content-Type": "application/json" }
        })
        const res = await req.json();

        if (req.status >= 200 && req.status < 300) {
            setError2(null);
            setUpdate(res);
        }
        else {
            setError2(res.error);
        }
    }



    return (
        <div className="container">
          <h1 className="page-title">Prescriptions</h1>
      
          <form onSubmit={prescribe} style={{ backgroundColor: 'white', color: 'black', padding: '20px', borderRadius: '8px', width: '300px', margin: '0 auto', textAlign: 'center' }}>
            <h2>Generate new prescription</h2>
            <label>Patient ID: </label>
            <input type="text" required value={pat} onChange={(e) => setPat(e.target.value)} />
            <label>Medicine: </label>
            <input type="text" required value={med} onChange={(e) => setMed(e.target.value)} />
            <label>Bill: </label>
            <input type="number" required value={bill} onChange={(e) => setBill(e.target.value)} />
            <button type="submit" style={{ marginTop: '10px' }}>Generate Prescription</button>
            {error2 && <span className="error" style={{ display: 'block', marginTop: '10px' }}>Failed to generate prescription: {error2}</span>}
          </form>
      
          <h2 style={{ color: 'white'}}>Your Generated Prescriptions:</h2>
          <div className="prescriptions" style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
            {prescriptions && prescriptions.map((prescription) => (
              <div key={prescription._id} style={{ backgroundColor: 'darkgreen', color: 'white', padding: '10px', marginBottom: '10px', borderRadius: '8px', fontSize: '14px', lineHeight: '0.8', flex: '1 1 auto', maxWidth: '400px', margin: '0 auto' }}>
                <h2>Prescription ID: {prescription.prescription_id}</h2>
                <h3>Patient ID: {prescription.patient_id}</h3>
                <h3>Medicine: {prescription.medicine}</h3>
                <h3>Amount Due: {prescription.payment}</h3>
              </div>
            ))}
            {error && <span className="error" style={{ color: 'red', display: 'block', marginTop: '10px' }}>No prescriptions fetched: {error}</span>}
          </div>
        </div>
      );
      
}

export default DoctorPrescriptions;