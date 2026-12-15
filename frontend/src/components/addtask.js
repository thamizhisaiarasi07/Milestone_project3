import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
    function AddTask({addTask}){
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("");
    const[priority,setPriority] = useState("");
    const[dueDate, setDueDate] = useState("");

    const navigate = useNavigate();

        const handleSubmit = (event) => {
        event.preventDefault();

       const taskSchema = new mongoose.Schema({
    taskId: Number,
    title: String,
    description: String,
    userId: Number,
    categoryId: Number,
    status: String,
    priority: String,
    dueDate: Date
});

        addTask(newTask);

        navigate("/");
    };

        return(
            <div>
                <h1> Task Manager App</h1>
                <h2> Add Task</h2>
                <form class="basic-form" onSubmit={handleSubmit}>
                    <label> Task Title</label>
                    <input type="text" value={title} onChange={(event) => setTitle(event.target.value)}/>
                    <br/>
                       <label> Task Description</label>
                    <input type="text" value={description} onChange={(event) => setDescription(event.target.value)}/>
                    <br/>
                    <label> Task Status</label>
                    <input type="text" value={status} onChange={(event) => setStatus(event.target.value)}/>
                    <br/>
                    <label> Task priority</label>
                    <input type="text" value={priority} onChange={(event) => setPriority(event.target.value)}/>
                    <br/>
                    <label> Task Duedate</label>
                    <input type="text" value={dueDate} onChange={(event) => setDueDate(event.target.value)}/>
                    <br/>
                    <button >Add Task </button>

                </form>
        </div>
        )

    }
    export default AddTask;