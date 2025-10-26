// Proyecto: Gestión de Productos (CRUD básico)
// En este proyecto simularemos un CRUD básico (Crear, Leer, Eliminar)
// usando un arreglo (array) de objetos y funciones.

// Lista inicial de productos (array de objetos)
let productos = [
  { nombre: "Laptop", precio: 2500 },
  { nombre: "Mouse", precio: 50 },
  { nombre: "Teclado", precio: 100 }
];

// Función para agregar un producto
function agregarProducto(nombre, precio) {
  productos.push({ nombre, precio });
  console.log(`Producto agregado: ${nombre} - $${precio}`);
}

//  Función para listar todos los productos
function listarProductos() {
  console.log("Lista actual de productos:");
  productos.forEach((p, i) => {
    console.log(`${i + 1}. ${p.nombre} - $${p.precio}`);
  });
}

//  Función para eliminar un producto por su nombre
function eliminarProducto(nombre) {
  productos = productos.filter((p) => p.nombre !== nombre);
  console.log(`Producto eliminado: ${nombre}`);
}

// Probar el CRUD paso a paso
listarProductos(); // lista inicial

agregarProducto("Auriculares", 120); // crear
listarProductos(); // ver lista actualizada

eliminarProducto("Mouse"); // eliminar
listarProductos(); // ver lista final


