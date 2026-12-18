let tablas = {};

let datos = {
    clientes: [],
    vehiculos: [],
    categorias: [],
    ordenes: []
};

let recursoActual = "";
let idActual = null;

let modalRegistro = new bootstrap.Modal(
    document.getElementById("modalRegistro")
);

let modalEliminar = new bootstrap.Modal(
    document.getElementById("modalEliminar")
);

const rutas = {
    clientes: "/api/clientes/",
    vehiculos: "/api/vehiculos/",
    categorias: "/api/categorias/",
    ordenes: "/api/ordenes/"
};

const nombres = {
    clientes: "cliente",
    vehiculos: "vehículo",
    categorias: "categoría",
    ordenes: "orden de trabajo"
};

const idioma = {
    search: "Buscar:",
    lengthMenu: "Mostrar _MENU_ registros",
    info: "Mostrando _START_ a _END_ de _TOTAL_ registros",
    infoEmpty: "Sin registros disponibles",
    infoFiltered: "(filtrado de _MAX_ registros)",
    zeroRecords: "No se encontraron resultados",
    emptyTable: "No hay registros disponibles",
    loadingRecords: "Cargando...",
    processing: "Procesando...",
    paginate: {
        first: "Primero",
        last: "Último",
        next: "Siguiente",
        previous: "Anterior"
    }
};


$(document).ready(function () {

    inicializarTablas();

    cargarDatos();

    document.getElementById("formularioRegistro")
        .addEventListener("submit", guardarRegistro);

    document.getElementById("btnConfirmarEliminar")
        .addEventListener("click", eliminarRegistro);

    document.querySelectorAll("[data-seccion]").forEach(function (elemento) {

        elemento.addEventListener("click", function () {

            let seccion = this.dataset.seccion;

            let boton = document.getElementById("tab-" + seccion);

            bootstrap.Tab.getOrCreateInstance(boton).show();

            actualizarMenu(seccion);

            let menu = document.getElementById("menuPrincipal");

            if (menu.classList.contains("show")) {
                bootstrap.Collapse.getOrCreateInstance(menu).hide();
            }

        });

    });

    document.querySelectorAll('[data-bs-toggle="pill"]').forEach(function (boton) {

        boton.addEventListener("shown.bs.tab", function () {

            let seccion = this.id.replace("tab-", "");

            actualizarMenu(seccion);

            tablas[seccion].columns.adjust();

        });

    });

    document.querySelector('a[href="#inicio"]')
        .addEventListener("click", function () {
            actualizarMenu("inicio");
        });

});


function actualizarMenu(seccion) {

    document.querySelectorAll("#menuPrincipal .nav-link")
        .forEach(function (enlace) {

            enlace.classList.remove("active");

            if (enlace.dataset.seccion === seccion) {
                enlace.classList.add("active");
            }

            if (seccion === "inicio" &&
                enlace.getAttribute("href") === "#inicio") {

                enlace.classList.add("active");
            }

        });

}


function inicializarTablas() {

    let configuracion = {

        language: idioma,
        pageLength: 5,
        lengthMenu: [5, 10, 25, 50],
        ordering: true,
        searching: true,
        paging: true,
        autoWidth: false,

        columnDefs: [
            {
                targets: -1,
                orderable: false,
                searchable: false
            }
        ]

    };

    tablas.clientes = $("#tablaClientes").DataTable(configuracion);

    tablas.vehiculos = $("#tablaVehiculos").DataTable(configuracion);

    tablas.categorias = $("#tablaCategorias").DataTable(configuracion);

    tablas.ordenes = $("#tablaOrdenes").DataTable(configuracion);

}


async function obtenerDatos(recurso) {

    let respuesta = await fetch(rutas[recurso]);

    if (!respuesta.ok) {
        throw new Error("Error al cargar " + recurso);
    }

    return await respuesta.json();

}


async function cargarDatos() {

    try {

        let resultados = await Promise.all([
            obtenerDatos("clientes"),
            obtenerDatos("vehiculos"),
            obtenerDatos("categorias"),
            obtenerDatos("ordenes")
        ]);

        datos.clientes = resultados[0];
        datos.vehiculos = resultados[1];
        datos.categorias = resultados[2];
        datos.ordenes = resultados[3];

        cargarClientes();
        cargarVehiculos();
        cargarCategorias();
        cargarOrdenes();
        actualizarEstadisticas();

    } catch (error) {

        mostrarMensaje(
            "No se pudieron cargar los registros. Verifique el servidor.",
            "danger"
        );

        console.error(error);

    }

}


