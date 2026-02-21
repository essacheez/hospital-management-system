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
// getting st, fb, app//

router.post('/', async (req, res) => {
    const {st_id} = req.body

    try{

        const doc = await staff.findOne({staff_id: st_id})  //get Staff details

        if (!doc) {    //no Staff with given st_id
            console.log(`Staff with st_id ${st_id} not found! (Staff.js)`)
            return res.status(400).json({ error: `Staff with st_id ${st_id} not found!` });
        }

        //if checks passed, send back Staff info
        console.log(`Successful get for Staff ${st_id}! (Staff.js)`)
        return res.status(201).json({st_id: doc.staff_id, name: doc.name});  //sends back id, name, and department
    }
    catch(err){
        console.log('Failure to get user info. (Staff.js)')
        res.status(400).json({ error: err.message });
    }


});

//getting feedback details (all feedback with staff_id)
//this is for the staff's feedback page
router.post('/feedback', async (req, res) => {
    
        const {st_id} = req.body
    
        try{
    
            const fb = await feedback.find({staff_id: st_id})  //get feedback details
    
            if (fb.length == 0) {    //no feedback with given st_id (error message sent => not exactly an error)
                console.log(`Feedback with staff_id ${st_id} not found! (staff.js)`)
                return res.status(400).json({ error: `Feedback with staff_id ${st_id} not found!` });
            }
            
            //if checks passed, send back feedback info
            console.log(`Successful get for feedback ${st_id}! (staff.js)`)
            return res.status(201).json(fb);  //sends back all feedback with staff_id
        }
        catch(err){
            console.log('Failure to get feedback info. (staff.js)')
            res.status(400).json({ error: err.message });
        }
});

//getting appointment details (all appointment with staff_id)
//this is for the staff's appointment page
router.post('/appointment', async (req, res) => {
    
        const {st_id} = req.body
    
        try{
    
            const app = await appointment.find({staff_id: st_id})  //get appointment details
    
            if (app.length == 0) {    //no appointment with given st_id (error message sent => not exactly an error)
                console.log(`Appointment with staff_id ${st_id} not found! (staff.js)`)
                return res.status(400).json({ error: `Appointment with staff_id ${st_id} not found!` });
            }
            
            //if checks passed, send back appointment info
            console.log(`Successful get for appointment ${st_id}! (staff.js)`)
            return res.status(201).json(app);  //sends back all appointments with staff_id
        }
        catch(err){
            console.log('Failure to get appointment info. (staff.js)')
            res.status(400).json({ error: err.message });
        }
});


// ---------------------------- //
// ****** UPDATE REQUESTS ***** //
//   update: app admit_period   // 

//updating admit_period for appointment of choosing
router.patch('/appointment/admit', async (req, res) => {
    const {app_id, st_id, admit_period} = req.body

    try{

        const chosenApp = await appointment.findOne({appointment_id: app_id})  //get appointment details

        if (!chosenApp) {    //no appointment with given app_id
            console.log(`Appointment with app_id ${app_id} not found! (staff.js)`)
            return res.status(400).json({ error: `Appointment with app_id ${app_id} not found!` });
        }
        if (chosenApp.staff_id != st_id) {    //staff_id does not match
            console.log(`Appointment with app_id ${app_id} does not belong to staff with st_id ${st_id}! (staff.js)`)
            return res.status(400).json({ error: `Appointment with app_id ${app_id} does not belong to staff with st_id ${st_id}!` });
        }


        const app = await appointment.findOneAndUpdate({appointment_id: app_id}, {admit_period: admit_period}, {new: true})  //update admit_period

        if (!app) {    //no appointment with given app_id
            console.log(`Appointment with app_id ${app_id} not found! (staff.js)`)
            return res.status(400).json({ error: `Appointment with app_id ${app_id} not found!` });
        }

        //if checks passed, send back appointment info
        console.log(`Successful update for appointment ${app_id}! (staff.js)`)
        return res.status(201).json({success: `updated appointment ${app_id}`});  //sends back updated appointment info
    }
    catch(err){
        console.log('Failure to update appointment info. (staff.js)')
        res.status(400).json({ error: err.message });
    }
});


// ---------------------------- //
// ****** DELETE REQUESTS ***** //
//   delete appointment by id   //

//deleting appointment of choosing
router.delete('/appointment/delete', async (req, res) => {
    const {app_id, st_id} = req.body

    try{

        const chosenApp = await appointment.findOne({appointment_id: app_id})  //get appointment details

        if (!chosenApp) {    //no appointment with given app_id
            console.log(`Appointment with app_id ${app_id} not found! (staff.js)`)
            return res.status(400).json({ error: `Appointment with app_id ${app_id} not found!` });
        }
        if (chosenApp.staff_id != st_id) {    //staff_id does not match
            console.log(`Appointment with app_id ${app_id} does not belong to staff with st_id ${st_id}! (staff.js)`)
            return res.status(400).json({ error: `Appointment with app_id ${app_id} does not belong to staff with st_id ${st_id}!` });
        }

        const app = await appointment.findOneAndDelete({appointment_id: app_id})  //delete appointment

        if (!app) {    //no appointment with given app_id
            console.log(`Appointment with app_id ${app_id} not found! (staff.js)`)
            return res.status(400).json({ error: `Appointment with app_id ${app_id} not found!` });
        }

        //if checks passed, send back appointment info
        console.log(`Successful delete for appointment ${app_id}! (staff.js)`)
        return res.status(201).json({success: `deleted appointment ${app_id}`});  //sends back deleted appointment info
    }
    catch(err){
        console.log('Failure to delete appointment info. (staff.js)')
        res.status(400).json({ error: err.message });
    }
});

export default router;