function BarraBusca({ busca, setBusca, onBuscar }) {
    return (
        <div style={{ margin: '16px 0' }}>
            <input
                type="text"
                placeholder="Buscar por autor..."
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                style={{
                    padding: '8px',
                    width: '240px',
                    marginRight: '8px',
                    borderRadius: '4px',
                    border: '1px solid #ccc'
                }}
            />
            <button onClick={onBuscar} style={{ padding: '8px 16px', cursor: 'pointer' }}>
                Buscar
            </button>
        </div>
    );
}

export default BarraBusca;