function textoSeguro(valor) {

    let elemento = document.createElement("div");

    elemento.textContent = valor ?? "";

    return elemento.innerHTML;

}


function botonesAcciones(recurso, id) {

    return `
        <button class="boton-editar"
                type="button"
                title="Editar"
                aria-label="Editar registro"
                onclick="editarRegistro('${recurso}', ${Number(id)})">

            <i class="bi bi-pencil-square"></i>

        </button>

        <button class="boton-eliminar"
                type="button"
                title="Eliminar"
                aria-label="Eliminar registro"
                onclick="confirmarEliminar('${recurso}', ${Number(id)})">

            <i class="bi bi-trash-fill"></i>

        </button>
    `;

}


function cargarClientes() {

    tablas.clientes.clear();

    datos.clientes.forEach(function (cliente) {

        tablas.clientes.row.add([

            cliente.id,
            textoSeguro(cliente.rut),
            textoSeguro(cliente.nombre),
            textoSeguro(cliente.correo),
            textoSeguro(cliente.telefono),
            botonesAcciones("clientes", cliente.id)

        ]);

    });

    tablas.clientes.draw(false);

}


function cargarVehiculos() {

    tablas.vehiculos.clear();

    datos.vehiculos.forEach(function (vehiculo) {

        tablas.vehiculos.row.add([

            vehiculo.id,

            `<span class="patente">
                ${textoSeguro(vehiculo.patente)}
            </span>`,

            textoSeguro(vehiculo.marca),
            textoSeguro(vehiculo.modelo),
            vehiculo.anio,
            textoSeguro(vehiculo.nombre_propietario),
            botonesAcciones("vehiculos", vehiculo.id)

        ]);

    });

    tablas.vehiculos.draw(false);

}


function cargarCategorias() {

    tablas.categorias.clear();

    datos.categorias.forEach(function (categoria) {

        let estado = "";

        if (categoria.activa) {

            estado = `
                <span class="estado estado-activa">
                    Activa
                </span>
            `;

        } else {

            estado = `
                <span class="estado estado-inactiva">
                    Inactiva
                </span>
            `;

        }

        tablas.categorias.row.add([

            categoria.id,
            textoSeguro(categoria.nombre),
            textoSeguro(categoria.descripcion),
            estado,
            botonesAcciones("categorias", categoria.id)

        ]);

    });

    tablas.categorias.draw(false);

}


function cargarOrdenes() {

    tablas.ordenes.clear();

    datos.ordenes.forEach(function (orden) {

        let estado = "";

        if (orden.estado === "INGRESADA") {

            estado = `
                <span class="estado estado-ingresada">
                    Ingresada
                </span>
            `;

        } else if (orden.estado === "EN_REPARACION") {

            estado = `
                <span class="estado estado-reparacion">
                    En reparación
                </span>
            `;

        } else if (orden.estado === "FINALIZADA") {

            estado = `
                <span class="estado estado-finalizada">
                    Finalizada
                </span>
            `;

        }

        let costo = Number(orden.costo_total).toLocaleString(
            "es-CL",
            {
                style: "currency",
                currency: "CLP",
                maximumFractionDigits: 2
            }
        );

        let fecha = new Date(orden.fecha_creacion)
            .toLocaleDateString("es-CL", {
                timeZone: "America/Santiago"
            });

        tablas.ordenes.row.add([

            textoSeguro(orden.folio),

            `<span class="patente">
                ${textoSeguro(orden.patente)}
            </span>`,

            textoSeguro(orden.nombre_categoria),
            textoSeguro(orden.diagnostico),
            costo,
            estado,
            fecha,
            botonesAcciones("ordenes", orden.id)

        ]);

    });

    tablas.ordenes.draw(false);

}


function actualizarEstadisticas() {

    document.getElementById("totalClientes")
        .textContent = datos.clientes.length;

    document.getElementById("totalVehiculos")
        .textContent = datos.vehiculos.length;

    document.getElementById("totalCategorias")
        .textContent = datos.categorias.length;

    document.getElementById("totalOrdenes")
        .textContent = datos.ordenes.length;

}


function nuevoRegistro(recurso) {

    recursoActual = recurso;

    idActual = null;

    document.getElementById("tituloModal").textContent =
        "Registrar " + nombres[recurso];

    document.getElementById("erroresFormulario").innerHTML = "";

    document.getElementById("formularioRegistro").reset();

    generarFormulario(recurso);

    modalRegistro.show();

}


