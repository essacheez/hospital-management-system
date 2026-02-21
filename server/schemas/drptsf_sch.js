import mongoose from 'mongoose';

const  Schema = mongoose.Schema;

//schemas for saving doctor, patient and staff details; all saved in one collection
//drptsf_sch = doctor, patient, staff schemas


//doctor needs all of the below fields 
const doctorSchema = new Schema({
    email: {type: String, required: true},
    password: {type: String, required: true},
    doc_id: {type: Number, required: true},
    name: {type: String, required: true},
    department: {type: String, required: true},
    years_of_experience: {type: Number, required: true}
})

//patient needs all of the below fields, besides gender (optional)
const patientSchema = new Schema({
    email: {type: String, required: true},
    password: {type: String, required: true},
    patient_id: {type: Number, required: true},
    name: {type: String, required: true},
    age: {type: Number, required: true},
    gender: {type: String, required: false}
})

//staff needs all of the below fields
const staffSchema = new Schema({
    email: {type: String, required: true},
    password: {type: String, required: true},
    staff_id: {type: Number, required: true},
    name: {type: String, required: true},
    years_of_experience: {type: Number, required: true}
})

const doctor = mongoose.model('doctor', doctorSchema); //create the model
const patient = mongoose.model('patient', patientSchema); //create the model
const staff = mongoose.model('staff', staffSchema); //create the model

export {doctor, patient, staff};   //export the model