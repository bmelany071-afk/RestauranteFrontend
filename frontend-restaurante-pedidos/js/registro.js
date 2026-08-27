document.addEventListener("DOMContentLoaded", function () {
    const btnGuardar = document.querySelector(".btn-guardar");

    btnGuardar.addEventListener("click", async function () {
        const user = document.getElementById("user").value.trim();
        const name = document.getElementById("name").value.trim();
        const rol = document.getElementById("rol").value;
        const password = document.getElementById("password").value;

        // Validación básica en el frontend
        if (!user || !name || !password) {
            alert("Todos los campos son obligatorios");
            return;
        }

        try {
            const respuesta = await fetch("http://localhost:3005/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ user, name, rol, password })
            });

            const resultado = await respuesta.json();

            if (respuesta.ok && resultado.success) {
                alert("Usuario registrado con éxito. Ahora puedes iniciar sesión.");
                window.location.href = "index.html";
            } else {
                alert(resultado.message || "No se pudo registrar el usuario");
            }
        } catch (error) {
            console.error("Error al conectar con la API:", error);
            alert("Error al conectar con el servidor backend en el puerto 3005");
        }
    });
});