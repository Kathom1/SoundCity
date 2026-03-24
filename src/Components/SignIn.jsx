import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const SignIn = () => {
    const [username, setUsername] = useState("")//username hook
    const [password, setPassword] = useState("")//password hook
    const [loading, setLoading] = useState("")//loading hook
    const [error, setError] = useState("")//error hook
    const navigate = useNavigate()

    //Function to handle submit
    const submit = async (e) => {
        e.preventDefault()
        //Update loading hook
        setLoading("Please wait")

        try {
            //Create new object - Firm data to add username and password
            const data = new FormData()
            data.append('username', username)
            data.append('password', password)
            //connection to our backend api
            const response = await axios.post("https://stacykiboko.alwaysdata.net/api/signin", data)
            console.log(response)
            //reset loading hook to be empty
            setLoading("")
            //check if response has a user item
            if (response.data.user) {
                //if user is found save the details in local storage
                localStorage.setItem("user",JSON.stringify(response.data.user))
                //redirect to home page
                navigate("/")
            } else {
                //if user not found show an error
                setError(response.data.message)
            }
            setUsername("")
            setPassword("")
        }catch(error){
            setLoading("")
            setError(error.data.message)
        }
    }

    return (
        <div className="row justify-content-center mt-4 p-2">
            <div className="col-md-6 card shadow">
                {loading}
                {error}
                <h2 className="text text-center mt-2 mb-3">Sign In</h2>
                <form onSubmit={submit}>
                    <input type="text" placeholder="Username"
                        className="form-control"
                        required
                        value={username}
                        onChange={(e) => setUsername(e.target.value)} />
                    <br />
                    {username}

                    <input type="password" placeholder="Password"
                        className="form-control"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)} />
                    <br />
                    {password}

                    <div className="text-center">
                        <input type="submit" value="Sign In" className="button w-100" />
                    </div>
                    <p className="text-center" >Don't have an account? <br /><Link to="/signup" >Sign up</Link></p>
                </form>
            </div>
        </div>
    )
}

export default SignIn
