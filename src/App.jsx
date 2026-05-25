import { useState } from "react";

function App() {

  const [producto, setProducto] = useState({
    id: "",
    nombre: "",
    descripcion: "",
    compra: "",
    venta: "",
  });

  const [productos, setProductos] = useState([]);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [productoEliminar, setProductoEliminar] = useState(null);

  // MANEJAR INPUTS
  const handleChange = (e) => {
    setProducto({
      ...producto,
      [e.target.name]: e.target.value,
    });
  };

  // AGREGAR PRODUCTO
  const agregarProducto = (e) => {
    e.preventDefault();

    // VALIDAR CAMPOS
    if (
      !producto.id ||
      !producto.nombre ||
      !producto.descripcion ||
      !producto.compra ||
      !producto.venta
    ) {
      setMensaje("");
      setError("Todos los campos son obligatorios");
      return;
    }

    // VALIDAR PRECIOS
    if (Number(producto.venta) <= Number(producto.compra)) {
      setMensaje("");
      setError("El precio de venta debe ser mayor al precio de compra");
      return;
    }

    // VALIDAR ID REPETIDO
    const existeID = productos.some(
      (p) => p.id === producto.id
    );
    if (existeID) {
      setMensaje("");
      setError("El ID del producto ya existe");
      return;
    }

    // LIMPIAR ERROR
    setError("");

    //MENSAJE DE EXITO
    setMensaje("Producto agregado exitosamente");

    // OCULTAR MENSAJE EXITO
    setTimeout(() => {
      setMensaje("");
    }, 3000);

    // AGREGAR PRODUCTO
    setProductos([...productos, producto]);

    // LIMPIAR FORM
    setProducto({
      id: "",
      nombre: "",
      descripcion: "",
      compra: "",
      venta: "",
    });
  };

  // ELIMINAR PRODUCTO
  const eliminarProducto = () => {

    const nuevaLista = productos.filter(
      (p) => p.id !== productoEliminar
    );
    setProductos(nuevaLista);
    setProductoEliminar(null);
  };

  return (
    <div className="bg-light min-vh-100 d-flex flex-column">
      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm border-bottom border-secondary border-opacity-10 py-3">
        <div className="container">
          <span className="navbar-brand d-flex align-items-center fw-bold fs-4 text-white">
            <i className="bi bi-box-seam-fill me-2 text-primary"></i>
            Gestión<span className="text-primary"> Productos</span>
          </span>
          <span className="text-secondary fs-6 d-none d-sm-inline-block">
            <i className="bi bi-shield-check me-1"></i>
            Panel de Inventario
          </span>
        </div>
      </nav>

      {/* CONTENEDOR PRINCIPAL */}
      <div className="container py-5 flex-grow-1">
        <div className="row g-4">
          
          {/* COLUMNA IZQUIERDA: FORMULARIO */}
          <div className="col-lg-4">
            <div className="card border-0 shadow-sm rounded-4 overflow-hidden sticky-lg-top" style={{ top: '2rem', zIndex: 10 }}>
              <div className="card-body p-4">
                <div className="d-flex align-items-center mb-4">
                  <div className="bg-primary bg-opacity-10 p-2.5 rounded-3 text-primary me-3 d-inline-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                    <i className="bi bi-plus-circle-fill fs-5"></i>
                  </div>
                  <h4 className="fw-bold mb-0 text-dark">Nuevo Producto</h4>
                </div>

                {/* ALERTA ERROR */}
                {error && (
                  <div className="alert alert-danger border-0 bg-danger bg-opacity-10 text-danger rounded-3 d-flex align-items-center mb-4" role="alert">
                    <i className="bi bi-exclamation-triangle-fill me-2 fs-5"></i>
                    <div>{error}</div>
                  </div>
                )}

                {/* ALERTA EXITO */}
                {mensaje && (
                  <div className="alert alert-success border-0 bg-success bg-opacity-10 text-success rounded-3 d-flex align-items-center mb-4" role="alert">
                    <i className="bi bi-check-circle-fill me-2 fs-5"></i>
                    <div>{mensaje}</div>
                  </div>
                )}

                <form onSubmit={agregarProducto} autoComplete="off">
                  <div className="mb-3">
                    <label htmlFor="productIdInput" className="form-label fw-semibold text-secondary small">
                      ID Producto
                    </label>
                    <div className="input-group">
                      <span className="input-group-text bg-light border-end-0 text-secondary">
                        <i className="bi bi-hash"></i>
                      </span>
                      <input
                        id="productIdInput"
                        type="text"
                        className="form-control border-start-0 ps-1"
                        placeholder="Ejem: PROD01"
                        name="id"
                        value={producto.id}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="productNameInput" className="form-label fw-semibold text-secondary small">
                      Nombre Producto
                    </label>
                    <div className="input-group">
                      <span className="input-group-text bg-light border-end-0 text-secondary">
                        <i className="bi bi-tag"></i>
                      </span>
                      <input
                        id="productNameInput"
                        type="text"
                        className="form-control border-start-0 ps-1"
                        placeholder="Nombre del artículo"
                        name="nombre"
                        value={producto.nombre}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="productDescInput" className="form-label fw-semibold text-secondary small">
                      Descripción
                    </label>
                    <textarea
                      id="productDescInput"
                      className="form-control"
                      rows="3"
                      placeholder="Breve descripción del producto..."
                      name="descripcion"
                      value={producto.descripcion}
                      onChange={handleChange}
                    ></textarea>
                  </div>

                  <div className="row g-3 mb-4">
                    <div className="col-md-6">
                      <label htmlFor="productBuyInput" className="form-label fw-semibold text-secondary small">
                        Precio Compra
                      </label>
                      <div className="input-group">
                        <span className="input-group-text bg-light text-secondary">$</span>
                        <input
                          id="productBuyInput"
                          type="number"
                          step="0.01"
                          min="0"
                          className="form-control"
                          placeholder="0.00"
                          name="compra"
                          value={producto.compra}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="productSellInput" className="form-label fw-semibold text-secondary small">
                        Precio Venta
                      </label>
                      <div className="input-group">
                        <span className="input-group-text bg-light text-secondary">$</span>
                        <input
                          id="productSellInput"
                          type="number"
                          step="0.01"
                          min="0"
                          className="form-control"
                          placeholder="0.00"
                          name="venta"
                          value={producto.venta}
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                  </div>

                  <button type="submit" className="btn btn-primary w-100 py-2 fw-bold shadow-sm d-flex align-items-center justify-content-center">
                    <i className="bi bi-save-fill me-2"></i>
                    Guardar Producto
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* COLUMNA DERECHA: TABLA */}
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
              <div className="card-body p-4">
                <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
                  <div className="d-flex align-items-center">
                    <div className="bg-primary bg-opacity-10 p-2.5 rounded-3 text-primary me-3 d-inline-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                      <i className="bi bi-table fs-5"></i>
                    </div>
                    <div>
                      <h4 className="fw-bold mb-0 text-dark">Productos Registrados</h4>
                      <p className="text-secondary small mb-0">Listado actual en inventario</p>
                    </div>
                  </div>
                  <span className="badge bg-primary bg-opacity-10 text-primary fs-6 px-3 py-2 rounded-pill">
                    <i className="bi bi-box me-1"></i>
                    {productos.length} {productos.length === 1 ? 'Producto' : 'Productos'}
                  </span>
                </div>

                <div className="table-responsive">
                  <table className="table table-hover align-middle mb-0">
                    <thead className="table-light text-secondary">
                      <tr>
                        <th className="py-3 px-3 rounded-start border-0 fw-semibold text-uppercase small" style={{ width: '15%' }}>ID</th>
                        <th className="py-3 border-0 fw-semibold text-uppercase small" style={{ width: '25%' }}>Nombre</th>
                        <th className="py-3 border-0 fw-semibold text-uppercase small" style={{ width: '30%' }}>Descripción</th>
                        <th className="py-3 border-0 fw-semibold text-uppercase small text-end" style={{ width: '15%' }}>Compra</th>
                        <th className="py-3 border-0 fw-semibold text-uppercase small text-end" style={{ width: '15%' }}>Venta</th>
                        <th className="py-3 px-3 rounded-end border-0 fw-semibold text-uppercase small text-center" style={{ width: '10%' }}>Acción</th>
                      </tr>
                    </thead>
                    <tbody>
                      {productos.length === 0 ? (
                        <tr>
                          <td colSpan="6" className="text-center py-5">
                            <div className="text-center py-4">
                              <i className="bi bi-inbox text-muted display-4 mb-3 d-block"></i>
                              <h5 className="fw-bold text-dark mb-1">Sin productos registrados</h5>
                              <p className="text-secondary mb-0">Agregue un nuevo producto usando el formulario para comenzar.</p>
                            </div>
                          </td>
                        </tr>
                      ) : (
                        productos.map((p) => (
                          <tr key={p.id}>
                            <td className="px-3">
                              <span className="badge bg-light text-dark border border-secondary border-opacity-10 px-2.5 py-1.5 rounded">
                                {p.id}
                              </span>
                            </td>
                            <td className="fw-semibold text-dark">{p.nombre}</td>
                            <td className="text-secondary text-truncate" style={{ maxWidth: '180px' }}>
                              {p.descripcion}
                            </td>
                            <td className="text-end fw-medium text-secondary">
                              ${Number(p.compra).toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </td>
                            <td className="text-end fw-bold text-dark">
                              ${Number(p.venta).toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </td>
                            <td className="text-center px-3">
                              <button
                                className="btn btn-sm btn-outline-danger border-0 rounded-3 p-2 d-inline-flex align-items-center justify-content-center"
                                data-bs-toggle="modal"
                                data-bs-target="#modalEliminar"
                                onClick={() => setProductoEliminar(p.id)}
                                title="Eliminar producto"
                                style={{ width: '32px', height: '32px' }}
                              >
                                <i className="bi bi-trash3-fill"></i>
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* PIE DE PAGINA SIMPLE */}
      <footer className="bg-white border-top py-3 mt-auto">
        <div className="container text-center">
          <p className="text-secondary small mb-0">
             Gestión Productos. Realizado por Anthony Dávila.
          </p>
        </div>
      </footer>

      {/* MODAL ELIMINAR */}
      <div className="modal fade" id="modalEliminar" tabIndex="-1" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0 shadow-lg rounded-4">
            <div className="modal-header border-0 pb-0 pt-4 px-4">
              <h5 className="modal-title fw-bold text-danger d-flex align-items-center">
                <i className="bi bi-exclamation-triangle-fill me-2 fs-4"></i>
                Confirmar Eliminación
              </h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body px-4 py-3">
              ¿Está seguro de que desea eliminar este producto de forma permanente? Esta acción no se puede deshacer.
            </div>
            <div className="modal-footer border-0 pt-0 pb-4 px-4 gap-2">
              <button type="button" className="btn btn-light rounded-3 px-4 py-2 text-secondary fw-semibold border" data-bs-dismiss="modal">
                Cancelar
              </button>
              <button type="button" className="btn btn-danger rounded-3 px-4 py-2 fw-semibold shadow-sm" data-bs-dismiss="modal" onClick={eliminarProducto}>
                Eliminar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default App;