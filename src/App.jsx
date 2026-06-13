import { useState ,useEffect} from 'react';

import { firestore } from '../src/db/config/config';
import {auth} from  '../src/db/config/config'

import { getDocs,collection,addDoc ,deleteDoc,updateDoc,orderBy,doc, Timestamp,query} from 'firebase/firestore';
import { onAuthStateChanged} from 'firebase/auth'

import {NewForm} from './components/Form'
import { List } from './components/List'
import { AuthWithEmail ,AuthWithGoogle,SignOut} from './components/auth'



function App() {
// const loggeduser = (auth?.currentUser?.uid || crypto.randomUUID());
const listCollection = collection(firestore,"Todo_list")

const [todos, setTodos] = useState([])
const [loggeduser,setLoggeduser] = useState(crypto.randomUUID())
const [username,setUsername] = useState("ANOYMOUSE")

const [loading,setLoading] = useState(true)






const getTodos=async()=>{
      try {
        // const data = await getDocs(listCollection)

        let  data = await getDocs(query(listCollection, orderBy("sorttime", "asc")));



        const cleanData = data.docs.map((doc)=>({
          docid:doc.id,
          ...doc.data()
        }))

        // console.log(cleanData)

        return cleanData;
      } catch (error) {
        console.error(error)
      }
  }


  


// const [newItem, setNewItem] = useState(" ")
//  console.log(Timestamp.now())

  
  async function addTodo(title,setNewItem){
    // alert("ADDING")
    if(title === " ") return
    
    try {

      await addDoc(listCollection,{title,state:false,loggeduser,sorttime:Timestamp.now(),storedate:new Date().toDateString()})


          setTodos((currentTodos)=>{
                return [
                  ...currentTodos,
                  {id:loggeduser,title,state:false}
                ]
          })

    setNewItem("")
      
    } catch (error) {
      console.log(error)
    }


    console.log(todos.length)
    console.log(todos)
    
  }






useEffect(()=>{
  const unSub = onAuthStateChanged(auth,async(user)=>{
    if(user){
      console.log(user)
      setLoggeduser(user?.uid)
      setUsername(user?.displayName || user?.email)
      setLoading(false)
     let mylist =  await getTodos();

      (mylist?setTodos(mylist):setTodos([]))

    }else{
      alert("LOG IN")
    }
  
  })
  return unSub;
},[])

useEffect(()=>{
  const changed = (async()=>{
    let mylist =  await getTodos();

      (mylist?setTodos(mylist):setTodos([]))

  })
  return changed;
},[todos])


  
  //The function runs every time the array changes



async  function toggle (id,state){
  console.log(state)
  try {
      // let delDoc = doc(firestore,"Todo_list",id);
    let collectionref =  doc(listCollection,id);
    let updatstate = await updateDoc(collectionref,{state:state})
    let updatedList = await getTodos();
    console.log(updatstate,"UPDATED");
    setTodos(updatedList)
    // setTodos((currentValue)=>{
    //   return currentValue.map(value=>{
        
    //     return( (value.id===id) ? {...value, state} : value )
        
    //     // return todos.id===id && {...todos, state}//did not work because the equal ID was the only one being filled
    //   })

    // })


  } catch (error) {
    console.log(error)
  }
    console.log(todos)

    
  }

  const del=async(id)=>{
    try {
      // let delDoc = doc(firestore,"Todo_list",id);
      let delDoc = doc(listCollection,id);
      
      await deleteDoc(delDoc)
      console.log("DELETED")
          // setTodos((currentTodos)=>{
          //   return currentTodos.filter(todo=> todo.id !== id )
          // })

            
    } catch (error) {
      console.log(error)
      
    }


  }


  return (
    <>
    <div style={{marginTop:"2%",marginLeft:"35%"}}>
    <AuthWithEmail/>
    <AuthWithGoogle/>
    <SignOut/>
    </div>
   <div className="d-flex align-items-center justify-content-center" style={{ height: '70vh',width:'100vw' ,flexDirection:'column'}}>

    <NewForm addTodo={addTodo} username={username} uid={loggeduser} />
    <List todos={todos} toggle={toggle} del={del} username={username} loggeduser={loggeduser}  />


    </div>
    </>
  )
}

export default App
