<?php
header("Content-Type: application/json");
require_once __DIR__ . '/Modelo/Productos.php';

$accion = $_POST['Accion'] ?? '';
$response = [];

switch ($accion) {

    case 'Guardar':
        $producto = new Producto($_POST);

        if ($producto->guardar()) {
            $response = [
                "success" => true,
                "message" => "Producto guardado correctamente",
                "accion"  => "Guardar"
            ];
        } else {
            $response = [
                "success" => false,
                "message" => "Producto no creado",
                "accion"  => "Guardar",
                "errors"  => $producto->errors
            ];
        }
        break;

    case 'Modificar':
        $producto = new Producto($_POST);

        if ($producto->editar()) {
            $response = [
                "success" => true,
                "message" => "Producto actualizado correctamente",
                "accion"  => "Modificar"
            ];
        } else {
            $response = [
                "success" => false,
                "message" => "Producto no actualizado",
                "accion"  => "Modificar",
                "errors"  => $producto->errors
            ];
        }
        break;

    case 'Listar':
        $productos = Producto::listarTodos();
        $response = [
            "success" => true,
            "message" => "Listado obtenido",
            "accion"  => "Listar",
            "data"    => $productos
        ];
        break;

    case 'Buscar':
        $id = $_POST['id'] ?? null;
        $producto = Producto::buscarPorId($id);

        if ($producto) {
            $response = [
                "success" => true,
                "message" => "Producto encontrado",
                "accion"  => "Buscar",
                "data"    => $producto
            ];
        } else {
            $response = [
                "success" => false,
                "message" => "Producto no encontrado",
                "accion"  => "Buscar"
            ];
        }
        break;

    default:
        $response = [
            "success" => false,
            "message" => "Acción no válida",
            "accion"  => $accion
        ];
        break;
}

echo json_encode($response);
exit;