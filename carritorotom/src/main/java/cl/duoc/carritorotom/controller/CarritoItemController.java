package cl.duoc.carritorotom.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import cl.duoc.carritorotom.entity.CarritoItem;
import cl.duoc.carritorotom.service.CarritoItemService;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/carrito")
public class CarritoItemController {

    // Servicio que contiene la lógica del carrito.
    private final CarritoItemService service;

    // Inyección mediante constructor.
    public CarritoItemController(CarritoItemService service) {
        this.service = service;
    }

    // AGREGAR PRODUCTO (POST)
    // Guarda un producto o aumenta su cantidad.
    @PostMapping
    public ResponseEntity<CarritoItem> agregar(
            @RequestBody CarritoItem request) {

        CarritoItem guardado = service.agregar(
                request.getUsuarioId(),
                request.getProductoId(),
                request.getCantidad()
        );

        return ResponseEntity.ok(guardado);
    }

    // CONSULTAR CARRITO (GET)
    // Obtiene todos los productos asociados a un usuario.
    @GetMapping("/{usuarioId}")
    public ResponseEntity<List<CarritoItem>> obtenerPorUsuario(
            @PathVariable Long usuarioId) {

        return ResponseEntity.ok(
                service.obtenerPorUsuario(usuarioId)
        );
    }

    // ELIMINAR PRODUCTO (DELETE)
    // Elimina un producto del carrito del usuario.
    @DeleteMapping("/{usuarioId}/{productoId}")
    public ResponseEntity<Void> eliminar(
            @PathVariable Long usuarioId,
            @PathVariable Long productoId) {

        boolean eliminado = service.eliminar(
                usuarioId,
                productoId
        );

        if (eliminado) {
            return ResponseEntity.noContent().build();
        }

        return ResponseEntity.notFound().build();
    }
}