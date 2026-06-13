import { useState } from 'react'
// import {auth} from  '../db/config/config'

export function NewForm({addTodo ,username}){

    const [newItem, setNewItem] = useState(" ")
    // const [todos, setTodos] = useState([])
  
//    setNewItem(" ");
    // console.log(username,uid)
    // console.log(auth?.currentUser)
    // console.log(auth?.currentUser?.uid)
    // console.log(auth?.currentUser?.displayName)

    return(
    <>
            <h1 className='d-center'> {username}`s   Simple TODO for learning {

            } </h1>

            <div className="input-group mb-3" style={{width:'50%'}}>
                <input type="text" className="form-control" value={newItem}
                onChange={e=>{setNewItem(e.target.value)}}  
                
                placeholder="New Item" aria-label="New Item" aria-describedby="button-addon2"/>
                <button onClick={()=>{addTodo(newItem,setNewItem)}} className="btn btn-outline-primary" type="button" id="button-addon2">ADD</button>
            </div>

    </>

    )
}