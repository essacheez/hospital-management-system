import mongoose from "mongoose";
const Schema = mongoose.Schema;

//schema for prescription collection
//all fields are compulsory
const prescriptionSchema = new Schema({
    prescription_id: {type: Number, required: true},
    patient_id: {type: Number, required: true},
    doctor_id: {type: Number, required: true},
    medicine: {type: String, required: true},
    payment: {type: Number, required: true}
});

const prescription = mongoose.model('prescription', prescriptionSchema); //create prescription model

export default prescription;   //export model