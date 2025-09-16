// Simulación Cajero Automático 

let clientes = [
  {
    cedula: "123",
    pin: "1111",
    cuentas: [
      { tipo: "ahorros", numero: "A1", saldo: 200000 },
      { tipo: "corriente", numero: "C1", saldo: 500000 }
    ]
  },
  {
    cedula: "456",
    pin: "2222",
    cuentas: [
      { tipo: "ahorros", numero: "A2", saldo: 100000 }
    ]
  }
];

// buscar cliente con find
function buscarCliente(cedula) {
  let cliente = clientes.find(c => c.cedula === cedula);
  return cliente;
}

// validar pin con máximo 3 intentos
function validarPin(cliente) {
  let intentos = 0;
  while (intentos < 3) {
    let pinIngresado = prompt("Digite su PIN:");
    if (pinIngresado === cliente.pin) {
      return true;
    }
    intentos++;
    alert("PIN incorrecto, intento " + intentos);
  }
  return false;
}

// mostrar cuentas y elegir
function elegirCuenta(cliente) {
  let texto = "Seleccione la cuenta:\n";
  cliente.cuentas.forEach((c, i) => {
    texto += (i + 1) + ") " + c.tipo + " " + c.numero + " saldo: " + c.saldo + "\n";
  });
  let opcion = parseInt(prompt(texto));
  return opcion - 1;
}

// operaciones
function retirar(cliente) {
  let idx = elegirCuenta(cliente);
  let monto = parseInt(prompt("Monto a retirar (múltiplos de 50000):"));
  if (monto % 50000 !== 0) {
    alert("Monto inválido.");
    return;
  }
  if (cliente.cuentas[idx].saldo >= monto) {
    cliente.cuentas[idx].saldo -= monto;
    alert("Retiro exitoso. Nuevo saldo: " + cliente.cuentas[idx].saldo);
  } else {
    alert("Saldo insuficiente.");
  }
}

function depositar(cliente) {
  let idx = elegirCuenta(cliente);
  let monto = parseInt(prompt("Monto a depositar:"));
  let tipo = prompt("¿Efectivo o cheque?");
  cliente.cuentas[idx].saldo += monto;
  alert("Depósito en " + tipo + " registrado. Nuevo saldo: " + cliente.cuentas[idx].saldo);
}

function transferir(cliente) {
  let idxOrigen = elegirCuenta(cliente);
  let cedulaDestino = prompt("Digite cédula destino:");
  let destino = buscarCliente(cedulaDestino);
  if (!destino) {
    alert("Cliente no encontrado.");
    return;
  }
  let idxDestino = elegirCuenta(destino);
  let monto = parseInt(prompt("Monto a transferir:"));
  if (cliente.cuentas[idxOrigen].saldo >= monto) {
    cliente.cuentas[idxOrigen].saldo -= monto;
    destino.cuentas[idxDestino].saldo += monto;
    alert("Transferencia realizada. Nuevo saldo: " + cliente.cuentas[idxOrigen].saldo);
  } else {
    alert("Saldo insuficiente.");
  }
}

function consultarSaldo(cliente) {
  cliente.cuentas.map(c => {
    console.log(c.tipo + " " + c.numero + ": " + c.saldo);
  });
  alert("Consulta realizada (mira en consola).");
}

// menú principal
function menu(cliente) {
  let salir = false;
  while (!salir) {
    let op = prompt("1. Retiro\n2. Depósito\n3. Transferencia\n4. Consultar saldo\n5. Salir");
    if (op === "1") retirar(cliente);
    else if (op === "2") depositar(cliente);
    else if (op === "3") transferir(cliente);
    else if (op === "4") consultarSaldo(cliente);
    else if (op === "5") salir = true;
    else alert("Opción inválida");
  }
}

// programa principal
function cajero() {
  let cedula = prompt("Digite su cédula:");
  let cliente = buscarCliente(cedula);
  if (!cliente) {
    alert("Cliente no registrado.");
    return;
  }
  if (validarPin(cliente)) {
    menu(cliente);
  } else {
    alert("Superó los intentos de PIN.");
  }
}

