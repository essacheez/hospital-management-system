import express from 'express';
import { doctor, patient, staff } from '../schemas/drptsf_sch.js';    //drptsf_sch = doctor, patient, staff schemas
import feedback from '../schemas/feedback_sch.js';
import appointment from '../schemas/app_sch.js';
import prescription from '../schemas/presc_sch.js';

const router = express.Router();

// ************************************************* //
// ***** REGULAR FUNCTIONS AND QUERY FUNCTIONS ***** //
// ************************************************* //


// -------------------------- //
// ****** GET REQUESTS ****** //
// getting pat, presc, fb, app//

//whenever page renders, gets patients details and sends back to frontend
router.post('/', async (req, res) => {
    const {pat_id} = req.body

    try{

        const pat = await patient.findOne({patient_id: pat_id})  //get patient details

        if (!pat) {    //no patient with given pat_id
            console.log(`Patient with pat_id ${pat_id} not found! (patient.js)`)
            return res.status(400).json({ error: `Patient with pat_id ${pat_id} not found!` });
        }

        //if checks passed, send back patient info
        console.log(`Successful get for patient ${pat_id}! (patient.js)`)
        return res.status(201).json({pat_id: pat.pat_id, name: pat.name, department: pat.department});  //sends back id, and name
    }
    catch(err){
        console.log('Failure to get user info. (patient.js)')
        res.status(400).json({ error: err.message });
    }
});

//getting prescription details (all prescription with patient_id)
//this is for the patient's prescription page
router.post('/prescription', async (req, res) => {
    
        const {pat_id} = req.body
    
        try{
    
            const presc = await prescription.find({patient_id: pat_id})  //get prescription details
    
            if (presc.length == 0) {    //no prescription with given pat_id (error message sent => not exactly an error)
                console.log(`Prescription with patient_id ${pat_id} not found! (patient.js)`)
                return res.status(400).json({ error: `Prescription with patient_id ${pat_id} not found!` });
            }
            
            //if checks passed, send back prescription info
            console.log(`Successful get for prescription ${pat_id}! (patient.js)`)
            return res.status(201).json(presc);  //sends back all prescriptions with patient_id
        }
        catch(err){
            console.log('Failure to get prescription info. (patient.js)')
            res.status(400).json({ error: err.message });
        }
});

//getting feedback details (all feedback with patient_id)
//this is for the patient's feedback page
router.post('/feedback', async (req, res) => {
    
        const {pat_id} = req.body
    
        try{
    
            const fb = await feedback.find({patient_id: pat_id})  //get feedback details
    
            if (fb.length == 0) {    //no feedback with given pat_id (error message sent => not exactly an error)
                console.log(`Feedback with patient_id ${pat_id} not found! (patient.js)`)
                return res.status(400).json({ error: `Feedback with patient_id ${pat_id} not found!` });
            }
            
            //if checks passed, send back feedback info
            console.log(`Successful get for feedback ${pat_id}! (patient.js)`)
            return res.status(201).json(fb);  //sends back all feedback with patient_id
        }
        catch(err){
            console.log('Failure to get feedback info. (patient.js)')
            res.status(400).json({ error: err.message });
        }
});

//getting appointment details (all appointment with patient_id)
//this is for the patient's appointment page
router.post('/appointment', async (req, res) => {
    
        const {pat_id} = req.body
    
        try{
    
            const app = await appointment.find({patient_id: pat_id})  //get appointment details
    
            if (app.length == 0) {    //no appointment with given pat_id (error message sent => not exactly an error)
                console.log(`Appointment with patient_id ${pat_id} not found! (patient.js)`)
                return res.status(400).json({ error: `Appointment with patient_id ${pat_id} not found!` });
            }
            
            //if checks passed, send back appointment info
            console.log(`Successful get for appointment ${pat_id}! (patient.js)`)
            return res.status(201).json(app);  //sends back all appointments with patient_id
        }
        catch(err){
            console.log('Failure to get appointment info. (patient.js)')
            res.status(400).json({ error: err.message });
        }
});


// --------------------------- //
// ****** POST REQUESTS ****** //
//  generating an appointment  //

