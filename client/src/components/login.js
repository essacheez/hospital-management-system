import '../styles/login.css'
import {Link} from 'react-router-dom'
import { helperEmail } from '../helperFunctions'
import { useState } from 'react'
import { useNavigate } from "react-router-dom";

//userChange, changes user id in main app.js which then passes it on as a prop to other components
const Login = ({userChange, nameChange, depChange, typeChange})=>{

    const navigate = useNavigate();

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState(null)

    const sendLogin = async (e) => {

        e.preventDefault()

        //check if email is valid
        const checkEmail = helperEmail(email)
        if (!checkEmail) {
            console.log("Invalid Email")
            return
        }

        const login = {email, password}
        console.log(login)

        // send GET request to server and get response
        const req = await fetch("/login/submit", {
            method: "POST",
            body: JSON.stringify(login),
            headers: {"Content-Type": "application/json"}
        })
        const res = await req.json();

        // if response is good, redirect to relevant user page, else display error
        if (req.status >= 200 && req.status < 300) {
            console.log(res.role)
            userChange(res.user_id) //change user id in main app.js
            typeChange(res.role)
            console.log(`Successful login by ${res.user_id}! Role: '${res.role}'}`)
        }
        else {
            setError(res.error);
            return
        }

        if (res.role === "doctor") {
            //get doctor name and department
            const req2 = await fetch("/doctor", {
                method: "POST",
                body: JSON.stringify({doc_id: res.user_id}),
                headers: {"Content-Type": "application/json"}
            })
            const res2 = await req2.json();

            if (req2.status >= 200 && req2.status < 300) {
                nameChange(res2.name)
                depChange(res2.department)

                console.log(`name is ${res2.name} and department is ${res2.department}`)
            }
            else {
                setError(res2.error);
                return
            }
            //route to doctor page
            navigate("/doctor")
        }
        else if (res.role === "staff") {
            const req2 = await fetch("/staff", {
                method: "POST",
                body: JSON.stringify({st_id: res.user_id}),
                headers: {"Content-Type": "application/json"}
            })
            const res2 = await req2.json();

            if (req2.status >= 200 && req2.status < 300) {
                nameChange(res2.name)
            }
            else {
                setError(res2.error);
                return
            }
            navigate("/staff")
        }
        else if (res.role === "patient") {
            const req2 = await fetch("/patient", {
                method: "POST",
                body: JSON.stringify({pat_id: res.user_id}),
                headers: {"Content-Type": "application/json"}
            })
            const res2 = await req2.json();

            if (req2.status >= 200 && req2.status < 300) {
                nameChange(res2.name)
            }
            else {
                setError(res2.error);
                return
            }
            navigate("/patient")
        }
    }

    return (        
        <div className="login-page">
            <div className="login-header"> Hospital Management <span class="lib-name">System</span></div>
            <div className='partition'></div>
            <form className='form' onSubmit={sendLogin}>
                <div >
                    <input className="user-inp" type='text' required placeholder='username' onChange={(e) => setEmail(e.target.value)} />
                </div>
               <div>
                    <input className="pass-inp" type='text' required placeholder='password' onChange={(e) => setPassword(e.target.value)} />
               </div>
               <div>
                <button className="sub-button">Login</button>
               </div>
                
            </form>
            <div className="question">Don't have an account? <Link to='/signup'>Sign Up</Link> </div>

            {error && <span className="error">{error}</span>}

        </div>
    )
}

export default Login

