import { useEffect, useState } from "react";
import { userDetailsApi } from "../services/Api";
import Navbar from "../components/Navbar";
import { logout } from "../services/Auth";
import { useNavigate,Navigate } from "react-router-dom";
import isAuthenticated from "../services/Auth";
function Dashboard(){
    const navigate=useNavigate();
   const[user,setUser]= useState({name:"",email:"",localId:""})
   useEffect(()=>{
    if(isAuthenticated){


    
     userDetailsApi().then((response)=>{
        
         setUser({
            name:response.data.users[0].displayName,
            email:response.data.users[0].email,
            localId:response.data.users[0].localId,
           
         })

     })}

   },[])
   const logoutUser=()=>{
    logout();
    navigate('/login');
   }
 if(!isAuthenticated()){
      // redirect to userpage
      return <Navigate to="/login" />;
   //    navigate("/dashboard");

   }
    return(
        <>
        <Navbar logoutUser={logoutUser}/>
        <main role="main" className="container mt-5">
            <div className="container">
              <div className="text-center mt-5">
                <h3>Dashboard page</h3>
                {user.name&&user.email&&user.localId ?
               (<div>
                    <p className="text-bold " >Hi {user.name}, your Firebase ID is {user.localId }</p>
                <p>Your email is {user.email}</p>

                </div>):<p>Loading...</p>
                }
                
              </div>
            </div>
        </main>
        </>
    )

}
export default Dashboard;