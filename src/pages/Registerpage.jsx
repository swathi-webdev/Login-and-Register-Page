import { useState } from 'react';
import './Registerpage.css';
import RegisterApi from "../services/Api";
import {storeUserData} from '../services/Storage';
import isAuthenticated from '../services/Auth';
import { Link, Navigate, useNavigate } from "react-router-dom";
import Navbar from '../components/Navbar';

function Registerpage() {
   const navigate = useNavigate();
   const initialStateErrors={
      email:{required:false},
      password:{required:false},
      name:{required:false},
      custom_error:null
   };
   const[errors,SetErrors]=useState(initialStateErrors);
const[loading,setLoading]=useState(false);
const handleSubmit=(event)=>{
  
   
   event.preventDefault();
   
   let errors={...initialStateErrors};
   let hasError=false;
   if(inputs.name==""){
   errors.name.required=true;
   hasError=true;
   }
   if(inputs.email==""){
      errors.email.required=true;
     hasError=true;
   }
   if(inputs.password==""){
      errors.password.required=true;
      hasError=true;
   }
   if(hasError!=true){
      // register api request
      setLoading(true)
      RegisterApi(inputs).then((response)=>{
         storeUserData(response.data.idToken);
         alert("Registration successful.");
           navigate("/dashboard");
      }).catch((err)=>{
         if(err.response.data.error.message=="EMAIL_EXISTS"){
            SetErrors({...errors, custom_error: "Email already exists."})
         }else if(String(err.response.data.error.message).includes('WEAK_PASSWORD')){
             SetErrors({...errors, custom_error: "password should  be at least 6 characters"})
         }
      }).finally(()=>{
         setLoading(false);
      })

   }

   SetErrors({...errors});

}
   const[inputs,setInputs]=useState(
      {
         email:"",
         password:"",
         name:""
      }

   )
   const handleInput=(event)=>{
      setInputs({...inputs,[event.target.name]:event.target.value})
        if(isAuthenticated()){
      // redirect to userpage
      return <Navigate to="/dashboard" />;
   //    navigate("/dashboard");

   }
   }
 

  return (
    <>
    <Navbar/>
      <section className="register-block">
        <div className="container">
          <div className="row">
            <div className="col register-sec">

              <h2 className="text-center">Register Now</h2>

              <form onSubmit={handleSubmit}className="register-form">

                <div className="form-group">
                  <label htmlFor="name" className="text-uppercase">
                    Name 
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    name="name" onChange={handleInput}
                  />
                {errors.name.required?
                  (<span className="text-danger">
                    Name is required.
                  </span>):null}
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="text-uppercase">
                    Email
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    name="email"  autoComplete="email"  onChange={handleInput}
                  />
                  {errors.email.required?
                  (<span className="text-danger">
                    Email is required.
                  </span>  ):null}
                </div>

                <div className="form-group">
                  <label htmlFor="password"   autoComplete="current-password" className="text-uppercase">
                    Password
                  </label>

                  <input
                    type="password"
                    className="form-control"
                    name="password" onChange={handleInput}
                  />
                {errors.password.required?
                  (<span className="text-danger">
                    Password is required.
                  </span> ):null  }
                </div>

                <div className="form-group">
                      {errors.custom_error?
                  (<span className="text-danger">
                    <p>{errors.custom_error}</p>
                  </span> ):null}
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

                  <input
                    type="submit" disabled={loading}
                    className="btn btn-login float-right"
                    value="Register"
                  />

                </div>

                <div className="clearfix"></div>

                <div className="form-group">
                  Already have account ? Please <Link to="/login" >Login</Link>
                </div>

              </form>

            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Registerpage;