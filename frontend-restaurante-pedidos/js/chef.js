const API_URL = "http://localhost:3005";

async function cargarPedidosChef() {
    const tbodyPreparar = document.querySelector("#PorPreparar tbody");
    const tbodyPreparando = document.querySelector("#Preparando tbody");
    tbodyPreparar.innerHTML = "";
    tbodyPreparando.innerHTML = "";

    try {
        const respuesta = await fetch(`${API_URL}/chef`);
        const resultado = await respuesta.json();

        if (!resultado.success) {
            tbodyPreparar.innerHTML = "<tr><td colspan='3'>No hay pedidos</td></tr>";
            return;
        }

        const { porPreparar, preparando } = resultado.data;

        if (porPreparar.length === 0) {
            tbodyPreparar.innerHTML = "<tr><td colspan='3'>No hay pedidos por preparar</td></tr>";
        } else {
            porPreparar.forEach(function (pedido) {
                const fila = document.createElement("tr");
                fila.innerHTML = `
                    <td>${pedido.platillo}</td>
                    <td>${pedido.cliente}</td>
                    <td><button class="btn btn-primary btn-sm" onclick="marcarPreparando(${pedido.id})">Empezar a preparar</button></td>
                `;
                tbodyPreparar.appendChild(fila);
            });
        }

        if (preparando.length === 0) {
            tbodyPreparando.innerHTML = "<tr><td colspan='3'>No hay pedidos preparándose</td></tr>";
        } else {
            preparando.forEach(function (pedido) {
                const fila = document.createElement("tr");
                fila.innerHTML = `
                    <td>${pedido.platillo}</td>
                    <td>${pedido.cliente}</td>
                    <td><button class="btn btn-success btn-sm" onclick="marcarListo(${pedido.id})">Listo para entregar</button></td>
                `;
                tbodyPreparando.appendChild(fila);
            });
        }
    } catch (error) {
        console.error("Error al cargar pedidos del chef:", error);
        tbodyPreparar.innerHTML = "<tr><td colspan='3'>Error al conectar con el servidor (puerto 3005)</td></tr>";
    }
}

async function marcarPreparando(id) {
    try {
        const resp = await fetch(`${API_URL}/preparando`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id })
        });
        if (resp.ok) {
            cargarPedidosChef();
        } else {
            const err = await resp.json();
            alert(err.message || "No se pudo actualizar el pedido");
        }
    } catch (error) {
        console.error("Error:", error);
        alert("Error al conectar con el servidor");
    }
}

async function marcarListo(id) {
    try {
        const resp = await fetch(`${API_URL}/listo`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id })
        });
        if (resp.ok) {
            cargarPedidosChef();
        } else {
            const err = await resp.json();
            alert(err.message || "No se pudo actualizar el pedido");
        }
    } catch (error) {
        console.error("Error:", error);
        alert("Error al conectar con el servidor");
    }
}

document.addEventListener("DOMContentLoaded", cargarPedidosChef);