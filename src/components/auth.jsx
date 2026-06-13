import {auth,googlePrivider} from  '../db/config/config'
import { createUserWithEmailAndPassword ,signInWithPopup,signOut } from 'firebase/auth'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';


export function AuthWithEmail(){

const [show, setShow] = useState(false);

const [email,setEmail] = useState("");
const [pass,setPass] = useState("");

const handleClose = () => setShow(false);
const handleShow = () => setShow(true);


const signIn =async()=>{
    try {
        console.log({email,pass})
       const sign =  await createUserWithEmailAndPassword(auth,email,pass);
      console.log(sign.user.getIdToken)  
    } catch (error) {
        console.error({code:error.code,message:error.message})
    }
}



  return (
    <>

      <Button variant="primary" onClick={handleShow}>
        Email Sign In
      </Button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Modal heading</Modal.Title>
        </Modal.Header>
        <Modal.Body>
                    <div>
                        <div className="row mb-3">
                            <label className="col-sm-2 col-form-label">Email</label>
                            <div className="col-sm-10">
                            <input type="email" className="form-control" id="inputEmail3"
                                onChange={(e)=>{setEmail(e.target.value)}}
                            />
                            </div>
                        </div>
                        <div className="row mb-3">
                            <label  className="col-sm-2 col-form-label">Password</label>
                            <div className="col-sm-10">
                            <input type="password" className="form-control" id="inputPassword3"
                                onChange={(e)=>{setPass(e.target.value)}}

                            />
                            </div>
                        </div>

                       <div className="d-grid gap-2">
                        <button className="btn btn-primary" onClick={()=>{signIn()}} type="button">Sign IN</button>
                        
                        </div>
                        </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          
        </Modal.Footer>
      </Modal>
    </>
  );


    
}


export function AuthWithGoogle(){


// const [email,setEmail] = useState("");
// const [pass,setPass] = useState("");

const signIn =async()=>{
    try {
        const signed = await signInWithPopup(auth,googlePrivider)
        console.log(signed)
    } catch (error) {
       console.error(error.message)
    }
}




  return (
    <>
        <button style={{marginLeft:"10%"}} onClick={()=>{signIn()}} className=' btn btn-primary'>SIGN IN WITH GOOGLE</button>
    </>
  );

   
}

export function SignOut(){
    const signout =async()=>{
    try {
         await signOut(auth);
        
        alert('LOGGED OUT')
    } catch (error) {
       console.error(error)
    }
}




  return (
    <>
        <button style={{marginLeft:"10%"}} onClick={()=>{signout()}} className=' btn btn-danger'>SIGN OUT</button>
    </>
  );
}
