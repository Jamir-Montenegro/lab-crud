const form = document.getElementById('formProducto');
const btnGuardar = document.getElementById('btnGuardar');
const btnActualizar = document.getElementById('btnActualizar');
const btnCancelar = document.getElementById('btnCancelar');
const tabla = document.getElementById('tablaProductos');

// Listar productos al cargar la página
document.addEventListener('DOMContentLoaded', ListarProductos);

// Botones llaman a una función central que usa switch
btnGuardar.addEventListener('click', () => procesarFormulario('Guardar'));
btnActualizar.addEventListener('click', () => procesarFormulario('Modificar'));
btnCancelar.addEventListener('click', resetFormulario);

// Función central: valida y decide la acción según el switch
function procesarFormulario(accion) {

    // Validación del lado del cliente antes de enviar
    if (!validarFormulario()) {
        return; // Detiene el envío si hay errores
    }

    const formData = new FormData(form);

   
    switch (accion) {
        case 'Guardar':
            formData.append('Accion', 'Guardar');
            enviarDatos(formData, 'Guardar');
            break;

        case 'Modificar':
            formData.append('Accion', 'Modificar');
            enviarDatos(formData, 'Modificar');
            break;

        default:
            Swal.fire('Error', 'Acción no reconocida', 'error');
    }
}

// Validaciones en el cliente
function validarFormulario() {
    const codigo = document.getElementById('codigo').value.trim();
    const producto = document.getElementById('producto').value.trim();
    const precio = document.getElementById('precio').value;
    const cantidad = document.getElementById('cantidad').value;

    let errores = [];

    if (codigo === '') {
        errores.push('El código es obligatorio');
    }
    if (producto === '') {
        errores.push('El nombre del producto es obligatorio');
    }
    if (precio === '' || isNaN(precio) || parseFloat(precio) < 0) {
        errores.push('El precio debe ser un número válido mayor o igual a 0');
    }
    if (cantidad === '' || isNaN(cantidad) || parseInt(cantidad) < 0) {
        errores.push('La cantidad debe ser un número válido mayor o igual a 0');
    }

    if (errores.length > 0) {
        Swal.fire({
            title: 'Errores de validación',
            html: errores.join('<br>'),
            icon: 'warning'
        });
        return false;
    }

    return true;
}

// Envía los datos al servidor (reutilizable para Guardar y Modificar)
function enviarDatos(formData, accionTexto) {
    fetch('registrar.php', {
        method: 'POST',
        body: formData
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Error en la respuesta del servidor');
        }
        return response.json();
    })
    .then(data => {
        if (data.success) {
            Swal.fire('Éxito', data.message, 'success');

            if (accionTexto === 'Guardar') {
                form.reset();
            } else {
                resetFormulario();
            }

            ListarProductos();
        } else {
            let msgErrores = data.message;
            if (data.errors) {
                msgErrores += '<br>' + Object.values(data.errors).join('<br>');
            }
            Swal.fire({ title: 'Error', html: msgErrores, icon: 'error' });
        }
    })
    .catch(error => {
        Swal.fire('Error', 'No se pudo conectar con el servidor: ' + error.message, 'error');
    });
}

// Listar productos (función reutilizable)
function ListarProductos() {
    const formData = new FormData();
    formData.append('Accion', 'Listar');

    fetch('registrar.php', {
        method: 'POST',
        body: formData
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Error al obtener productos');
        }
        return response.json();
    })
    .then(data => {
        tabla.innerHTML = '';

        if (data.success && data.data.length > 0) {
            data.data.forEach(prod => {
                const fila = `
                    <tr>
                        <td>${prod.id}</td>
                        <td>${prod.codigo}</td>
                        <td>${prod.producto}</td>
                        <td>$${parseFloat(prod.precio).toFixed(2)}</td>
                        <td>${prod.cantidad}</td>
                        <td>
                            <button class="btn btn-sm btn-info" onclick="cargarParaEditar(${prod.id}, '${prod.codigo}', '${prod.producto}', ${prod.precio}, ${prod.cantidad})">Editar</button>
                        </td>
                    </tr>
                `;
                tabla.innerHTML += fila;
            });
        } else {
            tabla.innerHTML = '<tr><td colspan="6" class="text-center">No hay productos registrados</td></tr>';
        }
    })
    .catch(error => {
        Swal.fire('Error', 'No se pudo cargar la lista: ' + error.message, 'error');
    });
}

// Cargar datos del producto en el formulario para editar
function cargarParaEditar(id, codigo, producto, precio, cantidad) {
    document.getElementById('id').value = id;
    document.getElementById('codigo').value = codigo;
    document.getElementById('producto').value = producto;
    document.getElementById('precio').value = precio;
    document.getElementById('cantidad').value = cantidad;

    btnGuardar.style.display = 'none';
    btnActualizar.style.display = 'inline-block';
    btnCancelar.style.display = 'inline-block';
}

// Resetear formulario al modo "Registrar"
function resetFormulario() {
    form.reset();
    document.getElementById('id').value = '';

    btnGuardar.style.display = 'inline-block';
    btnActualizar.style.display = 'none';
    btnCancelar.style.display = 'none';
}