function editarRegistro(recurso, id) {

    recursoActual = recurso;

    idActual = id;

    let registro = datos[recurso].find(function (elemento) {
        return elemento.id === id;
    });

    if (!registro) {

        mostrarMensaje("No se encontró el registro.", "danger");

        return;

    }

    document.getElementById("tituloModal").textContent =
        "Editar " + nombres[recurso];

    document.getElementById("erroresFormulario").innerHTML = "";

    generarFormulario(recurso, registro);

    modalRegistro.show();

}


function generarFormulario(recurso, registro = {}) {

    let campos = "";

    if (recurso === "clientes") {

        campos = `

            <div class="col-md-6">

                <label class="form-label" for="rut">RUT</label>

                <input type="text"
                    class="form-control"
                    id="rut"
                    name="rut"
                    maxlength="12"
                    placeholder="12345678-5"
                    required>

            </div>

            <div class="col-md-6">

                <label class="form-label" for="nombre">
                    Nombre completo
                </label>

                <input type="text"
                    class="form-control"
                    id="nombre"
                    name="nombre"
                    maxlength="100"
                    placeholder="Ingrese el nombre"
                    required>

            </div>

            <div class="col-md-6">

                <label class="form-label" for="correo">
                    Correo electrónico
                </label>

                <input type="email"
                    class="form-control"
                    id="correo"
                    name="correo"
                    placeholder="correo@ejemplo.cl"
                    required>

            </div>

            <div class="col-md-6">

                <label class="form-label" for="telefono">
                    Teléfono
                </label>

                <input type="tel"
                    class="form-control"
                    id="telefono"
                    name="telefono"
                    maxlength="20"
                    placeholder="+56912345678"
                    required>

            </div>

        `;

    }


    if (recurso === "vehiculos") {

        campos = `

            <div class="col-md-6">

                <label class="form-label" for="patente">
                    Patente
                </label>

                <input type="text"
                    class="form-control text-uppercase"
                    id="patente"
                    name="patente"
                    maxlength="10"
                    placeholder="ABCD12"
                    required>

            </div>

            <div class="col-md-6">

                <label class="form-label" for="marca">
                    Marca
                </label>

                <input type="text"
                    class="form-control"
                    id="marca"
                    name="marca"
                    maxlength="50"
                    placeholder="Toyota"
                    required>

            </div>

            <div class="col-md-6">

                <label class="form-label" for="modelo">
                    Modelo
                </label>

                <input type="text"
                    class="form-control"
                    id="modelo"
                    name="modelo"
                    maxlength="50"
                    placeholder="Hilux"
                    required>

            </div>

            <div class="col-md-6">

                <label class="form-label" for="anio">
                    Año
                </label>

                <input type="number"
                    class="form-control"
                    id="anio"
                    name="anio"
                    placeholder="2024"
                    required>

            </div>

            <div class="col-md-12">

                <label class="form-label" for="propietario">
                    Propietario
                </label>

                <select class="form-select"
                        id="propietario"
                        name="propietario"
                        required>

                    <option value="">
                        Seleccione un cliente
                    </option>

                    ${datos.clientes.map(cliente => `
                        <option value="${Number(cliente.id)}">
                            ${textoSeguro(cliente.nombre)}
                            - ${textoSeguro(cliente.rut)}
                        </option>
                    `).join("")}

                </select>

            </div>

        `;

    }


    if (recurso === "categorias") {

        campos = `

            <div class="col-md-12">

                <label class="form-label" for="nombre">
                    Nombre de la categoría
                </label>

                <input type="text"
                    class="form-control"
                    id="nombre"
                    name="nombre"
                    maxlength="100"
                    placeholder="Ingrese la categoría"
                    required>

            </div>

            <div class="col-md-12">

                <label class="form-label" for="descripcion">
                    Descripción
                </label>

                <textarea class="form-control"
                        id="descripcion"
                        name="descripcion"
                        rows="4"
                        placeholder="Ingrese una descripción"
                        required></textarea>

            </div>

            <div class="col-md-12">

                <label class="form-label" for="activa">
                    Estado
                </label>

                <select class="form-select"
                        id="activa"
                        name="activa"
                        required>

                    <option value="true">Activa</option>

                    <option value="false">Inactiva</option>

                </select>

            </div>

        `;

    }


    if (recurso === "ordenes") {

        campos = `

            <div class="col-md-6">

                <label class="form-label" for="folio">
                    Folio
                </label>

                <input type="text"
                    class="form-control"
                    id="folio"
                    name="folio"
                    maxlength="20"
                    placeholder="OT-007"
                    required>

            </div>

            <div class="col-md-6">

                <label class="form-label" for="vehiculo">
                    Vehículo
                </label>

                <select class="form-select"
                        id="vehiculo"
                        name="vehiculo"
                        required>

                    <option value="">
                        Seleccione un vehículo
                    </option>

                    ${datos.vehiculos.map(vehiculo => `
                        <option value="${Number(vehiculo.id)}">
                            ${textoSeguro(vehiculo.patente)}
                            - ${textoSeguro(vehiculo.marca)}
                            ${textoSeguro(vehiculo.modelo)}
                        </option>
                    `).join("")}

                </select>

            </div>

            <div class="col-md-6">

                <label class="form-label" for="categoria">
                    Categoría de servicio
                </label>

                <select class="form-select"
                        id="categoria"
                        name="categoria"
                        required>

                    <option value="">
                        Seleccione una categoría
                    </option>

                    ${datos.categorias.map(categoria => `
                        <option value="${Number(categoria.id)}">
                            ${textoSeguro(categoria.nombre)}
                            ${categoria.activa ? "" : "(Inactiva)"}
                        </option>
                    `).join("")}

                </select>

            </div>

            <div class="col-md-6">

                <label class="form-label" for="costo_total">
                    Costo total ($)
                </label>

                <input type="number"
                    class="form-control"
                    id="costo_total"
                    name="costo_total"
                    step="0.01"
                    placeholder="50000"
                    required>

            </div>

            <div class="col-md-12">

                <label class="form-label" for="diagnostico">
                    Diagnóstico
                </label>

                <textarea class="form-control"
                        id="diagnostico"
                        name="diagnostico"
                        rows="4"
                        placeholder="Ingrese el diagnóstico del vehículo"
                        required></textarea>

            </div>

            <div class="col-md-12">

                <label class="form-label" for="estado">
                    Estado de la orden
                </label>

                <select class="form-select"
                        id="estado"
                        name="estado"
                        required>

                    <option value="INGRESADA">
                        Ingresada
                    </option>

                    <option value="EN_REPARACION">
                        En reparación
                    </option>

                    <option value="FINALIZADA">
                        Finalizada
                    </option>

                </select>

            </div>

        `;

    }

    document.getElementById("camposFormulario").innerHTML = campos;

    let formulario = document.getElementById("formularioRegistro");

    Object.keys(registro).forEach(function (clave) {

        let campo = formulario.elements.namedItem(clave);

        if (campo) {

            campo.value = registro[clave] ?? "";

        }

    });

}


