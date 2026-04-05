import { createContext, useState } from "react";
import { pizzaCart} from "../js/pizzas"

export const PizzaContext = createContext();

const PizzaProvider = ({children}) =>{
    
    const [cart, setCart] = useState(pizzaCart);
    
    const disminuirContador = (pizzaList) =>{
        const nuevoContador = [...cart] 
        const index = nuevoContador.findIndex(el => el.id === pizzaList.id)
        nuevoContador[index].count -= 1;
        if(nuevoContador[index].count <= 0){
            const nuevaLista = nuevoContador.filter(el => el.id !== pizzaList.id);
            setCart(nuevaLista);
            return;
        }
        setCart(nuevoContador);
    };
    const aumentarContador = (pizzaList) =>{
        const nuevoContador = [...cart] 
        const index = nuevoContador.findIndex(el => el.id === pizzaList.id)
        nuevoContador[index].count += 1;
        setCart(nuevoContador);
    };     
    const calcularTotal = () =>{
        let aux = 0;
        cart.map(listaCalculo => aux += listaCalculo.count * listaCalculo.price);
        return aux;
    };

    const agregaPizza = (pizzaNew) =>{
        const index = cart.findIndex(el => el.id == pizzaNew.id)

        if(index >= 0){
            const nuevoCarrito = cart.map((item) =>
            item.id == pizzaNew.id
            ?{...item, count : (item.count || 0) + 1}
            : item
        );
            setCart(nuevoCarrito);
        } else {
            setCart([...cart, {...pizzaNew, count : 1}]);
        }
    };

    return(
        <PizzaContext.Provider value={{cart, disminuirContador, aumentarContador, calcularTotal,agregaPizza}}>
            {children}
        </PizzaContext.Provider>  
    );
};
export default PizzaProvider;