import mongoose from "mongoose";

const Schema = mongoose.Schema;

//schema for feedback collection
//all fields are compulsory

const feedbackSchema = new Schema({
    feedback_id: {type: Number, required: true},
    patient_id: {type: Number, required: true},
    staff_id: {type: Number, required: true},
    doctor_id: {type: Number, required: true},
    staff_rating: {type: Number, required: true},
    hospital_rating: {type: Number, required: true}
});

const feedback = mongoose.model('feedback', feedbackSchema); //create feedback model

export default feedback;   //export model