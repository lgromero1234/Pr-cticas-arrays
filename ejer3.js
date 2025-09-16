// Ejercicio 3: Inventario de productos

let productos = [
  { codigo: "P1", nombre: "Arroz", precio: 2500, cantidad: 30 },
  { codigo: "P2", nombre: "Azúcar", precio: 2000, cantidad: 20 },
  { codigo: "P3", nombre: "Aceite", precio: 8000, cantidad: 15 }
];

// mostrar cada producto y su valor total
productos.forEach(p => {
  let valor = p.precio * p.cantidad;
  console.log(p.nombre + " (" + p.codigo + ") vale en total: " + valor);
});

// calcular valor total de todo el inventario
let total = 0;
productos.forEach(p => {
  total += p.precio * p.cantidad;
});

console.log("Valor total del inventario: " + total);
alert("Valor total del inventario: " + total);
