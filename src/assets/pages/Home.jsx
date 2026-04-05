import Header from '../components/Header';
import CardPizza from '../components/CardPizza';
//import { pizzas } from '../js/pizzas';
import { useEffect, useState } from 'react';

const Home = () =>{
    
    const [apiPizzas, setApiPizzas] = useState([]);

    useEffect(() => {
        consultarApi();
        }, []);

    const consultarApi = async () => {
        const url = "http://localhost:5000/api/pizzas";
        const response = await fetch(url);
        const data = await response.json();
        setApiPizzas(data);
        };
            
    return(
        <>
            <Header title="¡Pizzeria Mamma Mia!" description="¡Tenemos las mejores pizzas que podrás encontrar!" />

            <div className='grilla'>
                {apiPizzas.map(pizza=> <CardPizza
                    desc={pizza.desc} 
                    key={pizza.id}
                    id={pizza.id}
                    img={pizza.img} 
                    ingredients= {pizza.ingredients}
                    name= {pizza.name.charAt(0).toLocaleUpperCase() + pizza.name.slice(1)}
                    price= {pizza.price}
                /> )}       
            </div>
        </>
    );
};

export default Home;