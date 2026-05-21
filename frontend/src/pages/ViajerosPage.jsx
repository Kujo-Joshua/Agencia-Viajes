import { useState, useEffect } from 'react';

function ViajerosPage() {
    const [viajeros, setViajeros] = useState([]);
    const [form, setForm] = useState({ via_dni: '', via_nombre: '', via_direccion: '', via_telefono: '' });

    const cargarViajeros = () => {
        fetch('http://localhost:3001/api/viajeros')
            .then(res => res.json())
            .then(data => setViajeros(Array.isArray(data) ? data : []));
    };

    useEffect(() => { cargarViajeros(); }, []);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        fetch('http://localhost:3001/api/viajeros', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(form)
        })
        .then(() => {
            alert('¡Viajero registrado con éxito!');
            cargarViajeros(); // Recarga la tabla
            setForm({ via_dni: '', via_nombre: '', via_direccion: '', via_telefono: '' }); // Limpia formulario
        });
    };

    return (
        <div style={{ display: 'flex', gap: '40px', padding: '0 40px', maxWidth: '1400px', margin: '0 auto' }}>
            <form onSubmit={handleSubmit}>
                <h3>Registrar Viajero</h3>
                <label>DNI</label>
                <input type="text" name="via_dni" value={form.via_dni} onChange={handleChange} required />
                
                <label>Nombre Completo</label>
                <input type="text" name="via_nombre" value={form.via_nombre} onChange={handleChange} required />
                
                <label>Dirección</label>
                <input type="text" name="via_direccion" value={form.via_direccion} onChange={handleChange} />
                
                <label>Teléfono</label>
                <input type="text" name="via_telefono" value={form.via_telefono} onChange={handleChange} />
                
                <button type="submit">Guardar Viajero</button>
            </form>

            <div style={{ width: '100%' }}>
                <h2>Directorio de Viajeros</h2>
                <table>
                    <thead>
                        <tr>
                            <th>DNI</th>
                            <th>Nombre</th>
                            <th>Teléfono</th>
                            <th>Dirección</th>
                        </tr>
                    </thead>
                    <tbody>
                        {viajeros.map(v => (
                            <tr key={v.via_dni}>
                                <td>{v.via_dni}</td>
                                <td>{v.via_nombre}</td>
                                <td>{v.via_telefono}</td>
                                <td>{v.via_direccion}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default ViajerosPage;