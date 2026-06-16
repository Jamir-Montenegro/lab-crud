# 🛒 Laboratorio CRUD con Fetch API + PHP OOP + MySQL

## 📌 Introducción

Este laboratorio tiene como objetivo implementar una aplicación web dinámica de gestión de productos utilizando PHP orientado a objetos y MySQL, incorporando peticiones asíncronas mediante la Fetch API de JavaScript. La aplicación permite registrar, editar, buscar y listar productos a través de un formulario dinámico sin recargar la página.

---

## 🧠 Arquitectura del Sistema

### 📋 Registro de Productos
Permite crear nuevos productos almacenando la información en la base de datos mediante peticiones asíncronas con Fetch API.

### ✏️ Edición de Productos
Carga los datos del producto seleccionado en el formulario y permite modificarlos enviando una petición al servidor.

### 🔍 Búsqueda y Listado
Lista todos los productos registrados en una tabla dinámica que se actualiza automáticamente después de cada operación.

### 🗄️ Base de Datos
Almacena los productos con sus atributos: código, nombre, precio y cantidad disponible en inventario.

---

## 🎯 Objetivo del Laboratorio

Desarrollar una aplicación web dinámica bajo la arquitectura cliente-servidor, integrando peticiones asíncronas con Fetch API y un backend robusto en PHP OOP con MySQL, enfocándose en la resolución de problemas técnicos y el aseguramiento de la integridad de los datos.

---

## ⚙️ Prerrequisitos

### 🧩 Entorno de Desarrollo

* 🐘 PHP 8.0 o superior
* 🗄️ MySQL o MariaDB
* 🌐 WampServer o XAMPP
* 💻 Visual Studio Code
* 🌍 Navegador moderno con soporte para Fetch API

---

## 📦 Dependencias Utilizadas

No requiere instalación de paquetes externos. Solo se utilizan:

* PHP PDO (incluido en PHP)
* Bootstrap 5 (CDN)
* SweetAlert2 (CDN)

```html
<!-- Bootstrap -->
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">

<!-- SweetAlert2 -->
<script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
```

---

## 🛠️ Configuración del Proyecto

### 1️⃣ Clonar o copiar el proyecto en la carpeta www

```bash
C:\wamp64\www\lab-crud\
```

### 2️⃣ Configurar conexión a la base de datos

Editar las variables en `Modelo/conexion.php`:

```php
$host = "localhost";
$db   = "productosdb";
$user = "root";
$pass = "";
```

### 3️⃣ Importar la base de datos

Ejecutar el script SQL en phpMyAdmin o MySQL:

```sql
CREATE DATABASE productosdb;
USE productosdb;

CREATE TABLE productos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  codigo VARCHAR(20) NOT NULL,
  producto VARCHAR(100) NOT NULL,
  precio DECIMAL(10,2) NOT NULL,
  cantidad INT NOT NULL
);
```

---

## 📁 Estructura del Proyecto
lab-crud/

│

├── index.html          → Formulario principal con Bootstrap

├── script.js           → Lógica Fetch + switch en JavaScript

├── registrar.php       → Controlador con switch PHP (Guardar/Modificar/Listar/Buscar)

│

└── Modelo/

├── conexion.php    → Clase DB con PDO (insertSeguro, updateSeguro, query)

└── Productos.php   → Clase Producto (guardar, editar, buscar, validar)

---

## 🔄 Funcionamiento del CRUD

### Guardar
1. El usuario llena el formulario (Código, Producto, Precio, Cantidad).
2. JavaScript valida los campos del lado del cliente.
3. Se crea un FormData y se envía con Fetch a `registrar.php`.
4. PHP valida del lado del servidor y ejecuta el INSERT con PDO.
5. Se devuelve JSON con `success`, `message` y `accion`.
6. SweetAlert2 muestra el resultado y se recarga la tabla.

### Editar
1. El usuario hace clic en "Editar" en la tabla.
2. Los datos se cargan en el formulario automáticamente.
3. Al hacer clic en "Actualizar", se envía el FormData con `Accion = Modificar`.
4. PHP ejecuta el UPDATE con PDO y devuelve la respuesta JSON.

### Listar / Buscar
1. Al cargar la página se llama automáticamente a `ListarProductos()`.
2. Fetch envía `Accion = Listar` y recibe el arreglo de productos en JSON.
3. La tabla se genera dinámicamente con los datos recibidos.

---

## 🚀 Ejecución del Proyecto

Iniciar Apache y MySQL desde WampServer o XAMPP.

Acceder desde el navegador:

```text
http://localhost/lab-crud/
```

---

## 🛡️ Medidas de Seguridad Implementadas

* Uso de consultas preparadas (PDO Prepared Statements).
* Validación de entradas del lado del cliente (JavaScript).
* Validación de entradas del lado del servidor (PHP).
* Protección contra inyección SQL mediante PDO.
* Respuestas JSON limpias sin ruido en la salida del servidor.
* Header `Content-Type: application/json` en todas las respuestas.

---

## ⚠️ Problemas Encontrados y Soluciones

### ❌ Error: "Not Found" al acceder desde el navegador
**Solución:**
Verificar que la carpeta del proyecto esté dentro de `C:\wamp64\www\` y que WampServer esté corriendo (icono verde).

### ❌ Error: Fetch recibe HTML en lugar de JSON
**Solución:**
Asegurarse de que `registrar.php` tenga `header("Content-Type: application/json");` como primera línea y que no haya ningún `echo`, `var_dump` o espacio fuera del `json_encode()`.

### ❌ Error: "Class DB not found"
**Solución:**
Verificar que el `require_once` en `Productos.php` apunte correctamente a `conexion.php` usando `__DIR__`.

### ❌ Error: Campos con caracteres especiales rompen la tabla
**Solución:**
Asegurarse de que los archivos estén guardados en UTF-8 sin BOM desde VS Code.

## Resulttados
<img width="1920" height="827" alt="image" src="https://github.com/user-attachments/assets/8b3b689c-4f0f-40a5-8248-886a196578d4" />


---

## 📚 Referencias

* https://www.php.net/manual/es/book.pdo.php
* https://developer.mozilla.org/es/docs/Web/API/Fetch_API
* https://sweetalert2.github.io
* https://getbootstrap.com/docs/5.3

---

## 📅 Fecha de Ejecución

Junio 2026

---

## 👨‍💻 Autor

Este laboratorio ha sido desarrollado por el estudiante de la Universidad Tecnológica de Panamá.

**Nombre:** Jamir Montenegro
**Correo:** jamir.montenegro@utp.ac.pa
**Carrera:** Desarrollo y Gestión de Software
**Universidad:** Universidad Tecnológica de Panamá (UTP)
