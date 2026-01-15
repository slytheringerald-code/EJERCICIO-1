export { };
// Declaración de variables con tipos primitivos
const nombre: string = "GERALDYN";
const edad: number = 23;
const esEstudiante: boolean = true;

// Impresión de valores en la consola
console.log("Mi Nombre:", nombre);
console.log("Mi Edad:", edad);
console.log("¿Soy estudiante?:", esEstudiante);

// Ejercicio 2: Modifica el valor de una variable con tipo any
let variableAny: any = 23;
console.log("Mi Valor inicial (numérico):", variableAny);

variableAny = "GERALDYN";
console.log("Mi Valor modificado (texto):", variableAny);

// Ejercicio 3: Combina variables primarias
const mensaje: string = `Mi nombre es ${nombre} y tengo ${edad} años.`;
console.log(mensaje);

// Ejercicio 4: Parámetros opcionales simulados
const nombreOpcional: string = "GERALDYN";
const edadOpcional: number | undefined = 23; // Puedes cambiar esto para probar el otro caso

if (edadOpcional !== undefined) {
    console.log(`Mi Nombre: ${nombreOpcional}, Mi Edad: ${edadOpcional}`);
} else {
    console.log("No proporcioné mi edad");
}

// Ejercicio 5: Datos nulos y diferenciados
let variableNull: string | null = "GERALDYN";
console.log("Mi Valor inicial:", variableNull);

variableNull = null;
console.log("Mi Valor modificado:", variableNull);
console.log("Mi Explicación: En TypeScript, 'null' se usa para representar la ausencia intencional de cualquier valor de objeto (un 'no valor').");

// Ejercicio 6: Uso de unknown
let variableUnknown: unknown = "Hola";

console.log(`Valor: ${variableUnknown}`);
if (typeof variableUnknown === "string") {
    console.log("Es mi cadena de texto");
}

variableUnknown = 23;
console.log(`Valor: ${variableUnknown}`);
if (typeof variableUnknown === "number") {
    console.log("Es mi número");
}

// Ejercicio 7: Tipos literales
let diaSemana: "Lunes" | "Martes" | "Miércoles";

diaSemana = "Lunes"; // Válido
console.log("Mi día seleccionado:", diaSemana);

// diaSemana = "Jueves"; // Error: El tipo '"Jueves"' no es asignable al tipo '"Lunes" | "Martes" | "Miércoles"'.

// Ejercicio 8: Cálculo simple con datos primitivos
const primerNumero: number = 20;
const segundoNumero: number = 23; // Usando MI edad como dato

const suma: number = primerNumero + segundoNumero;
console.log(`Mi suma de ${primerNumero} + ${segundoNumero} es:`, suma);

// Ejercicio 9: Comparaciones lógicas
const tengoTareas: boolean = true;
const tengoTiempoLibre: boolean = false;

const puedoSalir: boolean = !tengoTareas && tengoTiempoLibre;
console.log("¿Puedo salir?:", puedoSalir);

const estoyOcupado: boolean = tengoTareas || !tengoTiempoLibre;
console.log("¿Estoy ocupado?:", estoyOcupado);

// Ejercicio 10: Uso de objetos
const miPerfil: { nombre: string; edad: number; esEstudiante: boolean } = {
    nombre: "GERALDYN",
    edad: 23,
    esEstudiante: true
};

console.log("Mi Nombre (desde objeto):", miPerfil.nombre);
console.log("Mi Edad (desde objeto):", miPerfil.edad);
console.log("¿Soy estudiante? (desde objeto):", miPerfil.esEstudiante);
