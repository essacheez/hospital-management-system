import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cors from 'cors'

dotenv.config();

const app = express();

app.use(express.json())

app.use(cors())

mongoose.connect(process.env.MONG_URI)
.then(()=>{
    app.listen(process.env.PORT, ()=>{
    console.log(`listening on port ${process.env.PORT}`)
    console.log("Connected to Database\n")
})})
.catch((error)=>{
    console.log(error)
})

//Make your API calls for every usecase here


// ******* MY CODE ******** //

// route hanglers (each in individual file -> cleaner code)
import login from '../server/routes/login.js'
import signups from '../server/routes/signup.js'
import doctor from '../server/routes/doctor.js'
import patient from '../server/routes/patient.js'
import staff from '../server/routes/staff.js'
import search from '../server/routes/search.js'

// route middleware
app.use('/', login)
app.use('/signup', signups)
app.use('/doctor', doctor)
app.use('/patient', patient)
app.use('/staff', staff)
app.use('/search', search)
