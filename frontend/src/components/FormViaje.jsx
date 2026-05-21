import React, { useState, useEffect } from 'react';

function FormViaje({ onViajeAgregado, viajeAEditar, setViajeAEditar }) {
    const [form, setForm] = useState({
        viajes_numeroPlaza: '', viajes_fecha: '', viajes_otro: '', ori_codigo: '', des_codigo: '', via_dni: ''
    });
    const [auxiliares, setAuxiliares] = useState({ viajeros: [], origenes: [], destinos: [] });

    // Volvemos a traer los datos reales de PostgreSQL
    useEffect(() => {
        fetch('http://localhost:3001/api/auxiliares')
            .then(res => res.json())
            .then(data => setAuxiliares(data))
            .catch(err => console.error("Error auxiliares:", err));
    }, []);

    useEffect(() => {
        if (viajeAEditar) {
            const fechaFormateada = viajeAEditar.viajes_fecha ? viajeAEditar.viajes_fecha.split('T')[0] : '';
            setForm({
                viajes_numeroPlaza: viajeAEditar.viajes_numeroPlaza || '',
                viajes_fecha: fechaFormateada,
                viajes_otro: viajeAEditar.viajes_otro || '',
                ori_codigo: viajeAEditar.ori_codigo || '',
                des_codigo: viajeAEditar.des_codigo || '',
                via_dni: viajeAEditar.via_dni || ''
            });
        }
    }, [viajeAEditar]);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        const modoEdicion = !!viajeAEditar;
        const url = modoEdicion ? `http://localhost:3001/api/viajes/${viajeAEditar.viajes_codigo}` : 'http://localhost:3001/api/viajes';
        const metodo = modoEdicion ? 'PUT' : 'POST';

        fetch(url, {
            method: metodo,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(form)
        })
        .then(res => res.json())
        .then(() => {
            alert(modoEdicion ? '¡Viaje actualizado!' : '¡Viaje registrado!');
            onViajeAgregado();
            limpiarFormulario();
        });
    };

    const limpiarFormulario = () => {
        setForm({ viajes_numeroPlaza: '', viajes_fecha: '', viajes_otro: '', ori_codigo: '', des_codigo: '', via_dni: '' });
        if(setViajeAEditar) setViajeAEditar(null);
    };

    return (
        <form onSubmit={handleSubmit}>
            <h3>{viajeAEditar ? 'Modificar Viaje' : 'Registrar Nuevo Viaje'}</h3>

            <label>Viajero:</label>
            <select name="via_dni" value={form.via_dni} onChange={handleChange} required>
                <option value="">-- Selecciona --</option>
                {auxiliares.viajeros.map(v => <option key={v.via_dni} value={v.via_dni}>{v.via_nombre}</option>)}
            </select>

            <label>Origen:</label>
            <select name="ori_codigo" value={form.ori_codigo} onChange={handleChange} required>
                <option value="">-- Selecciona --</option>
                {auxiliares.origenes.map(o => <option key={o.ori_codigo} value={o.ori_codigo}>{o.ori_nombre}</option>)}
            </select>

            <label>Destino:</label>
            <select name="des_codigo" value={form.des_codigo} onChange={handleChange} required>
                <option value="">-- Selecciona --</option>
                {auxiliares.destinos.map(d => <option key={d.des_codigo} value={d.des_codigo}>{d.des_nombre}</option>)}
            </select>

            <label>Plazas:</label>
            <input type="number" name="viajes_numeroPlaza" value={form.viajes_numeroPlaza} onChange={handleChange} required />

            <label>Fecha:</label>
            <input type="date" name="viajes_fecha" value={form.viajes_fecha} onChange={handleChange} required />

            <label>Notas:</label>
            <textarea name="viajes_otro" value={form.viajes_otro} onChange={handleChange}></textarea>

            <button type="submit" style={{ backgroundColor: viajeAEditar ? '#fbbf24' : '#4f46e5', color: viajeAEditar ? '#78350f' : 'white' }}>
                {viajeAEditar ? 'Guardar Cambios' : 'Registrar Viaje'}
            </button>

            {viajeAEditar && (
                <button type="button" onClick={limpiarFormulario} style={{ backgroundColor: '#9ca3af' }}>
                    Cancelar Edición
                </button>
            )}
        </form>
    );
}
export default FormViaje;