import {getUserData, removeUserData} from './Storage';
const isAuthenticated=()=>{
    return getUserData()!=null?true:false;

}
export default isAuthenticated;
export const logout=()=>{
    removeUserData();
}