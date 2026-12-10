import data from "bootstrap/js/src/dom/data.js";
import { supabase } from "../supabaseClient";


const TABLE = "todos";
export async function fetchTodos(userId){
    const{data, error} = await supabase
    .from(TABLE)
    .select("*")
    .eq("user_id", userId)
    .order("created_at", {ascending: false});
    if(error) throw error;
    return data ?? [];
}

export async function createTodo({userId, title, status="Todo", category="Personal", description=""}){
    const cleanTitle = title.trim();
    if(!userId) throw new Error("You must be logged in");
    if(!cleanTitle) throw new Error("Title is required");

    const{data,error} = await supabase
    .from(TABLE)
    .insert({
        user_id: userId,
        title: cleanTitle,
        status,
        category,
        description: description.trim()||null,
    })
    .select()
    .single();

    if(error) throw error;
    return data;
}

export async function updateTodo(id, userId, updates){
    const {data,error} = await supabase
    .from(TABLE)
    .update(updates)
    .eq("id", id)
    .eq("user_id", userId)
    .select()
    .single();

    if(error) throw error;
    return data;
}

export async function deleteTodo(id, userId){
    const{error} = await supabase
    .from(TABLE)
    .delete()
    .eq("id", id)
    .eq("user_id", userId);
    if(error) throw error;
}