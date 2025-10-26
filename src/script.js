
// VARIABLES Y CONSTANTES


// let: permite cambiar su valor
let nombre = "Denis";
let edad = 25;
let ciudad = "Cochabamba";

// const: no se puede cambiar una vez asignado
const PI = 3.1416;

// console.log() sirve para mostrar información en la consola del navegador (F12 → pestaña "Console")
console.log("Hola, mi nombre es", nombre);
console.log("Tengo", edad, "años y vivo en", ciudad);
console.log("El valor de PI es", PI);


// OPERACIONES MATEMÁTICAS

let a = 10;
let b = 5;

let suma = a + b;
let resta = a - b;
let producto = a * b;
let division = a / b;

console.log(`Suma: ${suma}, Resta: ${resta}, Producto: ${producto}, División: ${division}`);


// CONDICIONALES (if / else)

// Sirven para ejecutar código dependiendo de una condición (verdadero o falso)

if (edad >= 18) {
  console.log("Eres mayor de edad ✅");
} else {
  console.log("Eres menor de edad ❌");
}


// BUCLES (for)

// Repite una acción varias veces

for (let i = 1; i <= 5; i++) {
  console.log("Iteración número", i);
}


// ARREGLOS (Arrays)

// Un array es una lista ordenada de datos
let frutas = ["manzana", "pera", "uva"];
frutas.push("naranja"); // agrega un nuevo elemento al final

console.log("Lista de frutas:");
frutas.forEach((fruta) => console.log(fruta)); // recorre el arreglo


// MÉTODOS MODERNOS DE ARRAYS

let precios = [10, 20, 30, 40];

// map(): transforma cada elemento
let preciosConIVA = precios.map((p) => p * 1.13);

// filter(): selecciona solo algunos
let preciosAltos = precios.filter((p) => p > 25);

// reduce(): acumula todo en un solo valor
let total = precios.reduce((acc, val) => acc + val, 0);

console.log("Precios con IVA:", preciosConIVA);
console.log("Precios mayores a 25:", preciosAltos);
console.log("Suma total:", total);


// OBJETOS

// Un objeto guarda varios datos con nombre y valor
let persona = {
  nombre: "Carlos",
  edad: 25,
  profesion: "Desarrollador"
};

console.log(`Soy ${persona.nombre}, tengo ${persona.edad} años y trabajo como ${persona.profesion}.`);


// FUNCIONES

// Una función es una acción o tarea que puedes reutilizar
function saludar(nombre) {
  console.log(`Hola ${nombre}, bienvenido al curso de JavaScript moderno.`);
}
saludar("Denis");


// FUNCIONES FLECHA (Arrow Functions)

// Versión más corta y moderna de las funciones
const sumar = (x, y) => x + y;
console.log("Resultado de sumar(5, 8):", sumar(5, 8));