//add new appoingment (does not get info for diagnosis and admit period)
//checks if that doctor/staff exists
router.post('/appointment/schedule', async (req, res) => {
    const {pat_id, doc_id, st_id, date} = req.body

    try{

        //check if doctor and staff member exists
        const doc = await doctor.findOne({doc_id: doc_id})  //get doctor details
        const st = await staff.findOne({staff_id: st_id})  //get staff details

        if (!doc) {    //no doctor with given doc_id
            console.log(`Doctor with doc_id ${doc_id} not found! (patient.js)`)
            return res.status(400).json({ error: `Doctor with doc_id ${doc_id} not found!` });
        }
        else if (!st) {    //no staff with given st_id
            console.log(`Staff with st_id ${st_id} not found! (patient.js)`)
            return res.status(400).json({ error: `Staff with st_id ${st_id} not found!` });
        }

        //generating appointment_id
        const maxID = await appointment.findOne({}, {}, { sort: { appointment_id: -1 } });
        let newID = 0;

        if (maxID) {    //if there is an entry
            newID = maxID.appointment_id + 1;  //increment by 1
        }
        else {  //if there is no entry
            newID = 1;  //start from 1
        }


        //if checks passed, add appointment to database
        const new_app = new appointment({appointment_id: newID, patient_id: pat_id, doctor_id: doc_id, staff_id: st_id, date: date, diagnosis: "none", admit_period: 0});  //create new appointment (prefills diagnosis and admit period with "none" and 0 respectively)
        await new_app.save();   //save new appointment to database


        console.log(`Successful add for appointment ${newID}! (patient.js)`)
        return res.status(201).json({success: `appoingment ${newID} scheduled!`}); 

    }
    catch(err){
        console.log('Failure to add appointment. (patient.js)')
        res.status(400).json({ error: err.message });
    }
});

//add new feedback
//checks if that doctor/staff exists
router.post('/feedback/generate', async (req, res) => {
    const {pat_id, st_id, doc_id, st_rating, hosp_rating} = req.body

    try{

        //check if doctor and staff member exists
        const doc = await doctor.findOne({doc_id: doc_id})  //get doctor details
        const st = await staff.findOne({staff_id: st_id})  //get staff details

        if (!doc) {    //no doctor with given doc_id
            console.log(`Doctor with doc_id ${doc_id} not found! (patient.js)`)
            return res.status(400).json({ error: `Doctor with doc_id ${doc_id} not found!` });
        }
        else if (!st) {    //no staff with given st_id
            console.log(`Staff with st_id ${st_id} not found! (patient.js)`)
            return res.status(400).json({ error: `Staff with st_id ${st_id} not found!` });
        }

        //generating feedback_id
        const maxID = await feedback.findOne({}, {}, { sort: { feedback_id: -1 } });
        let newID = 0;

        if (maxID) {    //if there is an entry
            newID = maxID.feedback_id + 1;  //increment by 1
        }
        else {  //if there is no entry
            newID = 1;  //start from 1
        }

        //if checks passed, add feedback to database
        const new_fb = new feedback({feedback_id: newID, patient_id: pat_id, staff_id: st_id, doctor_id: doc_id, staff_rating: st_rating, hospital_rating: hosp_rating});  //create new feedback
        await new_fb.save();   //save new feedback to database

        console.log(`Successful add for feedback ${newID}! (patient.js)`)
        return res.status(201).json({success: `feedback ${newID} generated!`});

    }
    catch(err){
        console.log('Failure to add feedback. (patient.js)')
        res.status(400).json({ error: err.message });
    }
});


// ----------------------------- //
// ****** UPDATE REQUESTS ****** //
//  update prescription payment  //

//update prescription payment (only payment) => set amount to zero
router.patch('/prescription/payment', async (req, res) => {
    const {presc_id, pat_id} = req.body

    try{

        const chosenPresc = await prescription.findOne({prescription_id: presc_id})  //get prescription details

        if (!chosenPresc) {    //no prescription with given presc_id
            console.log(`Prescription with prescription_id ${presc_id} not found! (patient.js)`)
            return res.status(400).json({ error: `Prescription with prescription_id ${presc_id} not found!` });
        }
        if (chosenPresc.patient_id != pat_id) {    //patient_id does not match
            console.log(`Prescription with prescription_id ${presc_id} does not belong to patient with patient_id ${pat_id}! (patient.js)`)
            return res.status(400).json({ error: `Prescription with prescription_id ${presc_id} does not belong to patient with patient_id ${pat_id}!` });
        }



        const presc = await prescription.findOneAndUpdate({prescription_id: presc_id}, {payment: 0})  //update prescription payment

        if(!presc){
            console.log(`Prescription with prescription_id ${presc_id} not found! (patient.js)`)
            return res.status(400).json({ error: `Prescription with prescription_id ${presc_id} not found!` });
        }

        console.log(`Successful update for prescription ${presc_id}! (patient.js)`)
        return res.status(201).json({success: `prescription ${presc_id} payment updated!`});
    }
    catch(err){
        console.log('Failure to update prescription payment. (patient.js)')
        res.status(400).json({ error: err.message });
    }
});

export default router;