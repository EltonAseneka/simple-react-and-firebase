
// import {auth} from  '../db/config/config'

export function List({todos,toggle,del, loggeduser}){
    
    // {console.log(todos.length)}
    {console.log(todos)}
   
//   const loggedUser =(auth?.currentUser?.uid ||auth?.currentUser?.providerData[0]?.displayName || auth?.currentUser?.providerData[0]?.email || "ANONYMOUS")
    // alert(loggedUser)
     var usersTodo =todos.filter(t=> t.loggeduser === loggeduser);


    return (
        <>
                <h4>Todo list </h4>
                <h5>Complete tasks {(()=>{
                        let completed =usersTodo.filter(t=> t.state);
                        return completed.length
                    
                })()}/{usersTodo.length} </h5>

                {usersTodo.length===0 && "NO TASKS TODAY"}

                <ol className="list-group">
                {usersTodo.map(t=>{
                    
                    return (
                    
                    <li key={t.id} className="list-group-item">
                        <label className='m--1' >
                                <input className="form-check-input "
                                checked={t.state}
                                onChange={e=>{toggle(t.docid,e.target.checked)}}
                                type="checkbox" />
                                {t.title}
                        </label>


                        <button className='btn btn-danger m-3' onClick={()=>{del(t.docid)}}>Delete</button>
                    </li>
                    )
            

                })}
                </ol>
        </>
    )
      
}