// Ejercicio 2: Promedio de estudiantes 

// lista de estudiantes con sus notas
let estudiantes = [
  { codigo: "E1", nombre: "Ana", notas: [3.5, 4.0, 5.0] },
  { codigo: "E2", nombre: "Luis", notas: [2.5, 3.0, 3.8] },
  { codigo: "E3", nombre: "Maria", notas: [4.5, 4.8, 5.0] }
];

// función para sacar promedio
function calcularPromedio(notas) {
  let suma = 0;
  notas.forEach(n => suma += n);
  return suma / notas.length;
}

// sacar promedio de cada estudiante
estudiantes.forEach(e => {
  e.promedio = calcularPromedio(e.notas);
  console.log(e.nombre + " tiene promedio " + e.promedio.toFixed(2));
});

// buscar el estudiante con mayor promedio
let mejor = estudiantes[0];
estudiantes.forEach(e => {
  if (e.promedio > mejor.promedio) {
    mejor = e;
  }
});

console.log("El mejor promedio es de " + mejor.nombre + ": " + mejor.promedio.toFixed(2));
alert("El mejor promedio es de " + mejor.nombre + ": " + mejor.promedio.toFixed(2));
