import express from 'express';
import { doctor, patient, staff } from '../schemas/drptsf_sch.js';    //drptsf_sch = doctor, patient, staff schemas
import feedback from '../schemas/feedback_sch.js';
import appointment from '../schemas/app_sch.js';
import prescription from '../schemas/presc_sch.js';

const router = express.Router();

// this is responsible for basic search functions
//table, attribute, filter, user, type
router.post('/', async (req, res) => {

    const { table, attribute, filter, user, type} = req.body;

    if(table==='doctor'){
        try{
            let app = null;
    
            if (attribute == 'id') {
                app = await doctor.find({doc_id: filter});
            }
            else if (attribute == 'name') {
                app = await doctor.find({name: filter});
            }
            else if (attribute == 'department') {
                app = await doctor.find({department: filter});
            }
            else if (attribute == 'years of experience') {
                app = await doctor.find({years_of_experience: filter});
            }
            else if (attribute == '') {
                //get all doctors
                app = await doctor.find();
            }


            if (app.length == 0) {    //no doc (error message sent => not exactly an error)
                console.log(`No Doctor with where ${attribute} is ${filter} (search.js)`)
                return res.status(400).json({ error: `No Doctor with where ${attribute} is ${filter}` });
            }

            //if checks passed, send back appointment info
            console.log(`Successful get Doctor with where ${attribute} is ${filter} (search.js)`)
            return res.status(201).json(app);  //sends back all docs
        }
        catch(err){
            console.log('Failure to get Doctor info. (patient.js)')
            res.status(400).json({ error: err.message });
        }
    }
    else if (table === 'patient') {
        try{
            let app = null;

            if (type === 'type'){
                return res.status(400).json({ error: `Patient cannot access patient records!` });
            }
    
            if (attribute == 'id') {
                app = await patient.find({patient_id: filter});
            }
            else if (attribute == 'name') {
                app = await patient.find({name: filter});
            }
            else if (attribute == 'age') {
                app = await patient.find({age: filter});
            }
            else if (attribute == 'gender'){
                app = await patient.find({gender: filter});
            }
            else if (attribute == '') {
                //get all patients
                app = await patient.find();
            }

            if (app.length == 0) {    //no pat (error message sent => not exactly an error)
                console.log(`No Patient where ${attribute} is ${filter} (search.js)`)
                return res.status(400).json({ error: `No Patient where ${attribute} is ${filter}` });
            }

            //if checks passed, send back appointment info
            console.log(`Successful get Patient where ${attribute} is ${filter} (search.js)`)
            return res.status(201).json(app);  //sends back all appointments with patient_id
        }
        catch(err){
            console.log('Failure to get Patient info. (patient.js)')
            res.status(400).json({ error: err.message });
        }
    }
    else if (table === 'staff') {
        try{
            let app = null;
    
            if (attribute == 'id') {
                app = await staff.find({staff_id: filter});
            }
            else if (attribute == 'name') {
                app = await staff.find({name: filter});
            }
            else if (attribute == 'years of experience') {
                app = await staff.find({years_of_experience: filter});
            }
            else if (attribute == '') {
                //get all staff
                app = await staff.find();
            }
    
            if (app.length == 0) {    //no staff (error message sent => not exactly an error)
                console.log(`No Staff where ${attribute} is ${filter} (search.js)`)
                return res.status(400).json({ error: `No Staff where ${attribute} is ${filter}` });
            }
    
            //if checks passed, send back staff info
            console.log(`Successful get Staff where ${attribute} is ${filter} (search.js)`)
            return res.status(201).json(app);  //sends back all staff with patient_id
        }
        catch(err){
            console.log('Failure to get Staff info. (patient.js)')
            res.status(400).json({ error: err.message });
        }
    }
    else if (table === 'feedback') {
        try{
            let app = null;
    
            if (attribute == 'id') {
                app = await feedback.find({feedback_id: filter});
            }
            else if (attribute == 'patient id') {
                app = await feedback.find({patient_id: filter});
            }
            else if (attribute == 'doctor_id') {
                app = await feedback.find({doctor_id: filter});
            }
            else if (attribute == 'staff id') {
                app = await feedback.find({staff_id: filter});
            }
            else if (attribute == 'staff rating') {
                app = await feedback.find({staff_rating: filter});
            }
            else if (attribute == 'hospital rating') {
                app = await feedback.find({hospital_rating: filter});
            }
            else if (attribute == '') {
                //get all feedback
                app = await feedback.find();
            }

            if (app.length == 0) {    //no feedback with given pat_id (error message sent => not exactly an error)
                console.log(`No Feedback where ${attribute} is ${filter} (search.js)`)
                return res.status(400).json({ error: err.message});
            }

            //if checks passed, send back feedback info
            console.log(`Successful get Feedback where ${attribute} is ${filter} (search.js)`)
            return res.status(201).json(app);  //sends back all feedback with patient_id
        }
        catch(err){
            console.log('Failure to get Feedback info. (patient.js)')
            res.status(400).json({ error: err.message });
        }
    }
    else if (table === 'appointment') {
        try{
            let app = null;
    
            if (attribute == 'id') {
                app = await appointment.find({appointment_id: filter});
            }
            else if (attribute == 'patient id') {
                app = await appointment.find({patient_id: filter});
            }
            else if (attribute == 'doctor id') {
                app = await appointment.find({doctor_id: filter});
            }
            else if (attribute == 'staff id') {
                app = await appointment.find({staff_id: filter});
            }
            else if (attribute == 'date') {
                app = await appointment.find({date: filter});
            }
            else if (attribute == 'diagnosis') {
                app = await appointment.find({diagnosis: filter});
            }
            else if (attribute == '') {
                //get all appointments
                app = await appointment.find();
            }

            if (type === 'patient'){
                app = await appointment.find({patient_id: user});
            }
            else if (type === 'doctor'){
                app = await appointment.find({doctor_id: user});
            }
    
            if (app.length == 0) {    //no appointment with given pat_id (error message sent => not exactly an error)
                console.log(`No Appointment where ${attribute} is ${filter} for user ${user} (search.js)`)
                return res.status(400).json({ error: `No Appointment where ${attribute} is ${filter} for user ${user}` });
            }
    
            //if checks passed, send back appointment info
            console.log(`Successful get Appointment where ${attribute} is ${filter} (search.js)`)
            return res.status(201).json(app);  //sends back all appointments with patient_id
        }
        catch(err){
            console.log('Failure to get Appointment info. (patient.js)')
            res.status(400).json({ error: err.message });
        }
    }
    else if (table === 'prescription') {
        try{
            let app = null;
    
            if (attribute == 'id') {
                app = await prescription.find({prescription_id: filter});
            }
            else if (attribute == 'patient_id') {
                app = await prescription.find({patient_id: filter});
            }
            else if (attribute == 'doctor_id') {
                app = await prescription.find({doctor_id: filter});
            }
            else if (attribute == 'payment') {
                //find all non zero payments
                app = await prescription.find({payment: {$ne: 0}});
            }
            else if (attribute == '') {
                //get all prescriptions
                app = await prescription.find();
            }

            if (type === 'patient'){
                app = await prescription.find({patient_id: user});
            }
            else if (type === 'doctor'){
                app = await prescription.find({doctor_id: user});
            }

            if (app.length == 0) {    //no prescription with given pat_id (error message sent => not exactly an error)
                console.log(`No Prescription where ${attribute} is ${filter} for user ${user} (search.js)`)
                return res.status(400).json({ error: `No Prescription where ${attribute} is ${filter} for user ${user}` });
            }

            //if checks passed, send back appointment info
            console.log(`Successful get Prescription where ${attribute} is ${filter} (search.js)`)
            return res.status(201).json(app);  //sends back all prescriptions with patient_id
        }
        catch(err){
            console.log('Failure to get Prescription info. (patient.js)')
            res.status(400).json({ error: err.message });
        }
    }
    else{
        return res.status(400).json({ error: `No table ${table}` });
    }
});

export default router;