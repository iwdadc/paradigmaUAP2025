import { biblioteca } from "./clases/Biblioteca";

// ========== Crear libros ==========
const libro1 = biblioteca.agregarLibro("El Quijote", "Cervantes", "1111");
const libro2 = biblioteca.agregarLibro("1984", "Orwell", "2222");

// ========== Registrar socios ==========
const socio1 = biblioteca.registrarSocio(1, "Ana", "Pérez");
const socio2 = biblioteca.registrarSocio(2, "Juan", "García");
const socio3 = biblioteca.registrarSocio(3, "Lucía", "Martínez");

// ========== Escenario de prueba ==========

// 1. Ana retira "1984"
biblioteca.retirarLibro(1, "2222");

// 2. Juan intenta reservar "1984"
biblioteca.reservarLibro(2, "2222");

// 3. Lucía también reserva "1984"
biblioteca.reservarLibro(3, "2222");

// 4. Ana devuelve "1984"
biblioteca.devolverLibro(1, "2222");

// 5. Ver notificaciones de Juan y Lucía
console.log("\n=== Notificaciones de Juan ===");
console.log(socio2.verNotis());

console.log("\n=== Notificaciones de Lucía ===");
console.log(socio3.verNotis());
