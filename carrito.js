const { createContext, useContext, useReducer } = React;

// 1. CREAMOS LA CAJA VACIA
const CarritoContext = createContext();

// 2. LA LOGICA DEL CARRITO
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

// 3. EL PROVIDER UNE LOS DOS
function CarritoProvider({ children }) {
    const [state, dispatch] = useReducer(reducer, initialState);

    return (
        <CarritoContext.Provider value={{ state, dispatch }}>
            {children}
        </CarritoContext.Provider>
    );
}

// 4. COMPONENTE QUE MUESTRA LOS PRODUCTOS
const productosDisponibles = [
    { id: 1, nombre: "Camiseta", precio: 15 },
    { id: 2, nombre: "Pantalón", precio: 30 },
    { id: 3, nombre: "Zapatillas", precio: 50 },
];

function ListaProductos() {
    const { dispatch } = useContext(CarritoContext);

    return (
        <div>
            <h2>Productos disponibles</h2>
            {productosDisponibles.map(p => (
                <div key={p.id}>
                    <span>{p.nombre} - {p.precio}€</span>
                    <button onClick={() => dispatch({ type: "AGREGAR", payload: p })}>
                        Añadir al carrito
                    </button>
                </div>
            ))}
        </div>
    );
}

// 5. COMPONENTE QUE MUESTRA EL CARRITO
function Carrito() {
    const { state, dispatch } = useContext(CarritoContext);

    // calculamos el total con forEach
    let total = 0;
    state.productos.forEach(p => {
        total = total + p.precio;
    });

    return (
        <div>
            <h2>Carrito ({state.productos.length} productos)</h2>

            {state.productos.length === 0 ? (
                <p>El carrito está vacío</p>
            ) : (
                state.productos.map((p, index) => (
                    <div key={index}>
                        <span>{p.nombre} - {p.precio}€</span>
                        <button onClick={() => dispatch({ type: "ELIMINAR", payload: p.id })}>
                            Eliminar
                        </button>
                    </div>
                ))
            )}

            <p>Total: {total}€</p>
            <button onClick={() => dispatch({ type: "VACIAR" })}>
                Vaciar carrito
            </button>
        </div>
    );
}

// 6. APP - ENVUELVE TODO CON EL PROVIDER
function App() {
    return (
        <CarritoProvider>
            <h1>Mi Tienda</h1>
            <ListaProductos />
            <Carrito />
        </CarritoProvider>
    );
}

ReactDOM.render(<App />, document.getElementById("root3"));