function obtenerToken() {

    return document.querySelector(
        '[name="csrfmiddlewaretoken"]'
    ).value;

}


async function guardarRegistro(evento) {

    evento.preventDefault();

    let formulario = document.getElementById("formularioRegistro");

    let formularioDatos = new FormData(formulario);

    let registro = Object.fromEntries(formularioDatos.entries());

    delete registro.csrfmiddlewaretoken;

    let recurso = recursoActual;

    let url = rutas[recurso];

    let metodo = "POST";

    if (idActual !== null) {

        url = rutas[recurso] + idActual + "/";

        metodo = "PUT";

    }

    if (recurso === "categorias") {
        registro.activa = registro.activa === "true";
    }

    if (recurso === "vehiculos") {
        registro.anio = Number(registro.anio);
        registro.propietario = Number(registro.propietario);
    }

    if (recurso === "ordenes") {
        registro.vehiculo = Number(registro.vehiculo);
        registro.categoria = Number(registro.categoria);
    }

    let boton = document.getElementById("btnGuardar");

    boton.disabled = true;

    document.getElementById("erroresFormulario").innerHTML = "";

    try {

        let respuesta = await fetch(url, {

            method: metodo,

            headers: {
                "Content-Type": "application/json",
                "X-CSRFToken": obtenerToken()
            },

            body: JSON.stringify(registro)

        });

        let resultado = await respuesta.json();

        if (respuesta.ok) {

            modalRegistro.hide();

            formulario.reset();

            if (metodo === "POST") {

                mostrarMensaje(
                    "Registro agregado correctamente.",
                    "success"
                );

            } else {

                mostrarMensaje(
                    "Registro actualizado correctamente.",
                    "success"
                );

            }

            await cargarDatos();

        } else {

            mostrarErrores(resultado);

        }

    } catch (error) {

        mostrarErrores({
            error: "No se pudo completar la operación."
        });

        console.error(error);

    } finally {

        boton.disabled = false;

    }

}


