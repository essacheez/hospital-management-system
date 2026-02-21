import { useEffect, useState } from "react";
import { helperRating } from "../../helperFunctions";
import { useNavigate } from "react-router-dom";

// user={user}
//pat_id, st_id, doc_id, st_rating, hosp_rating
const PatientFB = (props) => {

    const [feedbacks, setFeedbacks] = useState(null) // array of feedbacks
    const [doc, setDoc] = useState(0) // doc id
    const [staff, setStaff] = useState(0) // staff id
    const [staffRating, setStaffRating] = useState(0) // staff rating
    const [hospRating, setHospRating] = useState(0) // hospital rating
    const [submit, setSubmit] = useState(null) // submit
    const [error, setError] = useState(null) // error message
    const [error2, setError2] = useState(null) // error message

    const navigate = useNavigate();


    const sendUser = { pat_id: props.user}

    useEffect(() => {

        if (props.type !== 'patient') {
            window.alert("You are not authorized to view this page!");
            navigate('/');
        }

        const getApp = async () => {
            const req = await fetch('/patient/feedback', {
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
                setFeedbacks(res)
            } else {
                setError(res.error)
            }
        }
        getApp()

    }, [submit])

    const genFeedback = async (e) => {
        e.preventDefault()


        //check doc id is less
        const checkHosp = helperRating(hospRating)
        if (!checkHosp) {
            setError2("Invalid Hospital Rating. Please enter a number between 1 and 10")
            return
        }

        //check staff id is less
        const checkStaff = helperRating(staffRating)
        if (!checkStaff) {
            setError2("Invalid Staff Rating. Please enter a number between 1 and 10")
            return
        }




        const fb = {pat_id: props.user, st_id: staff, doc_id: doc, st_rating: staffRating, hosp_rating: hospRating}

        const req2 = await fetch('/patient/feedback/generate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(fb)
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
          <h1 className="page-title">Feedback</h1>
          <h2>Give Feedback</h2>
          <form className="form-container" onSubmit={genFeedback} style={{ backgroundColor: 'white', color: 'black', padding: '20px', boxSizing: 'border-box', textAlign: 'center', marginBottom: '20px', borderRadius: '8px', maxWidth: '400px', margin: 'auto' }}>
            <label className="form-label">Doctor ID:</label>
            <input type="number" className="form-input" value={doc} required onChange={(e) => setDoc(e.target.value)} />
            <label className="form-label">Staff ID:</label>
            <input type="number" className="form-input" value={staff} required onChange={(e) => setStaff(e.target.value)} />
            <label className="form-label">Staff Rating:</label>
            <input type="number" className="form-input" value={staffRating} required onChange={(e) => setStaffRating(e.target.value)} />
            <label className="form-label">Hospital Rating:</label>
            <input type="number" className="form-input" value={hospRating} required onChange={(e) => setHospRating(e.target.value)} />
            <button type="submit" className="submit-button" style={{ marginTop: '10px' }}>Submit</button>
            {error2 && <span className="error" style={{ color: 'red', display: 'block', marginTop: '10px' }}> Failed to generate feedback! {error2}</span>}
          </form>
      
          <h2 style={{ color: 'white', textAlign: 'center' }}>Your Past Feedbacks</h2>
          <div className="feedbacks-container" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px', margin: '0 20px' }}>
            {feedbacks && feedbacks.map((feedback) => (
              <div key={feedback._id} className="feedback-box" style={{ backgroundColor: 'darkgreen', color: 'white', padding: '10px', marginBottom: '10px', borderRadius: '8px', fontSize: '14px', lineHeight: '0.8', flex: '1 1 auto', maxWidth: '400px' }}>
                <h2>Feedback ID: {feedback.feedback_id}</h2>
                <h3><strong>Doctor ID:</strong> {feedback.doctor_id}</h3>
                <h3><strong>Staff ID:</strong> {feedback.staff_id}</h3>
                <h3><strong>Staff Rating:</strong> {feedback.staff_rating}</h3>
                <h3><strong>Hospital Rating:</strong> {feedback.hospital_rating}</h3>
              </div>
            ))}
          </div>
          {error && <span className="error" style={{ color: 'red', display: 'block', marginTop: '10px', textAlign: 'center' }}> No feedbacks Fetched: {error}</span>}
        </div>
      );
      
      
      
      
      



}

export default PatientFB;