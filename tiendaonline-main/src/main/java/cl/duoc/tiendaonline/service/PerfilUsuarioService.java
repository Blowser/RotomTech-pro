package cl.duoc.tiendaonline.service;

import org.springframework.stereotype.Service;

import cl.duoc.tiendaonline.dto.PerfilUsuarioRequestDTO;
import cl.duoc.tiendaonline.dto.PerfilUsuarioResponseDTO;
import cl.duoc.tiendaonline.entity.Usuario;
import cl.duoc.tiendaonline.repository.UsuarioRepository;


//CONSTRUCTOR E INYECCION DE DEPENDENCIAS. 
// SE INYECTA EL REPOSITORIO DE USUARIO PARA PODER ACCEDER A LOS DATOS DE LA BASE DE DATOS.
// SE CREA UN METODO PRIVADO PARA CONVERTIR UN OBJETO USUARIO EN UN OBJETO PERFILUSUARIORESPONSEDTO.
@Service
public class PerfilUsuarioService {

    private final UsuarioRepository repository;

    public PerfilUsuarioService(
            UsuarioRepository repository) {

        this.repository = repository;
    }

        // Convierte Usuario -> PerfilUsuarioResponseDTO
        private PerfilUsuarioResponseDTO toDTO(
            Usuario usuario) {

        PerfilUsuarioResponseDTO dto =
                new PerfilUsuarioResponseDTO();

        dto.setId(usuario.getId());

        dto.setNombre(usuario.getNombre());

        dto.setCorreo(usuario.getCorreo());

        return dto;
    }
        //OBTENER PERFIL POR ID
        public PerfilUsuarioResponseDTO obtenerPorId(
            Long id) {

        Usuario usuario =
                repository.findById(id)
                .orElse(null);

        if (usuario == null) {
            return null;
        }

        return toDTO(usuario);
    }
    //ACTUALIZAR PERFIL
    public PerfilUsuarioResponseDTO actualizar(
            Long id,
            PerfilUsuarioRequestDTO request) {

        Usuario usuario =
                repository.findById(id)
                .orElse(null);

        if (usuario == null) {
            return null;
        }

        usuario.setNombre(
                request.getNombre());

        usuario.setCorreo(
                request.getCorreo());

        usuario.setPassword(
                request.getPassword());

        Usuario actualizado =
                repository.save(usuario);

        return toDTO(actualizado);
    }


}