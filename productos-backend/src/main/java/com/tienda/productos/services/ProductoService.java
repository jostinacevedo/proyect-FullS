package com.tienda.productos.services;

import com.tienda.productos.dto.ProductoDTO;
import com.tienda.productos.models.Producto;
import com.tienda.productos.repositories.ProductoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ProductoService {

    @Autowired
    private ProductoRepository productoRepository;

    // Métodos de conversión (Mappers manuales para evitar librerías extra complejas)
    private ProductoDTO entityToDto(Producto p) {
        return new ProductoDTO(p.getId(), p.getCodigo(), p.getNombre(), p.getDescripcion(), p.getPrecio(), p.getCantidad(), p.getEstado());
    }

    private Producto dtoToEntity(ProductoDTO dto) {
        return new Producto(dto.getId(), dto.getCodigo(), dto.getNombre(), dto.getDescripcion(), dto.getPrecio(), dto.getCantidad(), dto.getEstado());
    }

    public List<ProductoDTO> listarTodos() {
        return productoRepository.findAll()
                .stream()
                .map(this::entityToDto)
                .collect(Collectors.toList());
    }

    public ProductoDTO obtenerPorId(Long id) {
        Producto producto = productoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("El producto con ID " + id + " no existe."));
        return entityToDto(producto);
    }

    public ProductoDTO guardar(ProductoDTO dto) {
        // --- VALIDACIONES EXIGIDAS POR LA GUÍA ---
        if (dto.getNombre() == null || dto.getNombre().trim().isEmpty()) {
            throw new IllegalArgumentException("El nombre del producto no puede estar vacío.");
        }
        if (dto.getPrecio() == null || dto.getPrecio() < 0) {
            throw new IllegalArgumentException("El precio no puede ser un valor negativo.");
        }
        if (dto.getCantidad() == null || dto.getCantidad() < 0) {
            throw new IllegalArgumentException("La cantidad en stock no puede ser negativa.");
        }
        if (productoRepository.findByCodigo(dto.getCodigo()).isPresent()) {
            throw new IllegalArgumentException("El código de producto '" + dto.getCodigo() + "' ya está registrado.");
        }

        Producto nuevoProducto = dtoToEntity(dto);
        return entityToDto(productoRepository.save(nuevoProducto));
    }

    public ProductoDTO actualizar(Long id, ProductoDTO dto) {
        Producto productoExistente = productoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Producto no encontrado para actualizar."));

        // Validar código duplicado sólo si el usuario intentó cambiarlo
        if (!productoExistente.getCodigo().equals(dto.getCodigo()) &&
                productoRepository.findByCodigo(dto.getCodigo()).isPresent()) {
            throw new IllegalArgumentException("No se puede actualizar: El código ya pertenece a otro producto.");
        }

        // Modificación controlada
        productoExistente.setCodigo(dto.getCodigo());
        productoExistente.setNombre(dto.getNombre());
        productoExistente.setDescripcion(dto.getDescripcion());
        productoExistente.setPrecio(dto.getPrecio());
        productoExistente.setCantidad(dto.getCantidad());
        productoExistente.setEstado(dto.getEstado());

        return entityToDto(productoRepository.save(productoExistente));
    }

    public void eliminar(Long id) {
        if (!productoRepository.existsById(id)) {
            throw new RuntimeException("No se puede eliminar: El ID no existe.");
        }
        productoRepository.deleteById(id);
    }
}