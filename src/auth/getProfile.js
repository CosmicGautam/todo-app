import { defer } from "rxjs";
import { supabase } from "../supabaseClient";

export function getProfile$(userId){
    return defer(()=>{
        from(
            supabase
                .from("profiles")
                .select("id, username, email, created_at")
                .eq("id", userId)
                .maybeSingle()
        )
        .pipe(
            map(({data,error}) =>{
                if(error) throw error;
                return data;
            }),
            catchError((err) => throwError(()=> err))
        );
    })
}