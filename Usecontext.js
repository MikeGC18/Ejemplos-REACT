const { createContext, useContext } = React;

const TiendaContext = createContext();

function TiendaProvider({ children }) {
    const usuario = "Mike";
    const tienda = "Mi Tienda React";
    const descuento = "10%";

    return (
        <TiendaContext.Provider value={{ usuario, tienda, descuento }}>
            {children}
        </TiendaContext.Provider>
    );
}


function Header() {
    const { tienda } = useContext(TiendaContext);
    return <h1>{tienda}</h1>
}


function Bienvenida() {
    const { usuario } = useContext(TiendaContext);
    return <p>Bienvenido, {usuario}</p>
}


function Oferta() {
    const { usuario, descuento } = useContext(TiendaContext);
    return <p>{usuario} tienes un descuento de {descuento}</p>
}

function App() {
    return (
        <div>
            
        <TiendaProvider> 
            <Header />  
            <Bienvenida />  
            <Oferta />     
        </TiendaProvider>
        </div>
    );
}

ReactDOM.render(<App />, document.getElementById("root1"));


// Sin useContext:
// function App() {
//     const usuario = "Mike";
//     return <Header usuario={usuario} />   
// }

// function Header({ usuario }) {
//     return <Carrito usuario={usuario} />  
// }

// function Carrito({ usuario }) {
//     return <Producto usuario={usuario} /> 
// }

// function Producto({ usuario }) {
// }