function mostrarErrores(errores) {

    let contenido = document.getElementById("erroresFormulario");

    contenido.innerHTML = "";

    let alerta = document.createElement("div");

    alerta.className = "alert alert-danger";

    let lista = document.createElement("ul");

    lista.className = "mb-0";

    Object.entries(errores).forEach(function ([campo, mensajes]) {

        let elemento = document.createElement("li");

        let texto = Array.isArray(mensajes)
            ? mensajes.join(" ")
            : mensajes;

        elemento.textContent = campo + ": " + texto;

        lista.appendChild(elemento);

    });

    alerta.appendChild(lista);

    contenido.appendChild(alerta);

}


function confirmarEliminar(recurso, id) {

    recursoActual = recurso;

    idActual = id;

    let registro = datos[recurso].find(function (elemento) {
        return elemento.id === id;
    });

    if (!registro) {

        mostrarMensaje("No se encontró el registro.", "danger");

        return;

    }

    let detalle = "";

    if (recurso === "clientes") {

        detalle = registro.nombre;

        let cantidadVehiculos = datos.vehiculos.filter(function (vehiculo) {
            return vehiculo.propietario === id;
        }).length;

        if (cantidadVehiculos > 0) {

            detalle += " | Vehículos asociados: " + cantidadVehiculos +
                ". Si se permite eliminar este cliente, también se eliminarán sus vehículos.";

        }

    }

    if (recurso === "vehiculos") {

        detalle = registro.patente + " - " +
            registro.marca + " " + registro.modelo;

    }

    if (recurso === "categorias") {

        detalle = registro.nombre;

    }

    if (recurso === "ordenes") {

        detalle = registro.folio + " - " + registro.patente;

    }

    document.getElementById("detalleEliminar").textContent = detalle;

    document.getElementById("errorEliminar").innerHTML = "";

    modalEliminar.show();

}


async function eliminarRegistro() {

    let url = rutas[recursoActual] + idActual + "/";

    let boton = document.getElementById("btnConfirmarEliminar");

    boton.disabled = true;

    try {

        let respuesta = await fetch(url, {

            method: "DELETE",

            headers: {
                "Content-Type": "application/json",
                "X-CSRFToken": obtenerToken()
            }

        });

        let resultado = await respuesta.json();

        if (respuesta.ok) {

            modalEliminar.hide();

            mostrarMensaje(
                resultado.mensaje || "Registro eliminado correctamente.",
                "success"
            );

            await cargarDatos();

        } else {

            let error = document.getElementById("errorEliminar");

            error.className = "alert alert-danger";

            error.textContent = resultado.error ||
                resultado.detail ||
                "No se puede eliminar este registro.";

        }

    } catch (error) {

        let mensaje = document.getElementById("errorEliminar");

        mensaje.className = "alert alert-danger";

        mensaje.textContent = "Error de conexión con el servidor.";

        console.error(error);

    } finally {

        boton.disabled = false;

    }

}


let tiempoMensaje;

function mostrarMensaje(mensaje, tipo) {

    let contenedor = document.getElementById("mensajeSistema");

    contenedor.innerHTML = "";

    let alerta = document.createElement("div");

    alerta.className = "alert alert-" + tipo +
        " alert-dismissible fade show";

    let icono = document.createElement("i");

    if (tipo === "success") {

        icono.className = "bi bi-check-circle-fill me-2";

    } else {

        icono.className = "bi bi-exclamation-triangle-fill me-2";

    }

    alerta.appendChild(icono);

    alerta.appendChild(document.createTextNode(mensaje));

    let cerrar = document.createElement("button");

    cerrar.type = "button";

    cerrar.className = "btn-close";

    cerrar.setAttribute("data-bs-dismiss", "alert");

    cerrar.setAttribute("aria-label", "Cerrar");

    alerta.appendChild(cerrar);

    contenedor.appendChild(alerta);

    clearTimeout(tiempoMensaje);

    tiempoMensaje = setTimeout(function () {

        contenedor.innerHTML = "";

    }, 5000);

}