import { useState, useEffect, useContext } from "react";
import { Button } from "react-bootstrap";
import { useParams } from "react-router-dom";
import { PizzaContext } from "../context/PizzaContext";

const Pizza = () =>{

    const {agregaPizza} = useContext(PizzaContext);
    const{ id } = useParams();
    const [pizzaDes,setPizzaDes] = useState(null);

    useEffect(() => {
        consultarApi();
        }, [id]);

    const consultarApi = async () => {
        const url = `http://localhost:5000/api/pizzas/${id}`;
        const response = await fetch(url);
        const data = await response.json();
        setPizzaDes(data);
        };
    return(
        <>  
            {pizzaDes && (
                <div className="pizza-extended">
                    <h2>{pizzaDes.name.charAt(0).toLocaleUpperCase() + pizzaDes.name.slice(1)}</h2>
                    <img src={pizzaDes.img} alt={pizzaDes.name}></img>
                    <p>${pizzaDes.price.toLocaleString('es-CL')}</p>
                    <p>Ingredientes: </p>
                    <ul className='list'>
                        {pizzaDes.ingredients.map(ingredient=> <li key={ingredient}>{ingredient}</li>)}   
                    </ul>
                    <p>{pizzaDes.desc}</p>    
                    <Button variant="dark" onClick={() => agregaPizza(pizzaDes)}>Añadir al carrito</Button>
                </div>
            )}
        </>
    );
};
export default Pizza;