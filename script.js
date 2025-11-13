document.addEventListener('DOMContentLoaded', function() {
    // Función para desplazamiento suave al hacer clic en botón de más información
    const infoButton = document.querySelector('.info-button');
    const eventInfo = document.querySelector('#event-info');
    
    if (infoButton && eventInfo) {
        infoButton.addEventListener('click', function(e) {
            e.preventDefault();
            eventInfo.scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    // Modal de compra de boletas
    const modalBoletas = document.getElementById('modal-boletas');
    const modalFormulario = document.getElementById('modal-formulario');
    const btnComprar = document.getElementById('comprar-boletas-btn');
    const btnComprar2 = document.getElementById('comprar-boletas-btn2');
    const closeBtn = document.querySelector('.close-modal');
    const closeBtnForm = document.querySelector('.close-modal-form');
    
    // Variables para almacenar la selección
    let boletaSeleccionada = {
        tipo: '',
        precio: 0
    };
    
    // Abrir modal con el botón principal
    if (btnComprar && modalBoletas) {
        btnComprar.addEventListener('click', function(e) {
            e.preventDefault();
            modalBoletas.style.display = 'block';
            document.body.style.overflow = 'hidden'; // Evitar scroll en el fondo
        });
    }
    
    // Abrir modal con el segundo botón
    if (btnComprar2 && modalBoletas) {
        btnComprar2.addEventListener('click', function(e) {
            e.preventDefault();
            modalBoletas.style.display = 'block';
            document.body.style.overflow = 'hidden';
        });
    }
    
    // Cerrar modal con el botón X
    if (closeBtn && modalBoletas) {
        closeBtn.addEventListener('click', function() {
            modalBoletas.style.display = 'none';
            document.body.style.overflow = 'auto'; // Restaurar scroll
        });
    }
    
    // Cerrar modal de formulario con el botón X
    if (closeBtnForm && modalFormulario) {
        closeBtnForm.addEventListener('click', function() {
            modalFormulario.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }
    
    // Cerrar modales haciendo clic fuera del contenido
    window.addEventListener('click', function(e) {
        if (e.target === modalBoletas) {
            modalBoletas.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
        if (e.target === modalFormulario) {
            modalFormulario.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Manejar la selección de tipo de boleta
    const botonesSeleccion = document.querySelectorAll('.ticket-button');
    botonesSeleccion.forEach(function(boton) {
        boton.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Guardar la selección
            boletaSeleccionada.tipo = this.getAttribute('data-tipo');
            boletaSeleccionada.precio = parseInt(this.getAttribute('data-precio'));
            
            // Actualizar el formulario
            document.getElementById('resumen-tipo').textContent = boletaSeleccionada.tipo;
            document.getElementById('resumen-precio').textContent = formatearPrecio(boletaSeleccionada.precio);
            actualizarTotal();
            
            // Mostrar/ocultar opciones de bebida para VIP y PALCO
            const bebidaOption = document.getElementById('bebida-option');
            if (boletaSeleccionada.tipo === 'VIP' || boletaSeleccionada.tipo === 'PALCO') {
                bebidaOption.style.display = 'block';
            } else {
                bebidaOption.style.display = 'none';
            }
            
            // Cerrar el modal de boletas y abrir el de formulario
            modalBoletas.style.display = 'none';
            modalFormulario.style.display = 'block';
        });
    });
    
    // Manejar los botones de cantidad
    const minusBtn = document.querySelector('.minus-btn');
    const plusBtn = document.querySelector('.plus-btn');
    const cantidadInput = document.getElementById('cantidad');
    
    if (minusBtn && cantidadInput) {
        minusBtn.addEventListener('click', function() {
            let cantidad = parseInt(cantidadInput.value);
            if (cantidad > 1) {
                cantidadInput.value = cantidad - 1;
                document.getElementById('resumen-cantidad').textContent = cantidadInput.value;
                actualizarTotal();
            }
        });
    }
    
    if (plusBtn && cantidadInput) {
        plusBtn.addEventListener('click', function() {
            let cantidad = parseInt(cantidadInput.value);
            if (cantidad < 10) {
                cantidadInput.value = cantidad + 1;
                document.getElementById('resumen-cantidad').textContent = cantidadInput.value;
                actualizarTotal();
            }
        });
    }
    
    // Función para actualizar el total
    function actualizarTotal() {
        const cantidad = parseInt(cantidadInput.value);
        const total = boletaSeleccionada.precio * cantidad;
        document.getElementById('resumen-total').textContent = formatearPrecio(total);
    }
    
    // Formatear precio como moneda colombiana
    function formatearPrecio(precio) {
        return '$' + precio.toLocaleString('es-CO');
    }
    
    // Manejar el botón de WhatsApp
    const whatsappBtn = document.getElementById('comprar-whatsapp');
    if (whatsappBtn) {
        whatsappBtn.addEventListener('click', function() {
            const nombre = document.getElementById('nombre').value.trim();
            const cedula = document.getElementById('cedula').value.trim();
            const telefono = document.getElementById('telefono').value.trim();
            const edad = document.getElementById('edad').value.trim();
            const cantidad = document.getElementById('cantidad').value;
            
            // Validar formulario
            if (!nombre || !cedula || !telefono || !edad) {
                alert('Por favor, completa todos los campos del formulario.');
                return;
            }
            
            // Obtener preferencia de bebida si aplica
            let bebida = '';
            if (boletaSeleccionada.tipo === 'VIP' || boletaSeleccionada.tipo === 'PALCO') {
                bebida = document.querySelector('input[name="bebida"]:checked').value;
            }
            
            // Calcular total
            const total = boletaSeleccionada.precio * parseInt(cantidad);
            
            // Construir mensaje para WhatsApp con el formato especificado
            let mensaje = `RESERVA DE BOLETAS - RING URABA\n\n\n\nDatos personales:\n\n- Nombre: ${nombre}\n\n- Cédula: ${cedula}\n\n- Edad: ${edad}\n\n- Teléfono: ${telefono}\n\nBoletas seleccionadas:\n\n- ${boletaSeleccionada.tipo}: ${cantidad} x ${formatearPrecio(boletaSeleccionada.precio)} = ${formatearPrecio(total)}`;
            
            // Siempre incluir la preferencia de bebida para VIP y PALCO, más destacada
            if (boletaSeleccionada.tipo === 'VIP' || boletaSeleccionada.tipo === 'PALCO') {
                mensaje += `\n\n- Bebida seleccionada: ${bebida}`;
            }
            
            mensaje += `\n\nTOTAL: ${formatearPrecio(total)}`;
            
            // Codificar mensaje para URL
            const mensajeCodificado = encodeURIComponent(mensaje);
            
            // Abrir WhatsApp con el mensaje
            window.open(`https://wa.me/573148928600?text=${mensajeCodificado}`, '_blank');
        });
    }
    
    // Animación para elementos cuando aparecen en la pantalla
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.info-card, .presenter-card, .chercha-highlight, .fighters-list, .cta-button');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (elementPosition < screenPosition) {
                element.classList.add('animate');
            }
        });
    };
    
    // Ejecutar la animación al cargar y al hacer scroll
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Ejecutar una vez al cargar la página
    
    // Efecto de brillo al pasar el cursor sobre el botón de CTA
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            this.style.setProperty('--x', `${x}px`);
            this.style.setProperty('--y', `${y}px`);
        });
    }
});