import { of, defer, from, exhaustMap, map, catchError, Subject } from "rxjs";
import { supabase } from "../supabaseClient";

const loginSubmit$ = new Subject();
export const loginResult$ = loginSubmit$.pipe(
    exhaustMap(({email, password}) => 
        defer(()=>
        from(
            supabase.auth.signInWithPassword({
                email: email.trim(),
                password,
            })
        )
        .pipe(
            map(({data,error})=>{
                if(error) throw error;
                return {ok: true, data, error: null};
            }),
            catchError((err)=>
            of({
                ok: false,
                data: null,
                error: err?.message || "Invalid Credentials",
            }))
        )
        )
    )
)

export function triggerLogin(credentials){
    loginSubmit$.next(credentials);
}