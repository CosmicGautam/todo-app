import { useEffect, useRef, useState} from "react";
import { useAuth } from "./AuthContext";
import { useNavigate } from "react-router-dom";
import { fetchTodos, createTodo, deleteTodo, updateTodo } from "./services/todoService";

const STATUSES =[
            {id:`todo`, label:`Todo`},
            {id:`inprogress`, label:`In Progress`},
            {id:`completed`, label:`Completed`},
        ];
const  CATEGORIES = ['Groceries','Work','Personal','Study','Other'];
export default function Home(){    

        const [todos, setTodos] = useState([]);
        const [title, setTitle] = useState('');
        const[category, setCategory] = useState(CATEGORIES[0]);
        const [description, setDescription] = useState('');
        const {user, profile, logout} = useAuth();
        const navigate = useNavigate();
        const [loading, setLoading] = useState(true);
        const [submitting, setSubmitting] = useState(false);
        const [error,setError] =useState(""); 

        useEffect(()=>{
            if(!user?.id){
                setTodos([]);
                setLoading(false);
                return;
            }

            let active = true;
            setLoading(true);
            setError("");

            fetchTodos(user.id)
            .then((rows)=>{
                console.log("Fetched todos", rows);
                if(active) setTodos(rows);
            })
            .catch((err) =>{
                console.error("Error:", err);
                if(active) setError(err.message || "Failed to load todos");
            })
            .finally(()=>{
                if(active) setLoading(false);
            })
        },[user?.id]);



        const handleLogout= async() =>{
            await logout();
            navigate("/login", {replace:true});
        };

        const handleAddTodo = async (e) =>{
            e.preventDefault();
            if(!title.trim()) return;
            setSubmitting(true);
            setError("");
            try{
                const newTodo = await createTodo( {
                    userId: user?.id,
                    title,
                    status: 'todo',
                    description,
                    category,
                });
                setTodos((prev)=>[newTodo,...prev]);
                setTitle('');
                setDescription('');
            }catch(err){
                setError(err.message || "Failed to create todo")
            }finally{
                setSubmitting(false);
            }
        };

        const handleStatusChange = async (id, newStatus) =>{
            if(!user?.id) return;
            setError("");
            const previousTodos = todos;
            setTodos((prevTodos)=>
                prevTodos.map((todo)=> todo.id === id ? {...todo, status: newStatus}: todo)
            );
            try{
                const updated =  await updateTodo(id, user.id, {status: newStatus});
                setTodos((prevTodos)=>
                prevTodos.map((todo)=>(todo.id === id ? updated:todo))
                );
            }catch(err){
                setTodos(previousTodos);
                setError(err.message || "Failed to update status")
            }
        };

        const handleDelete = async (id)=>{
            if (!user?.id) return;
            setError("");
            const previousTodos = todos; 
            setTodos((prevTodos)=>
            prevTodos.filter((todo)=> todo.id !== id)
            );
            try{
                await deleteTodo(id,user.id);
            }catch(err){
                setTodos(previousTodos);
                setError(err.messsage || "Failed to delete todo")
            }
        };

        return(
            <div>
                <h1>Welcome, {profile?.username || user?.email}</h1>
                <button onClick={handleLogout}>Log Out</button>
            <h2 style={{margin:"10px"}}>Task Board</h2>

            <form onSubmit={handleAddTodo} style={{display:'flex', gap:'10px', marginBottom:'24px', marginLeft:'24px'}}>
            <input type="text" placeholder="Enter Title" 
                value={title} 
                onChange={(e)=> setTitle(e.target.value)}
                style={{padding:'8px'}} />
            <input type="text" placeholder="Description (Optional)"
                value={description} 
                onChange={(e)=> setDescription(e.target.value)}
                style={{padding:"8px"}} />
            <select value={category}
                onChange={(e)=> setCategory(e.target.value)}
                style={{padding:'8px'}}>
                    {CATEGORIES.map((cat)=>(
                    <option key={cat} value={cat}>{cat}</option>
                    ))}
            </select>
            <button type="submit">Add Task</button>
            </form>

            {loading ? (
                <p>Loading tasks...</p>):(

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
                {STATUSES.map((col)=>{
                    const colTodos = todos.filter((todo)=> todo.status === col.id);
                    return(
                        <div key={col.id} style={{padding:"10px"}}>
                            <h3>{col.label}({colTodos.length})</h3>
                            {colTodos.map((todo)=>(
                                <div key={todo.id} >
                                    <h4 style={{}}>{todo.title}</h4>
                                    <span style={{ padding:"3px", fontSize:"16px"}}>{todo.description}</span>
                                    <br />
                                    <span>{todo.category}</span>
                                    <br />
                                    <select value={todo.status} 
                                    onChange={(e)=> handleStatusChange(todo.id, e.target.value)}
                                    style={{padding:"5px"}}
                                    >
                                        {STATUSES.filter((s)=>{
                                            if (todo.status==='todo'){
                                                return s.id==='todo' || s.id === 'inprogress';
                                            }
                                            if(todo.status==='inprogress'){
                                                return s.id==='todo' || s.id === 'inprogress' || s.id === 'completed';
                                            }
                                            if(todo.status==='completed'){
                                                return s.id==='completed';
                                            }
                                        })
                                        .map((s)=>(
                                            <option key={s.id} value={s.id}>
                                                {s.label}
                                            </option>
                                        ))}
                                    </select>
                                    
                                    {todo.status ==='completed'&&(
                                    <button type="button" 
                                    onClick={()=> handleDelete(todo.id)} 
                                    style={{ margin:"5px", padding:"5px"}}>
                                        Remove
                                    </button>
                                    )}
                                </div>

                            ))}
                        </div>
                    )
                })}
            </div>
            )}
        </div>
        ) 
}