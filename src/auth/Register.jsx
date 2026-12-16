import { useState } from "react";
import { useAuth } from "../AuthContext";
import { supabase } from "../supabaseClient";
export default function Register(){
    const [formData, setFormData] = useState({
        name:"",
        email:"",
        password:"",
        confirmPassword:"",
    });
    const [loading,setLoading] = useState(false);
    const [error, setError] = useState('');
    const {login: authLogin} = useAuth();
    
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    } ;


    const handleSubmit = async(e) =>{
        e.preventDefault();
        setError("");
        if(formData.password !== formData.confirmPassword){
            setError("Passwords don't match");
            return;
        }
        if(formData.password.length<6){
            setError("Password length should be greater than 6")
            return;
        }
        setLoading(true);
        try{
            const {data, error: signUpError} = await supabase.auth.signUp({
                email: formData.email.trim(),
                password: formData.password,
                options:{
                    data:{
                        full_name: formData.name.trim()
                    },
                },
            });
            if(signUpError){
                throw signUpError;
            }
            console.log("Registration Successful",data);
            authLogin?.(data.data);
        }catch(err){
            console.error("Registration Failed",err);
            setError(err.message || "Please Try Again");
        }finally{
            setLoading(false);
        }

    }
        
    return(
        <div>
            <h2>Create Account</h2>
            {error && <p role="alert">{error}</p>}
            <form onSubmit={handleSubmit} style={{display:"flex", flexDirection:"column"}}>
                <input 
                    type="text"
                    name="name"
                    placeholder="Username"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    />
                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    />
                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    required minLength={6}
                    />
                <input
                    type="password"
                    name="confirmPassword"
                    placeholder="Re-enter Password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    />
                    <div>
                        <button type="submit" disabled={loading}>{loading?"Creating Account":"Register"}</button>
                    </div>
            </form>
            <div>
                <p>Already have an account?<a href="/login">Login</a></p>
            </div>
        </div>
    )
}