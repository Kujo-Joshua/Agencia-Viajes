import { useState, useEffect } from 'react';
import ListaViajes from '../components/ListaViajes';
import FormViaje from '../components/FormViaje';

function ViajesPage() {
    const [viajes, setViajes] = useState([]);
    const [viajeAEditar, setViajeAEditar] = useState(null);

    const cargarViajes = () => {
        fetch('http://localhost:3001/api/viajes')
            .then(res => res.json())
            .then(data => setViajes(Array.isArray(data) ? data : []));
    };

    useEffect(() => { cargarViajes(); }, []);

    return (
        <div style={{ display: 'flex', gap: '40px', padding: '0 40px', maxWidth: '1400px', margin: '0 auto' }}>
            <FormViaje 
                onViajeAgregado={cargarViajes} 
                viajeAEditar={viajeAEditar} 
                setViajeAEditar={setViajeAEditar} 
            />
            <ListaViajes 
                viajes={viajes} 
                onEliminar={cargarViajes} 
                setViajeAEditar={setViajeAEditar} 
            />
        </div>
    );
}

export default ViajesPage;