export interface ProductoDTO {
  id?: number; // Opcional, ya que la base de datos lo genera al registrar
  codigo: string;
  nombre: string;
  descripcion: string;
  precio: number;
  cantidad: number;
  estado: boolean;
}