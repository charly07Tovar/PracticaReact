function Navbar() {
    return (
        <div className="navbar">
            <header className="estilo-navegacion">
                <a href="/">
                    <img src="/img/IDE_logo.png" width="40" height="32"></img>
                    <span>Autos Seminuevos IDE</span>
                </a>
                <ul className="nav-pestaniasNav">
                    <li>
                        <a href="/" className="nav-pestania">Inicio</a>
                        <a href="/" className="nav-pestania">Gestión de Personal</a>
                        <a href="/" className="nav-pestania">Gestión de Autos</a>
                        <a href="/" className="nav-pestania">Contabilidad</a>
                    </li>
                </ul>
            </header>
        </div>
    )
}

function Formulario() {
    // Llamamos la logica desde el otro archivo (Lógica.js)
    const enviarDatos = (event) => {
        event.preventDefault();

        const empleado = {
            nombre: event.target.nombre.value,
            fechaNacimiento: event.target.fechaNacimiento.value,
            ciudad: event.target.ciudad.value,
            telefono: event.target.telefono.value
        };

        AgregarEmpleado(empleado);
        event.target.reset();
    }
    return (
        <div className="formulario">
            <form className="formulario-style" onSubmit={enviarDatos}>
                <div className="formulario-campo">
                    <label htmlFor="Nombre">Nombre completo: </label>
                    <input type="text" id="nombre" name="nombre" placeholder="ej. Armando Rodríguez" required />
                </div>

                <div className="formulario-campo">
                    <label htmlFor="FechaNacimiento">Fecha nacimiento: </label>
                    <input type="date" id="fechaNacimiento" name="fechaNacimiento" placeholder="ej. 02/02/2002" required />
                </div>

                <div className="formulario-campo">
                    <label htmlFor="Ciudad">Ciudad: </label>
                    <input type="text" id="ciudad" name="ciudad" placeholder="ej. León, Guanajuato. México" required />
                </div>

                <div className="formulario-campo">
                    <label htmlFor="Telefono">Teléfono: </label>
                    <input type="tel" id="telefono" name="telefono" placeholder="ej. 4778855225" required />
                </div>
                <BotonEnviar />
            </form>
        </div>
    )
}

function BotonEnviar() {
    return (
        <div>
            <div className="boton-enviar">
                <button type="submit">Enviar datos</button>
            </div>
            <br />
            <div className="boton-limpiar">
                <button type="reset">Limpiar datos</button>
            </div>
        </div>
    )
}

function TablaRegistros() {
    return (
        <div className="tabla-registros">
            <table>
                <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>Fecha de Nacimiento</th>
                        <th>Ciudad</th>
                        <th>Teléfono</th>
                    </tr>
                </thead>

                <tbody id="cuerpo-tabla">
                    <tr>
                        
                    </tr>
                </tbody>
            </table>
        </div>
    )
}

function Footer() {
    return (
        <div className="footer-style">
            <footer>
                <div className="footer-content">
                    <div className="footer-empresa">
                        <div className="footer-logo">
                            <div className="footer-logo-icon">IDE</div>
                            <div className="footer-logo-text">
                                <h3>Autos Seminuevos IDE</h3>
                                <span>Tu mejor opción en seminuevos</span>
                            </div>
                        </div>
                        <p class="footer-descripcion">
                            Más de 15 años de experiencia ofreciendo los mejores autos seminuevos con garantía y financiamiento disponible. Calidad y confianza garantizada.
                        </p>
                        <div class="footer-redes">
                            <a href="#" className="red-social"><i className="bi bi-facebook"></i></a>
                            <a href="#" className="red-social"><i className="bi bi-instagram"></i></a>
                            <a href="#" className="red-social"><i className="bi bi-whatsapp"></i></a>
                            <a href="#" className="red-social"><i className="bi bi-envelope-at-fill"></i></a>
                        </div>
                    </div>

                    <div className="footer-seccion">
                        <h4>Servicios</h4>
                        <ul className="footer-enlaces">
                            <li><a href="#">Venta de Seminuevos</a></li>
                            <li><a href="#">Financiamiento</a></li>
                            <li><a href="#">Evaluación de Auto</a></li>
                            <li><a href="#">Garantía Extendida</a></li>
                            <li><a href="#">Servicio Post-Venta</a></li>
                        </ul>
                    </div>

                    <div className="footer-seccion">
                        <h4>Enlaces Útiles</h4>
                        <ul className="footer-enlaces">
                            <li><a href="#">Sobre Nosotros</a></li>
                            <li><a href="#">Inventario</a></li>
                            <li><a href="#">Testimonios</a></li>
                            <li><a href="#">Blog</a></li>
                            <li><a href="#">Términos y Condiciones</a></li>
                        </ul>
                    </div>

                    <div className="footer-seccion">
                        <h4>Contacto</h4>
                        <div className="footer-contacto">
                            <div className="contacto-item">
                                <div className="contacto-icon">📍</div>
                                <span>Av. Principal 123<br />León, Guanajuato, México</span>
                            </div>
                            <div className="contacto-item">
                                <div className="contacto-icon">📞</div>
                                <span>(477) 123-4567</span>
                            </div>
                            <div className="contacto-item">
                                <div className="contacto-icon">✉</div>
                                <span>ventas@autosseminuevosIDE.com</span>
                            </div>
                            <div className="contacto-item">
                                <div className="contacto-icon">🕒</div>
                                <span>Lun - Sáb: 9:00 - 19:00<br />Dom: 10:00 - 16:00</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="footer-divisor"></div>

                <div className="footer-bottom">
                    <div className="footer-copyright">
                        <span>© 2024 Autos Seminuevos IDE. Todos los derechos reservados.</span>
                    </div>
                    <div className="footer-legal">
                        <a href="#">Política de Privacidad</a>
                        <a href="#">Términos de Uso</a>
                        <a href="#">Cookies</a>
                    </div>
                </div>
            </footer>
        </div>
    )
}

function App() {
    return (
        <div>
            <Navbar />
            <h1 className="titulo-gestion">Gestión de personal</h1>
            <div className="contenedor-principal">
                <Formulario />
                <TablaRegistros />
            </div>

            <Footer />
        </div>
    )
}

ReactDOM.render(<App />, document.getElementById("root"));