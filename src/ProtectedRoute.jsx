import { useLocation } from "react-router-dom";
import { useAuth } from "./AuthContext";
import { Navigate } from "react-router-dom";
export default function ProtectedRoute({children}){
    const {user,loading} = useAuth();
    const location = useLocation();
    if(loading){
        return <p>Loading...</p>
    }
    if(!user){
        return <Navigate to="/login" state={{from:location}} replace />
    }
    return children;
}