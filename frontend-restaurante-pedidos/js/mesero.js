const API_URL = "http://localhost:3005";

async function cargarPedidosMesero() {
    const tbodyEntregar = document.querySelector("#PorEntregar tbody");
    const tbodyEntregado = document.querySelector("#Entregado tbody");
    tbodyEntregar.innerHTML = "";
    tbodyEntregado.innerHTML = "";

    try {
        const respuesta = await fetch(`${API_URL}/mesero`);
        const resultado = await respuesta.json();

        if (!resultado.success) {
            tbodyEntregar.innerHTML = "<tr><td colspan='3'>No hay pedidos</td></tr>";
            return;
        }

        const { porEntregar, entregado } = resultado.data;

        if (porEntregar.length === 0) {
            tbodyEntregar.innerHTML = "<tr><td colspan='3'>No hay pedidos por entregar</td></tr>";
        } else {
            porEntregar.forEach(function (pedido) {
                const fila = document.createElement("tr");
                fila.innerHTML = `
                    <td>${pedido.platillo}</td>
                    <td>${pedido.cliente}</td>
                    <td><button class="btn btn-success btn-sm" onclick="marcarEntregado(${pedido.id})">Marcar entregado</button></td>
                `;
                tbodyEntregar.appendChild(fila);
            });
        }

        if (entregado.length === 0) {
            tbodyEntregado.innerHTML = "<tr><td colspan='3'>No hay pedidos entregados</td></tr>";
        } else {
            entregado.forEach(function (pedido) {
                const fila = document.createElement("tr");
                fila.innerHTML = `
                    <td>${pedido.platillo}</td>
                    <td>${pedido.cliente}</td>
                    <td>${pedido.estado}</td>
                `;
                tbodyEntregado.appendChild(fila);
            });
        }
    } catch (error) {
        console.error("Error al cargar pedidos del mesero:", error);
        tbodyEntregar.innerHTML = "<tr><td colspan='3'>Error al conectar con el servidor (puerto 3005)</td></tr>";
    }
}

async function marcarEntregado(id) {
    try {
        const resp = await fetch(`${API_URL}/entregado`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id })
        });
        if (resp.ok) {
            cargarPedidosMesero();
        } else {
            const err = await resp.json();
            alert(err.message || "No se pudo actualizar el pedido");
        }
    } catch (error) {
        console.error("Error:", error);
        alert("Error al conectar con el servidor");
    }
}

document.addEventListener("DOMContentLoaded", cargarPedidosMesero);