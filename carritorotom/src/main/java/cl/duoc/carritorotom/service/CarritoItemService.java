package cl.duoc.carritorotom.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import cl.duoc.carritorotom.entity.CarritoItem;
import cl.duoc.carritorotom.repository.CarritoItemRepository;

@Service
public class CarritoItemService {

    // Dependencia para acceder a la tabla CARRITO_ITEMS.
    private final CarritoItemRepository repository;

    // Inyección de dependencias mediante constructor.
    public CarritoItemService(CarritoItemRepository repository) {
        this.repository = repository;
    }

    // 1. AGREGAR PRODUCTO AL CARRITO
    // Si el producto ya existe, aumenta su cantidad.
    // Si no existe, crea un registro nuevo.
    @Transactional
    public CarritoItem agregar(
            Long usuarioId,
            Long productoId,
            Integer cantidad) {

        // Validación de parámetros.
        if (usuarioId == null || productoId == null ||
                usuarioId <= 0 || productoId <= 0 ||
                cantidad == null || cantidad <= 0) {

            throw new IllegalArgumentException(
                    "Los datos del carrito no son válidos"
            );
        }

        CarritoItem item = repository
                .findByUsuarioIdAndProductoId(usuarioId, productoId)
                .orElse(null);

        if (item != null) {

            // El producto ya está agregado.
            // Se incrementa la cantidad existente.
            item.setCantidad(
                    Math.addExact(item.getCantidad(), cantidad)
            );

        } else {

            // El producto no existe en el carrito.
            // Se crea una nueva entidad.
            item = new CarritoItem();

            item.setUsuarioId(usuarioId);
            item.setProductoId(productoId);
            item.setCantidad(cantidad);
        }

        // Guarda o actualiza el registro en Oracle.
        return repository.save(item);
    }

    // 2. CONSULTAR CARRITO
    // Obtiene todos los productos asociados a un usuario.
    public List<CarritoItem> obtenerPorUsuario(Long usuarioId) {

        if (usuarioId == null || usuarioId <= 0) {
            throw new IllegalArgumentException(
                    "El ID del usuario no es válido"
            );
        }

        return repository.findByUsuarioId(usuarioId);
    }

    // 3. ELIMINAR PRODUCTO
    // Elimina un registro únicamente si pertenece
    // al usuario indicado.
    @Transactional
    public boolean eliminar(
            Long usuarioId,
            Long productoId) {

        if (usuarioId == null || productoId == null ||
                usuarioId <= 0 || productoId <= 0) {

            throw new IllegalArgumentException(
                    "Los identificadores no son válidos"
            );
        }

        CarritoItem item = repository
                .findByUsuarioIdAndProductoId(usuarioId, productoId)
                .orElse(null);

        if (item == null) {
            return false;
        }

        repository.delete(item);

        return true;
    }
}