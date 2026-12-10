
import { useEffect, useState } from "react";
import "./App.css";

function App() {
    const [universidades, setUniversidades] = useState([]);
    const [busqueda, setBusqueda] = useState("");
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function obtenerUniversidades() {
            try {
                const respuesta = await fetch("/api/search?country=Peru");

                if (!respuesta.ok) {
                    throw new Error("Error al consultar las universidades");
                }

                const datos = await respuesta.json();
                setUniversidades(datos);

            } catch (error) {
                setError("No se pudieron cargar las universidades");
            } finally {
                setCargando(false);
            }
        }

        obtenerUniversidades();
    }, []);

    const universidadesFiltradas = universidades.filter((universidad) =>
        universidad.name.toLowerCase().includes(busqueda.toLowerCase())
    );

    return (
        <div className="contenedor">
            <h1>Universidades del Perú</h1>
            <p>Consulta y busca universidades peruanas</p>

            <input
                type="text"
                placeholder="Buscar universidad..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
            />

            {cargando ? (
                <p>Cargando...</p>
            ) : error ? (
                <p className="error">{error}</p>
            ) : universidadesFiltradas.length > 0 ? (
                <div className="lista">
                    {universidadesFiltradas.map((universidad) => (
                        <div
                            className="tarjeta"
                            key={`${universidad.name}-${universidad.domains.join("-")}`}
                        >
                            <h3>{universidad.name}</h3>
                            <p>País: {universidad.country}</p>
                            <p>Dominio: {universidad.domains.join(", ")}</p>
                            <a href={universidad.web_pages[0]} target="_blank" rel="noreferrer">
                                Visitar página web
                            </a>
                        </div>
                    ))}
                </div>
            ) : (
                <p>No se encontraron universidades.</p>
            )}
        </div>
    );
}

export default App;
