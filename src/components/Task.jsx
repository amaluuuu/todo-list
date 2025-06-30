import About from './About'
import Input from "./Input";
import Card from "./Card";
import { useState, useEffect } from 'react';

const Task = () => {
    

    const [taskList, setTasklist] = useState([]);

    const handleNewTask = async (newTask) => {
        const body = {
            task_id: newTask.id,
            task_name: newTask.text
        }
        await fetch(
            "http://localhost:8900",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(body)
            })
        await handleGetTasks()
    };

    const handleDelete = async (id) => {
        await fetch("http://localhost:8900/" + id, {
            method: "DELETE",
        })
        await handleGetTasks()
    };

    const handleGetTasks = async () => {
        const response = await fetch("http://localhost:8900")
        const data = await response.json()
        setTasklist(data.map((item) => ({
            id: item.task_id,
            text: item.task_name
        })))
        console.log(data)
    }

    useEffect(() => {
        handleGetTasks()
    }, [])

    return (
        <>
            <div>
                <header>
                    <h1 className="App">TO DO LIST</h1>
                </header>

                <div id="tasks">
                    <About />

                    <Input onTaskAdd={handleNewTask} />

                    {taskList.map((task) => (
                        <Card
                            key={task.id}
                            id={task.id}
                            text={task.text}
                            onDelete={handleDelete}
                        />
                    ))}
                </div>
            </div>
        </>
    );
};

export default Task;
