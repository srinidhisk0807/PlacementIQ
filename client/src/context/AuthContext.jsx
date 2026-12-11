import {createContext,useContext,useState} from 'react';
import api from '../services/api';
const AuthContext=createContext(null);
export function AuthProvider({children}){
 const [user,setUser]=useState(()=>{try{return JSON.parse(localStorage.getItem('placementiq_user'))}catch{return null}});
 async function login(email,password){const {data}=await api.post('/auth/login',{email,password});localStorage.setItem('placementiq_token',data.token);localStorage.setItem('placementiq_user',JSON.stringify(data.user));setUser(data.user);return data.user}
 function logout(){localStorage.removeItem('placementiq_token');localStorage.removeItem('placementiq_user');setUser(null)}
 return <AuthContext.Provider value={{user,login,logout}}>{children}</AuthContext.Provider>
}
export const useAuth=()=>useContext(AuthContext);
