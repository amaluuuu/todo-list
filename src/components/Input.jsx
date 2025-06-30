import {useState, useEffect} from 'react'
const Input=({onTaskAdd})=>{
    const[newTask,setNewTask]=useState("")
    const[valid,setValid]=useState(false)

    useEffect(()=> {
        if (newTask.length >=3){
            setValid(true);
        }
        else{
            setValid(false)
        }

    },[newTask])


    const handleSubmit=(event)=>{
        event.preventDefault()
        const value={
            text: newTask,
            id:Math.random(),
        }
        onTaskAdd(value)
    }
    return(
        <>
        Typed:{newTask}
             <form id="add task">
          <input className="task-input"
          placeholder="Add new task...."
          value={newTask}
          onChange={(event)=>{
            setNewTask(event.target.value)
          }}
          
          />
          <button
          className="Add task button"
          onClick={handleSubmit}
          disabled={!valid}>
            Add task</button>
          
        </form>
        </>
    )
}
export default Input