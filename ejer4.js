// Ejercicio 4: Empleados y salarios

let empleados = [
  { codigo: "E1", nombre: "Carlos", salario: 1500000 },
  { codigo: "E2", nombre: "Lucía", salario: 2200000 },
  { codigo: "E3", nombre: "Pedro", salario: 1800000 },
  { codigo: "E4", nombre: "Diana", salario: 2500000 }
];

// calcular salario promedio
let suma = 0;
empleados.forEach(e => {
  suma += e.salario;
});
let promedio = suma / empleados.length;
console.log("El salario promedio es: " + promedio);

// mostrar empleados con salario mayor al promedio
console.log("Empleados con salario por encima del promedio:");
empleados.forEach(e => {
  if (e.salario > promedio) {
    console.log(e.nombre + " (" + e.codigo + "): " + e.salario);
  }
});

// alerta con el promedio
alert("El salario promedio es: " + promedio);
