import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

// user={user}
const DoctorFeedback = (props) => {

    const navigate = useNavigate();

    // if (props.type !== 'doctor') {
    //     window.alert("You are not authorized to view this page!");
    //     navigate('/');
    // }



    const [feedbacks, setFeedbacks] = useState(null) // array of feedbacks
    const [error, setError] = useState(null) // error message

    const sendUser = { doc_id: props.user };

    useEffect(() => {

        if (props.type !== 'doctor') {
            window.alert("You are not authorized to view this page!");
            navigate('/');
        }

        const fetchData = async () => {
            const req = await fetch('/doctor/feedback', {
                method: "POST",
                body: JSON.stringify(sendUser),
                headers: { "Content-Type": "application/json" }
            })
            const res = await req.json();

            if (req.status >= 200 && req.status < 300) {
                setError(null);
                setFeedbacks(res);
            }
            else {
                setError(res.error);
            }
        };

        fetchData();
    }, []);

    return (
        <div className="container">
          <h1 className="page-title" style={{ textAlign: 'center', fontSize: '24px' }}>Your Feedback Results:</h1>
          <div className="feedbacks" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px' }}>
            {feedbacks && feedbacks.map((feedback) => (
              <div key={feedback._id} className="feedback-box" style={{ backgroundColor: 'darkgreen', color: 'white', padding: '10px', marginBottom: '10px', borderRadius: '8px', fontSize: '14px', lineHeight: '0.8', flex: '1 1 auto', maxWidth: '400px' }}>
                <h3>Feedback ID: {feedback.feedback_id}</h3>
                <p>Patient ID: {feedback.patient_id}</p>
                <p>Staff ID: {feedback.staff_id}</p>
                <p>Staff Rating: {feedback.staff_rating}</p>
                <p>Hospital Rating: {feedback.hospital_rating}</p>
              </div>
            ))}
          </div>
          {error && <span className="error" style={{ color: 'red', display: 'block', marginTop: '10px', textAlign: 'center' }}>No feedbacks fetched: {error}</span>}
        </div>
      );
      
}

export default DoctorFeedback;