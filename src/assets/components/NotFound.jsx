import pizzaTriste from '../imgs/linda-mascota-pizza-expresion-triste_700108-327.avif'
import { Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
const NotFound = () =>{
    return(
        <>
            <div className="notfound">
                <h1>¡Page not found! </h1>
                <img src={pizzaTriste} alt="pizza triste"/>
                <Button variant="dark">
                    <Link className='link-navbar'
                    to="/"
                    >
                    Volver al inicio   
                    </Link>
                </Button>
            </div>
        </>
    );
};
export default NotFound