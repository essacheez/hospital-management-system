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
// getting doc, presc, fb, app//

//whenever page renders, gets doctors details and sends back to frontend
router.post('/', async (req, res) => {
    const {doc_id} = req.body

    try{

        const doc = await doctor.findOne({doc_id: doc_id})  //get doctor details

        if (!doc) {    //no doctor with given doc_id
            console.log(`Doctor with doc_id ${doc_id} not found! (doctor.js)`)
            return res.status(400).json({ error: `Doctor with doc_id ${doc_id} not found!` });
        }

        //if checks passed, send back doctor info
        console.log(`Successful get for doctor ${doc_id}! (doctor.js)`)
        return res.status(201).json({doc_id: doc.doc_id, name: doc.name, department: doc.department});  //sends back id, name, and department
    }
    catch(err){
        console.log('Failure to get user info. (doctor.js)')
        res.status(400).json({ error: err.message });
    }


});

//getting prescription details (all prescription with doctor_id)
//this is for the doctor's prescription page
router.post('/prescription', async (req, res) => {

    const {doc_id} = req.body

    try{

        const presc = await prescription.find({doctor_id: doc_id})  //get prescription details

        if (presc.length == 0) {    //no prescription with given doc_id (error message sent => not exactly an error)
            console.log(`Prescription with doctor_id ${doc_id} not found! (doctor.js)`)
            return res.status(400).json({ error: `Prescription with doctor_id ${doc_id} not found!` });
        }
        
        //if checks passed, send back prescription info
        console.log(`Successful get for prescription ${doc_id}! (doctor.js)`)
        return res.status(201).json(presc);  //sends back all prescriptions with doctor_id
    }
    catch(err){
        console.log('Failure to get prescription info. (doctor.js)')
        res.status(400).json({ error: err.message });
    }
});

//getting appointment details (all appointment with doctor_id)
//this is for the doctor's appointment page
router.post('/appointment', async (req, res) => {
    
        const {doc_id} = req.body
    
        try{
    
            const app = await appointment.find({doctor_id: doc_id})  //get appointment details
    
            if (app.length == 0) {    //no appointment with given doc_id (error message sent => not exactly an error)
                console.log(`Appointment with doctor_id ${doc_id} not found! (doctor.js)`)
                return res.status(400).json({ error: `Appointment with doctor_id ${doc_id} not found!` });
            }
            
            //if checks passed, send back appointment info
            console.log(`Successful get for appointment ${doc_id}! (doctor.js)`)
            return res.status(201).json(app);  //sends back all appointments with doctor_id
        }
        catch(err){
            console.log('Failure to get appointment info. (doctor.js)')
            res.status(400).json({ error: err.message });
        }
});
    
//getting feedback details (all feedback with doctor_id)
//this is for the doctor's feedback page
router.post('/feedback', async (req, res) => {
    
    const {doc_id} = req.body

    try{
        const fb = await feedback.find({doctor_id: doc_id})  //get feedback details

        if (fb.length == 0) {    //no feedback with given doc_id (error message sent => not exactly an error)
            console.log(`Feedback with doctor_id ${doc_id} not found! (doctor.js)`)
            return res.status(400).json({ error: `Feedback with doctor_id ${doc_id} not found!` });
        }
        
        //if checks passed, send back feedback info
        console.log(`Successful get for feedback ${doc_id}! (doctor.js)`)
        return res.status(201).json(fb);  //sends back all feedback with doctor_id
    }
    catch(err){
        console.log('Failure to get feedback info. (doctor.js)')
        res.status(400).json({ error: err.message });
    }
});


// --------------------------- //
// ****** POST REQUESTS ****** //
//  generating a prescription  //

//add a new prescription to the database
//checks if that patient exists
router.post('/prescription/generate', async (req, res) => {

    const {pat_id, doc_id, medicine, payment} = req.body    //generates prescription number automatically

    try{

        //chceks if patient exists
        const pat = await patient.findOne({patient_id: pat_id})  //get patient details

        if (!pat) {    //no patient with given pat_id
            console.log(`Patient with patient_id ${pat_id} not found! (doctor.js)`)
            return res.status(400).json({ error: `Patient with patient_id ${pat_id} not found!` });
        }

        const maxID = await prescription.findOne({}, {}, { sort: { prescription_id: -1 } });
        let newID = 0;

        if (maxID) {    //if there is an entry
            newID = maxID.prescription_id + 1;  //increment by 1
        }
        else {  //if there is no entry
            newID = 1;  //start from 1
        }

        const new_presc = new prescription({prescription_id: newID,patient_id: pat_id, doctor_id: doc_id, medicine: medicine, payment: payment});    //create new prescription
        await new_presc.save(); //save new prescription to database

        console.log(`Successful post for prescription ${newID}! (doctor.js)`)
        return res.status(201).json({success: `prescription ${newID} generated`});  //sends back new prescription info
    }
    catch(err){
        console.log('Failure to post new prescription. (doctor.js)')
        res.status(400).json({ error: err.message });
    }
});


// ----------------------------- //
// ****** UPDATE REQUESTS ****** //
//  updating an appointment diag //


//update appointment diagnosis
router.patch('/appointment/diagnose', async (req, res) => {

    const {app_id, doc_id ,diagnosis} = req.body

    try{

        //check if appointment exists
        const checkAppID = await appointment.findOne({appointment_id: app_id})  //get appointment details
        if (!checkAppID) {    //no appointment with given app_id
            console.log(`Appointment with appointment_id ${app_id} not found! (doctor.js)`)
            return res.status(400).json({ error: `Appointment with appointment_id ${app_id} not found!` });
        }
        if (checkAppID.doctor_id != doc_id) {    //doctor_id does not match
            console.log(`Appointment with appointment_id ${app_id} does not belong to doctor with doc_id ${doc_id}! (doctor.js)`)
            return res.status(400).json({ error: `Appointment with appointment_id ${app_id} does not belong to doctor with doc_id ${doc_id}!` });
        }

        //if appointment exists, update diagnosis
        const updated = await appointment.findOneAndUpdate({appointment_id: app_id}, {diagnosis: diagnosis});  //update appointment diagnosis (find by app_id, and then update diagnosis)

        if(!updated){    //update didn't work
            console.log(`Update for appointment ${app_id} failed! (doctor.js)`)
            return res.status(400).json({ error: `Update for appointment ${app_id} failed!` });
        }

        //if checks passed, send back updated appointment info
        console.log(`Successful update for appointment ${app_id}! (doctor.js)`)
        return res.status(201).json({success: `appointment ${app_id} updated`});  //sends back updated appointment info
    }
    catch(err){
        console.log('Failure to update appointment. (doctor.js)')
        res.status(400).json({ error: err.message });
    }
});

export default router;