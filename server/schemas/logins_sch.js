import mongoose from 'mongoose';

const  Schema = mongoose.Schema;

//login NEEDS to have an email, password and role
//we will also use this schema to check during signup if the email already exists
const loginSchema = new Schema({
    email: {type: String, required: true},
    password: {type: String, required: true},
    role: {type:String, required: true}
})

const login = mongoose.model('login', loginSchema); //create the model

export default login;   //export the model