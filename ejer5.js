// Ejercicio 5: Libros

let libros = [
  { codigo: "L1", titulo: "Cien años de soledad", autor: "García Márquez", año: 1967 },
  { codigo: "L2", titulo: "La hojarasca", autor: "García Márquez", año: 1955 },
  { codigo: "L3", titulo: "El coronel no tiene quien le escriba", autor: "García Márquez", año: 1961 }
];

// pedir código y buscar
let buscarCodigo = prompt("Digite el código del libro:");
let libro = libros.find(l => l.codigo === buscarCodigo);

// mostrar resultado
if (libro) {
  console.log("Libro encontrado:");
  console.log("Título: " + libro.titulo);
  console.log("Autor: " + libro.autor);
  console.log("Año: " + libro.año);
  alert("Encontrado: " + libro.titulo + " (" + libro.autor + ")");
} else {
  alert("No existe libro con ese código");
}
