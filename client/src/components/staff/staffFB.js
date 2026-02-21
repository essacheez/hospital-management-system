import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

// user={user}
const StaffFeedback = (props) => {
  const [feedbacks, setFeedbacks] = useState(null); // array of feedbacks
  const [error, setError] = useState(null); // error message

  const sendUser = { st_id: props.user };

  const navigate = useNavigate();

  useEffect(() => {

    if (props.type !== 'staff') {
      window.alert("You are not authorized to view this page!");
      navigate('/');
  }

    const getApp = async () => {
      const req = await fetch("/staff/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(sendUser),
      });
      const res = await req.json();

      if (req.status >= 200 && req.status < 300) {
        setFeedbacks(res);
      } else {
        setError(res.error);
      }
    };
    getApp();
  }, []);

  return (
    <div>
      <h1 style={{fontSize: "3em"}}><center>Feedbacks</center> </h1>
      <h2 style={{color:'white'}}>Your Feedbacks:</h2>
      <div className="feedbacks">
        {feedbacks &&
          feedbacks.map((feedback) => (
            <div className="feedback" key={feedback._id} style={{ backgroundColor: 'darkgreen', color: 'white', padding: '5px', marginBottom: '10px', borderRadius: '8px', fontSize: '13px', lineHeight: '1', maxWidth: '300px', marginLeft: '20px' }}>
              <h2>Feedback ID: {feedback.feedback_id}</h2>
              <h3>Patient ID: {feedback.patient_id}</h3>
              <h3>Doctor ID: {feedback.doctor_id}</h3>
              <h3>Staff Rating: {feedback.staff_rating}</h3>
              <h3>Hospital Rating: {feedback.hospital_rating}</h3>
            </div>
          ))}
        {error && <span className="error">{error}</span>}
      </div>
    </div>
  );
};

export default StaffFeedback;