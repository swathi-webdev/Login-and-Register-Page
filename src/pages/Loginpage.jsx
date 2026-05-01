import "./Loginpage.css";
import {LoginApi} from "../services/Api";
import { storeUserData } from "../services/Storage";
import { useState } from "react";
import isAuthenticated from "../services/Auth";
import { Link, Navigate, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
function Loginpage(){
    const initialStateErrors={
    email:{required:false},
    password:{required:false},
    name:{required:false},
    custom_error:null

  };
   const[inputs,setInputs]=useState(
      {
         email:"",
         password:"",
        
      }
  );
  const handleInput=(event)=>{
      setInputs({...inputs,[event.target.name]:event.target.value})
      
   }
  const [errors,SetErrors]=useState(initialStateErrors);
  const [loading,setLoading]=useState(false);
  const handleSubmit=(event)=>{
   

   
   event.preventDefault();
   
   let errors={...initialStateErrors};
   let hasError=false;
  
   if(inputs.email==""){
      errors.email.required=true;
     hasError=true;
   }
   if(inputs.password==""){
      errors.password.required=true;
      hasError=true;
   }
   if(!hasError){
      // login api request
      setLoading(true)
      LoginApi(inputs).then((response)=>{
         storeUserData(response.data.idToken);
         alert("Registration successful.");
           navigate("/dashboard");
      }).catch((err)=>{
        if(err.code="ERR_BAD_REQUEST"){
           SetErrors({...errors,custom_error:"Invalid Credientials"});

        }
          
       
    
      }).finally(()=>{
         setLoading(false);
      })

   }

   SetErrors({...errors});

}
  if(isAuthenticated()){
      // redirect to userpage
      return <Navigate to="/dashboard" />;
   //    navigate("/dashboard");

   }
 
    return(

        <>
        <Navbar/>
        <section className="login-block">
            <div className="container">
                <div className="row ">
                    <div className="col login-sec">
                        <h2 className="text-center">Login Now</h2>
                        <form onSubmit={handleSubmit} className="login-form" action="">
                        <div className="form-group">
                            <label htmlFor="exampleInputEmail1" className="text-uppercase">Email</label>
                            <input type="email"  className="form-control" onChange={handleInput} name="email"  id="" placeholder="email"  />
                            {errors.email.required?
                            (<span className="text-danger" >
                                Email is required.
                            </span>):null}
                        </div>
                        <div className="form-group">
                            <label htmlFor="exampleInputPassword1" className="text-uppercase">Password</label>
                            <input  className="form-control" type="password"onChange={handleInput}  name="password" placeholder="password" id="" />
                            {errors.password.required?
                            (<span className="text-danger" >
                                Password is required.
                            </span>):null}
                        </div>
                       {loading ?
                 (<div className="text-center">
                    <div
                      className="spinner-border text-primary"
                      role="status"
                    >
                      <span className="sr-only">
                        Loading...
                      </span>
                    </div>
                  </div>  ):null}
                  {errors.custom_error?
                            (<span className="text-danger" >
                            <p>{errors.custom_error}</p>
                            </span>):null}
                            <input  type="submit" className="btn btn-login float-right" disabled={loading}  value="Login" />
                        
                        <div className="clearfix"></div>
                        <div className="form-group">
                        Create new account ? Please <Link to="/register" >Register</Link>
                        </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
        
       
        </>    
    )
}
export default Loginpage;