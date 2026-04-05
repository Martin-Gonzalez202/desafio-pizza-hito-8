import { Button } from "react-bootstrap";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";

const Profile = () =>{
    const {email, logout} = useContext(UserContext);
    return(
        <>
            <div className="profile">
                <h3>Correo ingresado: </h3>
                <p>{email}</p>
                <Button variant="outline-light" onClick={logout}>Cerrar sesión </Button>
            </div>
        </>
    );
};
export default Profile

