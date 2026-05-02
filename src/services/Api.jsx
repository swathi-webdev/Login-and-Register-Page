import axios from "axios";
import { getUserData } from "./Storage";
axios.defaults.baseURL="https://identitytoolkit.googleapis.com/v1";
const API_KEY='[YOUR_API_KEY_PASTE_IT_HERE]';

const REGISTER_URL=`/accounts:signUp?key=${API_KEY}`;
const LOGIN_URL=`/accounts:signInWithPassword?key=${API_KEY}`;
const USER_DETAILS_URL=`/accounts:lookup?key=${API_KEY}`;

export const RegisterApi=(inputs)=>{
     let data={displayName:inputs.name,email:inputs.email,password:inputs.password}
       return axios.post(REGISTER_URL,data);

           
}
export const LoginApi=(inputs)=>{
     let data={displayName:inputs.name,email:inputs.email,password:inputs.password}
       return axios.post(LOGIN_URL,data);


           
}
export const userDetailsApi=()=>{
    let data={idToken:getUserData()}
    return axios.post(USER_DETAILS_URL,data);
}

// export default LoginApi;
export default RegisterApi;
// export {LoginApi,RegisterApi};