import { useState, useContext } from "react";
import Button from 'react-bootstrap/Button';
import Alert from 'react-bootstrap/Alert';
import { UserContext } from "../context/UserContext";

const Login = () =>{
    const {login} = useContext(UserContext);

    const [errorCamposLogin, setErrorCamposLogin] = useState(false);
    const [errorCaracterLogin, setErrorCaracterLogin] = useState(false);
    //const [errorIncorrecta, setErrorIncorrecto] = useState("");
    const [exitoLogin, setExitoLogin] = useState(false);
    const [emailLogin, setEmailLogin] = useState('');
    const [contraseñaLogin, setContraseñaLogin] = useState('');

    
    const validarDatos = async (e) => {
        e.preventDefault();
        setErrorCamposLogin(false);
        setErrorCaracterLogin(false);
        setExitoLogin(false);
        //setErrorIncorrecto(false);

        if (!emailLogin.trim() || !contraseñaLogin.trim() ){
            setErrorCamposLogin(true);
            return;
        }
        if(contraseñaLogin.length < 6){
            setErrorCaracterLogin(true);
            return;
        }
        /* if(contraseñaLogin !== "contraseñaCorrecta"){
            setErrorIncorrecto(true);
            return;
        } */
        await login(emailLogin, contraseñaLogin);

        /* setErrorCamposLogin(false);
        setErrorCaracterLogin(false);
        setErrorIncorrecto(false); */
        setExitoLogin(true);
        setEmailLogin('');
        setContraseñaLogin('');    
    };
                

    return(
        <>
            <form className="form-register" onSubmit={validarDatos}>
                {errorCamposLogin ? <Alert variant="danger">Todos los campos son obligatorios</Alert> : null}
                {errorCaracterLogin ? <Alert variant="danger">El password debe tener al menos 6 caracteres</Alert> : null}
                {exitoLogin === true? <Alert variant="secondary">Datos enviados</Alert> : null}
                <h2>Login </h2>
                <div className="data-container">
                    <label>Email</label>
                    <input
                    type="text"
                    name="email"
                    placeholder= "example@example.com"
                    onChange={(e) => setEmailLogin(e.target.value)}
                    value={emailLogin}/>
                </div>
                <div className="data-container">
                    <label>Password</label>
                    <input
                    type="text"
                    name="contraseña"
                    placeholder="******"
                    onChange={(e) => setContraseñaLogin(e.target.value)}
                    value={contraseñaLogin}/>
                </div>
                <Button type="submit">Enviar </Button>
            </form>
        </>
    );
}; 
export default Login;