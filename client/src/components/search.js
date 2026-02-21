import { useEffect, useState } from "react";
import { helperDate, isFilterNumber } from "../helperFunctions";

const doctorOptions = ["","id","name", "department", "years of experience"]
const staffOptions = ["","id","name", "years of experience"] 
const patientOptions = ["","id", "name", "age", "gender"] 
const prescriptionOptions = ["","id", "doctor id", "patient id", "amount due"]
const feedbackOptions = ["","id","doctor id", "staff id", "staff rating", "hospital rating"]
const appointmentOptions = ["","id", "patient id", "doctor id", "staff id", "date", "diagnosis"]


// user={user}
const Search = (props) => {
    
    const [records, setRecords] = useState(null);   //records of data received from the server
    const [selectedTable, setSelectedTable] = useState("");  //which table to choose from
    const [selectedAttribute, setSelectedAttribute] = useState("")  //which attribute to choose from
    const [filter, setFilter] = useState("")  //which filter to choose from
    const [searchSubmitted, setSearchSubmitted] = useState(false)  //if search button is clicked
    const [error, setError] = useState(null)  //if there is an error
    const [error2, setError2] = useState(null)  //if there is an error

    const handleTableChange = (e) => {
        setRecords(null);
        setSelectedTable(e.target.value);
    };

    const handleAttributeChange = (e) => {
        setRecords(null);
        setSelectedAttribute(e.target.value);
    };

    //limits the drop down options for attributes based on the table selected
    const generateAttributeOptions = () => {
        if (selectedTable === 'doctor') {
            return doctorOptions.map((attribute) => (
                <option key={attribute} value={attribute}>
                    {attribute}
                </option>
            ));
        } else if (selectedTable === 'staff') {
            return staffOptions.map((attribute) => (
                <option key={attribute} value={attribute}>
                    {attribute}
                </option>
            ));
        } else if (selectedTable === 'patient') {
            return patientOptions.map((attribute) => (
                <option key={attribute} value={attribute}>
                    {attribute}
                </option>
            ));
        } else if (selectedTable === 'prescription') {
            return prescriptionOptions.map((attribute) => (
                <option key={attribute} value={attribute}>
                    {attribute}
                </option>
            ));
        } else if (selectedTable === 'feedback') {
            return feedbackOptions.map((attribute) => (
                <option key={attribute} value={attribute}>
                    {attribute}
                </option>
            ));
        } else if (selectedTable === 'appointment') {
            return appointmentOptions.map((attribute) => (
                <option key={attribute} value={attribute}>
                    {attribute}
                </option>
            ));
        } else {
            return <option value="">Select a table first</option>;
        }
    };

    useEffect(() => {
        if (searchSubmitted) {
            setSearchSubmitted(false);
        }
        setFilter("");
        setRecords(null);
        if (error2){
            setError(null);
        }
        
    }, [error, error2]);


    //sends a request to the server to search for the data
    const searchSubmit = async (e) => {

        e.preventDefault();

        if (selectedTable === "") {
            setError2("Please select a table");
            return;
        }

        const filterType = isFilterNumber(selectedAttribute);   //check if filter is number or string (true or false)
        let search = null;

        if (filterType) {
            //if filter is number, try to convert to number -> if not a number, then set error
            const parsedInt = parseInt(filter, 10);

            if (isNaN(parsedInt)) {
                setError2(`Filter should be a number for Attribute: ${selectedAttribute}`);
                return;
            }
            search = { table: selectedTable, attribute: selectedAttribute, filter: parsedInt, user: props.user, type: props.type};
        }
        else {
            search = { table: selectedTable, attribute: selectedAttribute, filter: filter, user: props.user, type: props.type};
        }

        e.preventDefault();

        if (selectedAttribute === "date"){
            const checkDate = helperDate(filter);
            if (checkDate === false){
                setError2("Invalid date! Please enter a valid date in the format YYYY-MM-DD and after 01-01-2024");
                return;
            }
        }
        if (selectedAttribute === "amount due"){
            if (filter !== "paid" && filter !== "unpaid"){
                setError2("Invalid amount due request! Please enter either paid or unpaid");
                return;
            }
        }

        setError2(null);
        
        const req = await fetch("/search", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(search),
        });
        const res = await req.json();

        if (req.status >= 200 && req.status < 300) {
            setError(null);
            setRecords(res);
            setSearchSubmitted(true);
        } else {
            setError(res.error);
        }
    };

    //if search is submitted, then render the data
    const renderRecords = (info) => {

        const recordContainerStyle = {
            backgroundColor: '#2A2727', // Charcoal grey color
            color: 'white',
            padding: '10px',
            marginBottom: '10px',
            borderRadius: '8px', // Curved edges
            fontSize: '0.6em', // Adjust the font size for the text
            lineHeight: '0.8'
          };
        
        if(selectedTable==="doctor"){
            return (
                <div style={recordContainerStyle}>
                    <h2> Doctor ID: {info.doc_id}</h2>
                    <h3>Name: {info.name}</h3>
                    <h3>Department: {info.department}</h3>
                    <h3>Years of Experience: {info.years_of_experience}</h3>
                </div>
            )
        } else if(selectedTable==="staff"){
            return (
                <div style={recordContainerStyle}>
                    <h2>Staff ID: {info.staff_id}</h2>
                    <h3>Name: {info.name}</h3>
                    <h3>Years of Experience: {info.years_of_experience}</h3>
                </div>
            )
        } else if(selectedTable==="patient"){
            return (
                <div style={recordContainerStyle}>
                    <h2>Patient ID: {info.patient_id}</h2>
                    <h3>Name: {info.name}</h3>
                    <h3>Age: {info.age}</h3>
                    <h3>Gender: {info.gender}</h3>
                </div>
            )
        } else if(selectedTable==="prescription"){
            return (
                <div style={recordContainerStyle}>
                    <h2>Prescription ID: {info.prescription_id}</h2>
                    <h3>Doctor ID: {info.doctor_id}</h3>
                    <h3>Patient ID: {info.patient_id}</h3>
                    <h3>Medicine: {info.medicine}</h3>
                    <h3>Amount Due: {info.payment}</h3>
                </div>
            )
        } else if(selectedTable==="feedback"){
            return (
                <div style={recordContainerStyle}>
                    <h2>Feedback ID: {info.feedback_id}</h2>
                    <h3>Patient ID: {info.patient_id}</h3>
                    <h3>Doctor ID: {info.doctor_id}</h3>
                    <h3>Staff ID: {info.staff_id}</h3>
                    <h3>Staff Rating: {info.staff_rating}</h3>
                    <h3>Hospital Rating: {info.hospital_rating}</h3>
                </div>
            )
        } else if(selectedTable==="appointment"){
            return (
                <div style={recordContainerStyle}>
                    <h2>Appointment ID: {info.appointment_id}</h2>
                    <h3>Patient ID: {info.patient_id}</h3>
                    <h3>Doctor ID: {info.doctor_id}</h3>
                    <h3>Staff ID: {info.staff_id}</h3>
                    <h3>Date: {info.date}</h3>
                    <h3>Diagnosis: {info.diagnosis}</h3>
                    <h3>Admit Period: {info.admit_period}</h3>
                </div>
            )
        }
    };


    
    return (

        <div>
            <form onSubmit={searchSubmit} style={{ backgroundColor: '#2A2727', padding: '20px', boxSizing: 'border-box', marginBottom: '20px', borderRadius: '8px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <h1 style={{ color: 'white' }}>Search</h1>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', width: '100%' }}>
                    <div style={{ width: '48%' }}>
                        <label style={{ color: 'white' }}>Pick a Table</label>
                        <select name="table" onChange={handleTableChange}>
                            <option value="">Select a table</option>
                            <option value="doctor">doctor</option>
                            <option value="staff">staff</option>
                            <option value="patient">patient</option>
                            <option value="prescription">prescription</option>
                            <option value="feedback">feedback</option>
                            <option value="appointment">appointment</option>
                        </select>
                    </div>
                    <div style={{ width: '48%' }}>
                        <label style={{ color: 'white' }}>Pick an Attribute</label>
                        <select name="attribute" onChange={handleAttributeChange}>
                            {generateAttributeOptions()}
                        </select>
                    </div>
                </div>

                <label style={{ color: 'white' }}>Filter</label>
                <input type="text" name="filter" value={filter} onChange={(e) => setFilter(e.target.value)} style={{ marginBottom: '10px' }} />

                <button type="submit" style={{ alignSelf: 'center' }}>Search</button>
                {error2 && <span className="error" style={{ marginTop: '10px' }}>{error2}</span>}
            </form>

            <h2 style={{color: "white"}}>Results:</h2>
            {records && records.map((record) => (
              renderRecords(record)
            ))}
            {error && <span className="error"> No feedbacks Fetched: {error}</span>}
        </div>
    )
}

export default Search;