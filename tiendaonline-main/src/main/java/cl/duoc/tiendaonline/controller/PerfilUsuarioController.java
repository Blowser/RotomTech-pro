package cl.duoc.tiendaonline.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import cl.duoc.tiendaonline.dto.PerfilUsuarioRequestDTO;
import cl.duoc.tiendaonline.dto.PerfilUsuarioResponseDTO;
import cl.duoc.tiendaonline.service.PerfilUsuarioService;

import jakarta.validation.Valid;

//SE USA @CROSSORIGIN PARA PERMITIR QUE EL FRONTEND PUEDA CONSUMIR LOS ENDPOINTS DEL BACKEND, 
// EN ESTE CASO DESDE EL PUERTO 4200 (ANGULAR)
//REST CONTROLLER PARA MANEJAR LAS PETICIONES HTTP RELACIONADAS CON EL PERFIL DE USUARIO
//REQUEST MAPPING PARA DEFINIR LA RUTA BASE DEL CONTROLADOR, EN ESTE CASO "/PERFIL"
@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/perfil")
public class PerfilUsuarioController {
    //SE INYECTA EL SERVICIO DE PERFIL DE USUARIO PARA PODER UTILIZAR SUS MÉTODOS
    //SE DEFINE UN CONSTRUCTOR PARA INYECTAR EL SERVICIO DE PERFIL DE USUARIO

    private final PerfilUsuarioService service;

    public PerfilUsuarioController(
            PerfilUsuarioService service) {

        this.service = service;
    }

    //SE DEFINE UN MÉTODO GET PARA OBTENER EL PERFIL DE USUARIO POR ID
    @GetMapping("/{id}")
    public ResponseEntity<PerfilUsuarioResponseDTO> obtenerPerfil(
            @PathVariable Long id) {

        PerfilUsuarioResponseDTO perfil =
                service.obtenerPorId(id);

        if (perfil != null) {
            return ResponseEntity.ok(perfil);
        }

        return ResponseEntity.notFound().build();
    }

    //SE DEFINE UN MÉTODO PUT PARA ACTUALIZAR EL PERFIL DE USUARIO POR ID
    @PutMapping("/{id}")
    public ResponseEntity<PerfilUsuarioResponseDTO> actualizarPerfil(
            @PathVariable Long id,

            @Valid
            @RequestBody
            PerfilUsuarioRequestDTO request) {

        PerfilUsuarioResponseDTO perfilActualizado =
                service.actualizar(id, request);

        if (perfilActualizado != null) {
            return ResponseEntity.ok(
                    perfilActualizado);
        }

        return ResponseEntity.notFound().build();
    }
}