import express from 'express';
import {doctor, patient, staff} from '../schemas/drptsf_sch.js';    //drptsf_sch = doctor, patient, staff schemas
import login from '../schemas/logins_sch.js';   //get login to add details to this collection too (also used to check if email already exists)

const router = express.Router();

// This section is for the signup page. It is used to create a new doctor, patient or staff member. It adds data to the relevant
// collection and also adds the email and password to the login collection. This is so that the user can login with the same details.
// It also checks if the email or ID already exists in the database. If it does, it sends back an error message.


//if doctor is signing up
//inputs: email, password, doc_id, name, department, years_of_experience
//response: success message
router.post('/doctor/create', async (req, res) => {
    
    const {email, password, doc_id, name, department, years_of_experience} = req.body;

    try{
        const checkEmailExistence = await login.findOne({email: email});   //check if email already exists
        if(checkEmailExistence) {   //sends back error message if email already in use
            console.log(`Email ${email} is already in use! (signup.js)`)
            return res.status(400).json({ error: `Email ${email} is already in use!` });
        }

        const checkID = await doctor.findOne({doc_id: doc_id});   //check if doc_id already exists
        if(checkID) {   //sends back error message if doc_id already in use
            console.log(`Doctor ID ${doc_id} is already in use! (signup.js)`)
            return res.status(400).json({ error: `Doctor ID ${doc_id} is already in use!` });
        }
        //if checks passed, try and create a new doctor and send back success message
        const doc = await doctor.create({email, password, doc_id, name, department, years_of_experience});
        console.log(`Doctor ${doc_id} created. Name: ${name}, Department: ${department}, years_of_experience: ${years_of_experience}, Email: ${email}, Password: ${password}`);
        const log = await login.create({email, password, role: 'doctor'});   //add details to login collection too
        console.log(`Doc ${doc_id} added to login`)

        //success message
        res.status(201).json({success: `Doctor ${doc_id} has been created!`});

    }
    catch(err){
        console.log('Failure to create doctor. (signup.js)')
        res.status(400).json({ error: err.message });
    }

});

//if patient is signing up
//inputs: email, password, patient_id, name, age, gender(opt)
//response: success message
router.post('/patient/create', async (req, res) => {

    const {email, password, patient_id, name, age, gender} = req.body;

    try{

        const checkEmailExistence = await login.findOne({email: email});   //check if email already exists
        if(checkEmailExistence) {   //sends back error message if email already in use
            console.log(`Email ${email} is already in use! (signup.js)`)
            return res.status(400).json({ error: `Email ${email} is already in use!` });
        }

        const checkID = await patient.findOne({patient_id: patient_id});   //check if patient_id already exists
        if(checkID) {   //sends back error message if patient_id already in use
            console.log(`Patient ID ${patient_id} is already in use! (signup.js)`)
            return res.status(400).json({ error: `Patient ID ${patient_id} is already in use!` });
        }

        //if checks passed, try and create a new patient and send back success message
        const pat = await patient.create({email, password, patient_id, name, age, "gender": gender || "Unspecified"});
        console.log(`Patient ${patient_id} created. Name: ${name}, Age: ${age}, Email: ${email}, Password: ${password}`)
        const log = await login.create({email, password, role: 'patient'});   //add details to login collection too
        console.log(`Patient ${patient_id} added to login`)

        //success message
        res.status(201).json({success: `Patient ${patient_id} has been created!`});

    }
    catch(err){
        console.log('Failure to create patient. (signup.js)')
        res.status(400).json({ error: err.message });
    }

});

//if staff is signing up
//inputs: email, password, staff_id, name, years_of_experience
//response: success message
router.post('/staff/create', async (req, res) => {
    
        const {email, password, staff_id, name, years_of_experience} = req.body;
    
        try{
    
            const checkEmailExistence = await login.findOne({email: email});   //check if email already exists
            if(checkEmailExistence) {   //sends back error message if email already in use
                console.log(`Email ${email} is already in use! (signup.js)`)
                return res.status(400).json({ error: `Email ${email} is already in use!` });
            }
    
            const checkID = await staff.findOne({staff_id: staff_id});   //check if staff_id already exists
            if(checkID) {   //sends back error message if staff_id already in use
                console.log(`Staff ID ${staff_id} is already in use! (signup.js)`)
                return res.status(400).json({ error: `Staff ID ${staff_id} is already in use!` });
            }
    
            //if checks passed, try and create a new staff and send back success message
            const sta = await staff.create({email, password, staff_id, name, years_of_experience});
            console.log(`Staff ${staff_id} created. Name: ${name}, years_of_experience: ${years_of_experience}, Email: ${email}, Password: ${password}`)
            const log = await login.create({email, password, role: 'staff'});   //add details to login collection too
            console.log(`Staff ${staff_id} added to login`)

            //success message
            res.status(201).json({success: `Staff ${staff_id} has been created!`});
    
        }
        catch(err){
            console.log('Failure to create staff. (signup.js)')
            res.status(400).json({ error: err.message });
        }
    
});

export default router;