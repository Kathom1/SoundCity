import axios from "axios";
import React, { useState } from "react";
import { Link } from "react-router-dom";

const SignUp = () => {
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [phone, setPhone] = useState("")
    //
    const[loading,setLoading] = useState("")//Message displayed when account is being created
    const[success,setSuccess] = useState("") //Message displayed when account is created successfully
    const[error,setError] = useState("") //Message displayed when error occurs
    //Function to handle submit 
    const submit = async (e) => {
        e.preventDefault()// Prevents browser from refreshing
        //Update the loading hook with a message
        setLoading("Please wait as account is being created")
        //Error handling
        try{
            //Put updated data from hooks in a data variable and create a form data
            const data = new FormData()
            data.append('username',username)
            data.append('email',email)
            data.append('password',password)
            data.append('phone',phone)
            //Post the data to the backend API with the help of axios
            const response = await axios.post("https://stacykiboko.alwaysdata.net/api/signup",data)
            //After posting the data to the backend reset the loading hook to be empty
            setLoading("")
            //Update the success hook with suc
            setUsername("")
            setEmail("")
            setPassword("")
            setPhone("")
        } catch(error){
            //Reset the setLoading hook to be empty
            setLoading("")
            //Capture the error message
            setError(error.message``) 
        }
    }
    return (
        <div className="row justify-content-center mt-4 p-2">
            <div className=" col-md-6 card shadow">
                {loading}
                {error}
                {success}
                <h2 className="text-center text mt-2 mb-3">Sign Up</h2>
                <form onSubmit={submit}>
                    <input type="text" placeholder="Enter Username"
                    className="form-control"
                    required
                    value={username}
                    onChange={(e)=>setUsername(e.target.value)}/>
                    <br />
                    {username}

                    <input type="email" placeholder="Enter Email"
                    className="form-control"
                    required
                    value={email}
                    onChange={(e)=>setEmail(e.target.value) }/>
                    <br />
                    {email}

                    <input type="password" placeholder="Enter Password"
                    className="form-control"
                    required 
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}/>
                    <br />
                    {password}

                    <input type="text" placeholder="Enter Phone"
                    className="form-control"
                    required 
                    value={phone}
                    onChange={(e)=>setPhone(e.target.value)}/>
                    <br />
                    {phone}

                    <div className="text-center">
                        <input type="submit" value="Sign Up" className="button" />
                    </div>
                </form>
                <p className="text-center ">Already have an account?<br /><Link to="/signin">Sign In</Link></p>
            </div>
        </div>

    )
}

export default SignUp
