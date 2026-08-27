const API_URL = "http://localhost:3005";

async function cargarPedidos() {
    const tbody = document.querySelector("#PorPreparar tbody");
    tbody.innerHTML = "";

    try {
        const respuesta = await fetch(`${API_URL}/pedidos`);
        const pedidos = await respuesta.json();

        if (!Array.isArray(pedidos) || pedidos.length === 0) {
            tbody.innerHTML = "<tr><td colspan='4'>No hay pedidos registrados</td></tr>";
            return;
        }

        pedidos.forEach(function (pedido) {
            const fila = document.createElement("tr");
            fila.innerHTML = `
                <td>${pedido.platillo}</td>
                <td>${pedido.cliente}</td>
                <td>${pedido.estado}</td>
                <td>
                    <button class="btn btn-warning btn-sm" onclick="editarPedido(${pedido.id})">Editar</button>
                    <button class="btn btn-danger btn-sm" onclick="eliminarPedido(${pedido.id})">Eliminar</button>
                </td>
            `;
            tbody.appendChild(fila);
        });
    } catch (error) {
        console.error("Error al cargar pedidos:", error);
        tbody.innerHTML = "<tr><td colspan='4'>Error al conectar con el servidor (puerto 3005)</td></tr>";
    }
}

async function editarPedido(id) {
    try {
        const respuesta = await fetch(`${API_URL}/pedidos`);
        const pedidos = await respuesta.json();
        const pedido = pedidos.find(function (p) { return p.id === id; });

        if (!pedido) {
            alert("No se encontró el pedido");
            return;
        }

        const platillo = prompt("Platillo:", pedido.platillo);
        if (platillo === null) return;
        const cliente = prompt("Cliente:", pedido.cliente);
        if (cliente === null) return;
        const cantidad = parseInt(prompt("Cantidad:", pedido.cantidad), 10);
        const precio = parseFloat(prompt("Precio:", pedido.precio));
        const observaciones = prompt("Observaciones:", pedido.observaciones || "");
        const fecha = prompt("Fecha (YYYY-MM-DD HH:MM:SS):", pedido.fecha);
        const estado = prompt("Estado (preparar, preparando, entregar, entregado):", pedido.estado);

        const actualizado = { id, platillo, precio, cantidad, observaciones, cliente, fecha, estado };

        const resp = await fetch(`${API_URL}/pedido`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(actualizado)
        });

        if (resp.ok) {
            alert("Pedido actualizado");
            cargarPedidos();
        } else {
            const err = await resp.json();
            alert(err.message || "No se pudo actualizar el pedido");
        }
    } catch (error) {
        console.error("Error al editar pedido:", error);
        alert("Error al conectar con el servidor");
    }
}

async function eliminarPedido(id) {
    if (!confirm("¿Seguro que deseas eliminar este pedido?")) return;

    try {
        const resp = await fetch(`${API_URL}/pedido`, {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id })
        });

        if (resp.ok) {
            alert("Pedido eliminado");
            cargarPedidos();
        } else {
            const err = await resp.json();
            alert(err.message || "No se pudo eliminar el pedido");
        }
    } catch (error) {
        console.error("Error al eliminar pedido:", error);
        alert("Error al conectar con el servidor");
    }
}

document.addEventListener("DOMContentLoaded", cargarPedidos);