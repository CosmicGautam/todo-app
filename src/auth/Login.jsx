import { useState } from "react";
import { useAuth } from "../AuthContext";
import { supabase } from "../supabaseClient";
export default function Login(){
    const [formData, setFormData] = useState({
        email:"",
        password:""
    });
    const [error, setError] =useState("");
    const [loading, setLoading] = useState(false);

    const {login:authLogin} = useAuth();

    const handleChange = (e) =>{
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    }

    const handleSubmit = async(e) =>{
        e.preventDefault();
        setError("");
        setLoading(true);

        try{
            const data = await supabase.auth.signInWithPassword({
                email: formData.email, 
                password: formData.password});
            console.log("Login Successful",data);
            authLogin(data);
        }catch(err){
            console.error("Error Logging In ", err);
            setError(err.message || "Invalid Credentials");
        }finally{
            setLoading(false);
        }
    }

    return(
        <>
            <h1>Login</h1>
            <div>
                <form onSubmit={handleSubmit}>
                    <input
                        name="email"
                        type="email"
                        placeholder="Email"
                        onChange={handleChange}
                        required
                    />
                    <input
                        name="password"
                        type="password"
                        placeholder="Password"
                        onChange={handleChange}
                        required
                    />
                    <button type="submit" disabled={loading}>{loading?"Logging In..":"Log In"}</button>
                </form>
            </div>
        </>
    )
}