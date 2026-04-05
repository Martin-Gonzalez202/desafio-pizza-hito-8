import Button from 'react-bootstrap/Button';
import { useContext } from 'react';
import { PizzaContext } from '../context/PizzaContext';
import { Link } from 'react-router-dom';

const CardPizza = ({img,name, price, ingredients, desc, id}) =>{
    const {agregaPizza} = useContext(PizzaContext);
    return(
        <>
            <div className='card'>
                <img src={img} alt={name}></img>
                <h2 className='borde'>{name}</h2>
                <div className='ingredientes borde'>
                    <p>Ingredientes: </p>
                    <ul className='list'>
                        {ingredients.map(ingredient=> <li key={ingredient}>{ingredient}</li>)}   
                    </ul>
                </div>
                <div className='precios'>
                    <h3>Precio: ${price.toLocaleString('es-CL')}</h3>  
                    <div className='botones-card'>
                        <Button variant='light'><Link className='link-navbar'
                        to={`/pizza/${id}`}
                        >
                        Ver más   
                        </Link></Button>
                        <Button variant='dark' onClick={() => agregaPizza({img,name, price, ingredients, desc, id})}>Añadir</Button>
                    </div>
                </div>
            </div>
        </>   
    );
};

export default CardPizza;