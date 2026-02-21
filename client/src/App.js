import './App.css';
import { Route, Routes } from 'react-router-dom';
import {BrowserRouter} from 'react-router-dom';
import { useState } from 'react';

// import the Login and Signup components
import Login from './components/login'; // import the Login component
import Signup from './components/signup/signup'; // import the Signup component

// import for each type of signup
import DocSignup from './components/signup/doctor_signup';
import PatientSignup from './components/signup/patient_signup'; 
import StaffSignup from './components/signup/staff_signup'; 

//search space
import Search from './components/search';

//navbars
import DoctorNav from './components/doctor/doctorNav';
import PatientNav from './components/patient/patNav';
import StaffNav from './components/staff/staffNav';


//doctor pages
import Doctor from './components/doctor/doctorHome';
import DoctorPrescriptions from './components/doctor/doctorPres';
import DoctorFeedback from './components/doctor/doctorFB';

//patient pages
import Patient from './components/patient/patHome';
import PatientFB from './components/patient/patFB';
import PatientPresc from './components/patient/patPresc';

//staff pages
import Staff from './components/staff/staffHome';
import StaffFB from './components/staff/staffFB';

function App() {

  // these are updated by login component or signout component
  const [user, setUser] = useState(0);
  const [name, setName] = useState("");
  const [departement, setDepartement] = useState("");
  const [userType, setUserType] = useState("");

  const renderNavbar = () => {
    switch (userType) {
      case 'doctor':
        console.log(`department: ${departement}`)
        return <DoctorNav user={user} name={name} dep={departement} userChange={setUser} nameChange={setName} depChange={setDepartement} typeChange={setUserType} />;
      case 'patient':
        return <PatientNav user={user} name={name} userChange={setUser} nameChange={setName} typeChange={setUserType} />;
      case 'staff':
        return <StaffNav user={user} name={name} userChange={setUser} nameChange={setName} typeChange={setUserType} />;
      default:
        return null;
    }
  };

  const searchSpace = () => {
    //if userType is not "" then render searchSpace
    if (userType !== "") {

      return (
        <div style={{ flex: '0 0 25%', backgroundColor: 'darkgreen', padding: '20px', boxSizing: 'border-box', marginTop: '20px', marginBottom: '20px', borderRadius: '10px',marginLeft: 'auto',marginRight: '20px' }}>
          <Search user={user} type={userType}/>
        </div>
      )
    }
    else {
      return null;
    }
  }

  return (
    <BrowserRouter>
      {renderNavbar()}
      <div style={{ display: 'flex' }}>
        <div style={{ flex: '1' }}>
          <Routes>
            <Route path="/" element={<Login userChange={setUser} nameChange={setName} depChange={setDepartement} typeChange={setUserType} />} />
  
            <Route path="/signup" element={<Signup />} />
            <Route path="/signup/doctor" element={<DocSignup />} />
            <Route path="/signup/patient" element={<PatientSignup />} />
            <Route path="/signup/staff" element={<StaffSignup />} />
  
            <Route path="/doctor" element={<Doctor user={user} type={userType} />} />
            <Route path="/doctor/prescription" element={<DoctorPrescriptions user={user} type={userType} />} />
            <Route path="/doctor/feedback" element={<DoctorFeedback user={user} type={userType} />} />
  
            <Route path="/patient" element={<Patient user={user} type={userType} />} />
            <Route path="/patient/feedback" element={<PatientFB user={user} type={userType} />} />
            <Route path="/patient/prescription" element={<PatientPresc user={user} type={userType} />} />
  
            <Route path="/staff" element={<Staff user={user} type={userType} />} />
            <Route path="/staff/feedback" element={<StaffFB user={user} type={userType} />} />
  
            {/* <Route path='/search' element={<Search user={user} type={userType}/>}/> */}
          </Routes>
        </div>
        {/* <div style={{ flex: '0 0 25%', backgroundColor: 'darkgreen', padding: '20px', boxSizing: 'border-box', marginTop: '20px', marginBottom: '20px', borderRadius: '10px',marginLeft: 'auto',marginRight: '20px' }}> */}
          {searchSpace()}
        {/* </div> */}
      </div>
    </BrowserRouter>
  );
  
}

export default App;