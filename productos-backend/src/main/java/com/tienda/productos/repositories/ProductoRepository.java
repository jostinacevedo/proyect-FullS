package com.tienda.productos.repositories;

import com.tienda.productos.models.Producto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface ProductoRepository extends JpaRepository<Producto, Long> {
    // Buscador personalizado para comprobar si un código de barras o SKU ya existe
    Optional<Producto> findByCodigo(String codigo);
}