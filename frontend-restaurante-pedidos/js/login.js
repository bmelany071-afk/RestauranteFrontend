//LOGIN
controller.login_in = (req, res) => {
    const { user, password } = req.body;

    if (!user || !password) {
        return res.status(400).json({
            success: false,
            message: "El nombre de usuario y la contraseña son obligatorios"
        });
    }
    console.log("Intento de inicio de sesión:", { user });

    req.getConnection((err, conn) => {
        if (err) {
            console.error("Error al conectar a la base de datos:", err);
            return res.status(500).json({
                success: false,
                message: "Error interno del servidor al conectar a la base de datos"
            });
        }

        conn.query('SELECT * FROM users WHERE user = ?', [user], (err, results) => {
            if (err) {
                console.error("Error al buscar el usuario:", err);
                return res.status(500).json({
                    success: false,
                    message: "Error interno del servidor al buscar el usuario"
                });
            }

            if (results.length === 0) {
                return res.status(401).json({
                    success: false,
                    message: "Usuario o contraseña incorrecta"
                });
            }

            const userRecord = results[0];

            // AQUÍ está la validación que faltaba
            if (userRecord.password !== password) {
                return res.status(401).json({
                    success: false,
                    message: "Usuario o contraseña incorrecta"
                });
            }

            // Excluir la contraseña de la respuesta
            const { password: _, ...userData } = userRecord;
            res.status(200).json({
                success: true,
                message: "Inicio de sesión exitoso",
                user: userData
            });
        });
    });
};