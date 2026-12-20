package cl.duoc.carritorotom.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import cl.duoc.carritorotom.entity.CarritoItem;

// Repository encargado de acceder a CARRITO_ITEMS en Oracle.
@Repository
public interface CarritoItemRepository
        extends JpaRepository<CarritoItem, Long> {

    // Obtiene todos los productos del carrito de un usuario.
    List<CarritoItem> findByUsuarioId(Long usuarioId);

    // Busca un producto específico dentro del carrito de un usuario.
    Optional<CarritoItem> findByUsuarioIdAndProductoId(
            Long usuarioId,
            Long productoId
    );

}