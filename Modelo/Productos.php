<?php
require_once __DIR__ . '/conexion.php';

class Producto {
    public $codigo;
    public $producto;
    public $precio;
    public $cantidad;
    public $id;

    public $errors = [];

    public function __construct($data) {
        $this->id       = isset($data['id']) ? $data['id'] : null;
        $this->codigo   = isset($data['codigo']) ? trim($data['codigo']) : '';
        $this->producto = isset($data['producto']) ? trim($data['producto']) : '';
        $this->precio   = isset($data['precio']) ? $data['precio'] : '';
        $this->cantidad = isset($data['cantidad']) ? $data['cantidad'] : '';
    }

    // Validación de campos
    public function validar() {
        $this->errors = [];

        if (empty($this->codigo)) {
            $this->errors['codigo'] = "El código es obligatorio";
        }
        if (empty($this->producto)) {
            $this->errors['producto'] = "El nombre del producto es obligatorio";
        }
        if ($this->precio === '' || !is_numeric($this->precio) || $this->precio < 0) {
            $this->errors['precio'] = "El precio debe ser un número válido mayor o igual a 0";
        }
        if ($this->cantidad === '' || !is_numeric($this->cantidad) || $this->cantidad < 0) {
            $this->errors['cantidad'] = "La cantidad debe ser un número válido mayor o igual a 0";
        }

        return empty($this->errors);
    }

    // Guardar (INSERT)
    public function guardar() {
        if (!$this->validar()) {
            return false;
        }

        $db = DB::getInstance();
        $sql = "INSERT INTO productos (codigo, producto, precio, cantidad) VALUES (:codigo, :producto, :precio, :cantidad)";
        $params = [
            ':codigo'   => $this->codigo,
            ':producto' => $this->producto,
            ':precio'   => $this->precio,
            ':cantidad' => $this->cantidad
        ];

        try {
            $db->insertSeguro($sql, $params);
            return true;
        } catch (Exception $e) {
            $this->errors['general'] = "Error al guardar: " . $e->getMessage();
            return false;
        }
    }

    // Editar (UPDATE)
    public function editar() {
        if (!$this->validar()) {
            return false;
        }

        if (empty($this->id)) {
            $this->errors['id'] = "ID requerido para actualizar";
            return false;
        }

        $db = DB::getInstance();
        $sql = "UPDATE productos SET codigo = :codigo, producto = :producto, precio = :precio, cantidad = :cantidad WHERE id = :id";
        $params = [
            ':codigo'   => $this->codigo,
            ':producto' => $this->producto,
            ':precio'   => $this->precio,
            ':cantidad' => $this->cantidad,
            ':id'       => $this->id
        ];

        try {
            $db->updateSeguro($sql, $params);
            return true;
        } catch (Exception $e) {
            $this->errors['general'] = "Error al actualizar: " . $e->getMessage();
            return false;
        }
    }

    // Buscar todos / listar
    public static function listarTodos() {
        $db = DB::getInstance();
        return $db->query("SELECT * FROM productos ORDER BY id DESC");
    }

    // Buscar uno por ID
    public static function buscarPorId($id) {
        $db = DB::getInstance();
        $resultado = $db->query("SELECT * FROM productos WHERE id = :id", [':id' => $id]);
        return $resultado ? $resultado[0] : null;
    }
}