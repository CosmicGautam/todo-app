import { useEffect, useState } from "react";
import { useAuth } from "../AuthContext";
import { supabase } from "../supabaseClient";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { loginResult$, triggerLogin } from "./LoginStream";
export default function Login(){
    const [formData, setFormData] = useState({
        email:"",
        password:""
    });
    const [error, setError] =useState("");
    const [loading, setLoading] = useState(false);

    const {login:authLogin} = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || '/';

    // useEffect(()=>{
    //     const subscription = loginResult$.subscribe((result)=>{
    //         setSubmitting = false;
    //         if(result.ok){
    //             setError(""),
    //             authLogin?.(result.data);
    //             navigate("/", {replace:true});
    //         }else{
    //             setError(result.error);
    //         }
    //     })
    //     return ()=> subscription.unsubscribe();
    // },[authLogin, navigate]);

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
        // triggerLogin({email,password});
        try{
            const {data, error} = await supabase.auth.signInWithPassword({
                email: formData.email.trim(), 
                password: formData.password
            });
            if(error) throw error;
            console.log("Login Successful",data);
            authLogin?.(data);
            navigate(from, {replace: true});
        }catch(err){
            setError(err.message || "Invalid Credentials");
        }finally{
            setLoading(false);
        }
    };

    return(
        <>
            <h1>Login</h1>
            {error && <p role="alert">{error}</p>}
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
                    <div>
                        <button type="submit" disabled={loading}>{loading?"Logging In..":"Log In"}</button>
                    </div>
                </form>
                <div>
                    <p>Don't have an account?<a href="/register">Register</a> </p>
                </div>
            </div>
        </>
    )
}