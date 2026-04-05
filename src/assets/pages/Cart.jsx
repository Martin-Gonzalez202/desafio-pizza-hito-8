import { useContext, useState } from "react";
import { Button } from "react-bootstrap"
import { PizzaContext } from "../context/PizzaContext";
import { UserContext } from '../context/UserContext';
import { Alert } from "react-bootstrap";
//import { pizzaCart} from "../js/pizzas"
//import { useState } from "react"


const Cart = () => {
    
    const {cart, disminuirContador, aumentarContador, calcularTotal} = useContext(PizzaContext);
    const {token} = useContext(UserContext);

    const[mensaje, setMensaje] = useState("");

const compra = async () => {
    const url = "http://localhost:5000/api/checkouts"
    const res = await fetch(url, {
        method: "POST",
        headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
        },
        body: JSON.stringify({
        cart: cart,
        }),
    });

    if (res.ok) {
        setMensaje("¡Compra realizada con éxito!");
    }else {
        setMensaje("Hubo un problema procesando tu comprar");
    }
};

        


    return (
        <>  
            <div className="alineando-cart">
                <h2>Detalles del pedido: </h2>

                {mensaje ? (
                    <Alert variant={mensaje.includes("éxito") ? "success" : "danger"}>{mensaje}</Alert>
                ): null}


                <ul className="carrito">
                    {cart.map(pizzaList=> <li className="list-card" key={pizzaList.id}>
                        <div className="cart-group">
                            <img className="img-cart" src={pizzaList.img} alt={pizzaList.name}/>
                            <p>{pizzaList.name} </p>
                        </div>
                        <div className="cart-group">
                            <p>${pizzaList.price.toLocaleString('es-CL')} </p>
                            <Button variant="outline-danger" onClick={() => disminuirContador(pizzaList)}> - </Button>
                            <p>{pizzaList.count} </p>
                            <Button variant="outline-primary" onClick={() => aumentarContador(pizzaList)}> + </Button>
                        </div>
                    </li>)} 
                </ul>
                <div>
                        <h3>Total a pagar: ${calcularTotal().toLocaleString('es-CL')}</h3>
                </div>
                <Button className="button-cart-pagar" variant="dark" disabled={!token} onClick={compra}>Pagar </Button> 
                
            </div>
        </>
    );
};
export default Cart;