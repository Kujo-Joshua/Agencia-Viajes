import { useState } from 'react';

function FormViajero({ onViajeroAgregado }) {
    const [form, setForm] = useState({ via_dni: '', via_nombre: '', via_direccion: '', via_telefono: '' });

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        fetch('http://localhost:3001/api/viajeros', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(form)
        })
        .then(() => {
            alert('Viajero registrado');
            onViajeroAgregado();
            setForm({ via_dni: '', via_nombre: '', via_direccion: '', via_telefono: '' });
        });
    };

    return (
        <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px', borderRadius: '8px' }}>
            <h3>Registrar Viajero</h3>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <input type="text" name="via_dni" placeholder="DNI" value={form.via_dni} onChange={handleChange} required />
                <input type="text" name="via_nombre" placeholder="Nombre completo" value={form.via_nombre} onChange={handleChange} required />
                <input type="text" name="via_direccion" placeholder="Dirección" value={form.via_direccion} onChange={handleChange} />
                <input type="text" name="via_telefono" placeholder="Teléfono" value={form.via_telefono} onChange={handleChange} />
                <button type="submit">Guardar Viajero</button>
            </form>
        </div>
    );
}

export default FormViajero;