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

    <div className="bg-light min-vh-100">
      <nav className="navbar navbar-dark bg-primary shadow">
        <div className="container">
          <span className="navbar-brand fw-bold fs-4">
            <i className="bi bi-box-seam me-2"></i>
            Gestión de Productos
          </span>
        </div>
      </nav>
      <div className="container py-5">
        {/* FORMULARIO */}
        <div className="card border-0 shadow-lg rounded-4 mb-5">
          <div className="card-body p-4">
            <h2 className="fw-bold mb-4 text-primary">
              <i className="bi bi-plus-circle me-2"></i>
              Nuevo Producto
            </h2>
            {/* ALERTA ERROR */}
            {
              error && (
                <div className="alert alert-danger d-flex align-items-center">
                  <i className="bi bi-exclamation-triangle-fill me-2"></i>
                  {error}
                </div>
              )
            }
            {
              mensaje && (
                <div className="alert alert-success d-flex align-items-center">
                  <i className="bi bi-check-circle-fill me-2"></i>
                  {mensaje}
                </div>
              )
            }
            <form onSubmit={agregarProducto}>
              <div className="row g-4">
                {/* ID */}
                <div className="col-md-4">
                  <label className="form-label fw-semibold">
                    ID Producto
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Ingrese el ID"
                    name="id"
                    value={producto.id}
                    onChange={handleChange}
                  />
                </div>
                {/* NOMBRE */}
                <div className="col-md-8">
                  <label className="form-label fw-semibold">
                    Nombre Producto
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Ingrese el nombre"
                    name="nombre"
                    value={producto.nombre}
                    onChange={handleChange}
                  />
                </div>
                {/* DESCRIPCION */}
                <div className="col-12">
                  <label className="form-label fw-semibold">
                    Descripción
                  </label>
                  <textarea
                    className="form-control"
                    rows="3"
                    placeholder="Ingrese una descripción"
                    name="descripcion"
                    value={producto.descripcion}
                    onChange={handleChange}
                  ></textarea>
                </div>
                {/* COMPRA */}
                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Precio Compra
                  </label>
                  <input
                    type="number"
                    className="form-control"
                    placeholder="0.00"
                    name="compra"
                    value={producto.compra}
                    onChange={handleChange}
                  />
                </div>
                {/* VENTA */}
                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Precio Venta
                  </label>
                  <input
                    type="number"
                    className="form-control"
                    placeholder="0.00"
                    name="venta"
                    value={producto.venta}
                    onChange={handleChange}
                  />
                </div>
                {/* BOTON */}
                <div className="col-12">
                  <button className="btn btn-primary w-100 py-2 fw-bold">
                    <i className="bi bi-save me-2"></i>
                    Guardar Producto
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
        {/* TABLA */}
        <div className="card border-0 shadow-lg rounded-4">
          <div className="card-body p-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h2 className="fw-bold text-primary">
                <i className="bi bi-table me-2"></i>
                Productos Registrados
              </h2>
              <span className="badge bg-primary fs-6 px-3 py-2">
                {productos.length} Productos
              </span>
            </div>
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-primary">
                  <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Descripción</th>
                    <th>Compra</th>
                    <th>Venta</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {
                    productos.length === 0 ? (
                      <tr>
                        <td
                          colSpan="6"
                          className="text-center py-4 text-secondary"
                        >
                          No hay productos registrados
                        </td>
                      </tr>
                    ) : (
                      productos.map((p) => (
                        <tr key={p.id}>
                          <td>{p.id}</td>
                          <td>{p.nombre}</td>
                          <td>{p.descripcion}</td>
                          <td>${p.compra}</td>
                          <td>${p.venta}</td>
                          <td>
                            <button
                              className="btn btn-danger"
                              data-bs-toggle="modal"
                              data-bs-target="#modalEliminar"
                              onClick={() =>
                                setProductoEliminar(p.id)
                              }
                            >
                              <i className="bi bi-trash"></i>
                            </button>
                          </td>
                        </tr>
                      ))
                    )
                  }
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      {/* MODAL ELIMINAR */}
      <div
        className="modal fade"
        id="modalEliminar"
        tabIndex="-1"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title fw-bold text-danger">
                <i className="bi bi-exclamation-triangle me-2"></i>
                Confirmar Eliminación
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>
            <div className="modal-body">
              ¿Está seguro de eliminar este producto?
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Cancelar
              </button>
              <button
                type="button"
                className="btn btn-danger"
                data-bs-dismiss="modal"
                onClick={eliminarProducto}
              >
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