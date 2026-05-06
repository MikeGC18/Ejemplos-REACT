const { useReducer } = React;

const initialState = { productos: [] };

function reducer(state, action) {
    switch (action.type) {
        case "AGREGAR":
            return { productos: [...state.productos, action.payload] };
        case "ELIMINAR":
            return { productos: state.productos.filter(p => p.id !== action.payload) };
        case "VACIAR":
            return { productos: [] };
        default:
            return state;
    }
}

function App() {
    const [state, dispatch] = useReducer(reducer, initialState);

    const productosDisponibles = [
        { id: 1, nombre: "Camiseta", precio: 15 },
        { id: 2, nombre: "Pantalón", precio: 30 },
        { id: 3, nombre: "Zapatillas", precio: 50 },
    ];

    return (
        <div>
            <h1>Tienda</h1>

            <h2>Productos</h2>
            {productosDisponibles.map(p => (
                <div key={p.id}>
                    <span>{p.nombre} - {p.precio}€</span>
                    <button onClick={() => dispatch({ type: "AGREGAR", payload: p })}>
                        Añadir
                    </button>
                </div>
            ))}

            <h2>Carrito ({state.productos.length})</h2>
            {state.productos.map((p, index) => (
                <div key={index}>
                    <span>{p.nombre} - {p.precio}€</span>
                    <button onClick={() => dispatch({ type: "ELIMINAR", payload: p.id })}>
                        Eliminar
                    </button>
                </div>
            ))}

            <button onClick={() => dispatch({ type: "VACIAR" })}>
                Vaciar carrito
            </button>
        </div>
    );
}

ReactDOM.render(<App />, document.getElementById("root2"));


// SIN USEREDUCER

// const { useState } = React;

// function App() {
//     const [productos, setProductos] = useState([]);

//     const productosDisponibles = [
//         { id: 1, nombre: "Camiseta", precio: 15 },
//         { id: 2, nombre: "Pantalón", precio: 30 },
//         { id: 3, nombre: "Zapatillas", precio: 50 },
//     ];

//     // lógica de agregar dentro del componente
//     function agregar(producto) {
//         setProductos([...productos, producto]);
//     }

//     // lógica de eliminar dentro del componente
//     function eliminar(id) {
//         setProductos(productos.filter(p => p.id !== id));
//     }

//     // lógica de vaciar dentro del componente
//     function vaciar() {
//         setProductos([]);
//     }

//     return (
//         <div>
//             <h1>Tienda</h1>

//             <h2>Productos</h2>
//             {productosDisponibles.map(p => (
//                 <div key={p.id}>
//                     <span>{p.nombre} - {p.precio}€</span>
//                     <button onClick={() => agregar(p)}>
//                         Añadir
//                     </button>
//                 </div>
//             ))}

//             <h2>Carrito ({productos.length})</h2>
//             {productos.map((p, index) => (
//                 <div key={index}>
//                     <span>{p.nombre} - {p.precio}€</span>
//                     <button onClick={() => eliminar(p.id)}>
//                         Eliminar
//                     </button>
//                 </div>
//             ))}

//             <button onClick={() => vaciar()}>
//                 Vaciar carrito
//             </button>
//         </div>
//     );
// }