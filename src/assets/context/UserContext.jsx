import { createContext, useState } from "react";

export const UserContext = createContext();


const UserProvider = ({children}) =>{

    const [token, setToken] = useState(null);
    const [email, setEmail] = useState(null);

    const login = async (email,password) =>{
        const url= "http://localhost:5000/api/auth/login"
        const res = await fetch(url,{
            method: "POST",
            body: JSON.stringify({email, password}),
            headers: {
                "Content-Type": "application/json"
             },
        });
        const data = await res.json();
        if(data.token) {
            setToken(data.token);
            setEmail(data.email);
            alert("Login exitoso");
        } else {
            alert(data.error || "Error inicio de sesión");
        }
    };
    const register = async (email,password) =>{
        const url= "http://localhost:5000/api/auth/register"
        const res = await fetch(url,{
            method: "POST",
            body: JSON.stringify({email, password}),
            headers: {
                "Content-Type": "application/json"
             },
        });
        const data = await res.json();
        if(data.token) {
            setToken(data.token);
            setEmail(data.email);
            alert("Registro exitoso");
        }
    };


    const logout = () =>{
        setToken(null); 
        setEmail(null); 
    };
    const profile = async () =>{
        const url= "http://localhost:5000/api/auth/me"
        const res = await fetch(url,{
            headers: {
                Authorization: "Bearer " + token
             },
        });
        const data = await res.json();
        return data;
    };


    return(
        <UserContext.Provider value={{token, email, login, register, logout, profile}}>
            {children}
        </UserContext.Provider>  
    );
};
export default UserProvider;
