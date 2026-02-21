import mongoose from "mongoose";

const Schema = mongoose.Schema;

//schema for appointment collection
//all fields are compulsory besides diagnosis and admit period
//this is because these are fields to be updated later by doctor and staff respectively
const appointmentSchema = new Schema({
    appointment_id: {type: Number, required: true},
    patient_id: {type: Number, required: true},
    doctor_id: {type: Number, required: true},
    staff_id: {type: Number, required: true},
    date: {type: String, required: true},
    diagnosis: {type: String, required: false},
    admit_period: {type: Number, required: false}
});

const appointment = mongoose.model('appointment', appointmentSchema); //create appointment model

export default appointment;   //export model