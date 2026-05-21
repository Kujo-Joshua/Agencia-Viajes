import React from 'react';

function ListaViajes({ viajes, onEliminar, setViajeAEditar }) {
    
    const ejecutarEliminacion = (id) => {
        if (window.confirm('¿Estás seguro de que deseas eliminar este viaje?')) {
            fetch(`http://localhost:3001/api/viajes/${id}`, { method: 'DELETE' })
                .then(res => res.json())
                .then(() => {
                    alert('Viaje eliminado');
                    onEliminar(); // Recarga la lista
                })
                .catch(err => console.error("Error al eliminar:", err));
        }
    };

    return (
        <div style={{ width: '70%' }}>
            <h2>Historial de Viajes Programados</h2>
            <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr style={{ backgroundColor: '#f2f2f2' }}>
                        <th>Código</th>
                        <th>Viajero</th>
                        <th>Origen</th>
                        <th>Destino</th>
                        <th>Fecha</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {viajes.map((viaje) => (
                        <tr key={viaje.viajes_codigo}>
                            <td>{viaje.viajes_codigo}</td>
                            <td>{viaje.viajero_nombre}</td>
                            <td>{viaje.origen_nombre}</td>
                            <td>{viaje.destino_nombre}</td>
                            <td>{new Date(viaje.viajes_fecha).toLocaleDateString()}</td>
                            <td>
                                <button 
                                    onClick={() => setViajeAEditar(viaje)}
                                    style={{ marginRight: '5px', cursor: 'pointer', backgroundColor: '#ffc107', border: 'none', padding: '5px 10px', borderRadius: '3px' }}
                                >
                                    Editar
                                </button>
                                <button 
                                    onClick={() => ejecutarEliminacion(viaje.viajes_codigo)}
                                    style={{ cursor: 'pointer', backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '3px' }}
                                >
                                    Eliminar
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default ListaViajes;