import { Libro } from "./Libro";
import { Socio } from "./Socio";

class Biblioteca {
  private inventario: Libro[] = [];
  private socios: Socio[] = [];
  private DURACION = 14; // días por defecto
  private reservas: Map<string, Socio[]> = new Map();

  // ========== LIBROS ==========
  public agregarLibro(titulo: string, autor: string, isbn: string): Libro {
    const libro = new Libro(titulo, autor, isbn);
    this.inventario.push(libro);
    return libro;
  }

  public buscarLibro(isbn: string): Libro | null {
    return this.inventario.find((l) => l.isbn === isbn) ?? null;
  }

  // ========== SOCIOS ==========
  public registrarSocio(id: number, nombre: string, apellido: string): Socio {
    const socio = new Socio(id, nombre, apellido);
    this.socios.push(socio);
    return socio;
  }

  public buscarSocio(id: number): Socio | null {
    return this.socios.find((s) => s.id === id) ?? null;
  }

  // ========== OPERACIONES ==========
  public retirarLibro(socioId: number, isbn: string, duracion: number = this.DURACION) {
    const socio = this.requireSocio(socioId);
    const libro = this.requireLibro(isbn);

    if (!this.libroDisponible(libro)) {
      throw new Error("El libro no está disponible");
    }

    socio.retirar(libro, duracion);
    console.log(`${socio.nombreCompleto} retiró "${libro.titulo}".`);
  }

  public devolverLibro(socioId: number, isbn: string) {
    const socio = this.requireSocio(socioId);
    const libro = this.requireLibro(isbn);

    socio.devolver(libro);
    console.log(`${socio.nombreCompleto} devolvió "${libro.titulo}".`);

    // Manejo de reservas
    const cola = this.cola(isbn);
    if (cola.length > 0) {
      const siguiente = cola.shift()!; 
      siguiente.notificar(`El libro "${libro.titulo}" ya está disponible para retirarlo.`);
    }
  }

  public reservarLibro(socioId: number, isbn: string) {
    const socio = this.requireSocio(socioId);
    const libro = this.requireLibro(isbn);
    const cola = this.cola(isbn);

    if (socio.tienePrestadoLibro(libro)) {
      throw new Error("Ya tenés este libro en préstamo.");
    }

    if (this.socioEnCola(isbn, socio)) {
      throw new Error("Ya tenés una reserva para este libro.");
    }

    cola.push(socio);
    console.log(`${socio.nombreCompleto} se anotó en la lista de espera para "${libro.titulo}".`);
  }

  // ========== HELPERS PRIVADOS ==========
  private requireSocio(id: number): Socio {
    const socio = this.buscarSocio(id);
    if (!socio) throw new Error("Socio no encontrado");
    return socio;
  }

  private requireLibro(isbn: string): Libro {
    const libro = this.buscarLibro(isbn);
    if (!libro) throw new Error("Libro no encontrado");
    return libro;
  }

  private cola(isbn: string): Socio[] {
    if (!this.reservas.has(isbn)) {
      this.reservas.set(isbn, []);
    }
    return this.reservas.get(isbn)!;
  }

  private libroDisponible(libro: Libro): boolean {
    return !this.socios.some((s) => s.tienePrestadoLibro(libro));
  }

  private socioEnCola(isbn: string, socio: Socio): boolean {
    return this.cola(isbn).some((s) => s.id === socio.id);
  }
}

export const biblioteca = new Biblioteca();
export type { Biblioteca };
