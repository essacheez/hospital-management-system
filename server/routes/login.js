import express from 'express';
import Login from '../schemas/logins_sch.js';
import {doctor, patient, staff} from '../schemas/drptsf_sch.js';

const router = express.Router();

//inputs: email and password
//response: user_id and role

router.post('/login/submit', async (req, res) => {

    const {email, password} = req.body;

    try{
        
        const user = await Login.findOne({email: email})

        if (!user) {    //no login with given email
            console.log(`Email ${email} not found! (login.js)`)
            return res.status(400).json({ error: `Email ${email} not found!` });
        }

        if (user.password != password) {    //wrong password
            console.log(`Wrong password for ${email}! (login.js)`)
            return res.status(400).json({ error: `Wrong password for ${email}!` });
        }

        //if checks passed, send back user_id and role (successful login)
        //for doctor send doc_id
        if (user.role == 'doctor'){ 
            const doctorUser = await doctor.findOne({email: email})
            console.log(`Successful login for ${email}! (login.js)`)
            return res.status(201).json({user_id: doctorUser.doc_id, role:'doctor'});
        }
        //for patient send patient_id
        if (user.role == 'patient'){
            const patUser = await patient.findOne({email: email})
            console.log(`Successful login for ${email}! (login.js)`)
            return res.status(201).json({user_id: patUser.patient_id, role: 'patient'});
        }
        //for staff send staff_id
        if (user.role == 'staff'){
            const staffUser = await staff.findOne({email: email})
            console.log(`Successful login for ${email}! (login.js)`)
            console.log(user.role)
            return res.status(201).json({user_id: staffUser.staff_id, role: 'staff'});
        }
    }
    catch(err){
        console.log('Failure to login. (login.js)')
        res.status(400).json({ error: err.message });
    }

});

export default router;