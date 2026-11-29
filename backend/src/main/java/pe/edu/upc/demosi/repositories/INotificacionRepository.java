package pe.edu.upc.demosi.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import pe.edu.upc.demosi.entities.Notificacion;

import java.util.List;

@Repository
public interface INotificacionRepository extends JpaRepository<Notificacion, Long> {
    List<Notificacion> findByUsuario_IdUsuario(Long idUsuario);
    // Lista todas las notificaciones del usuario autenticado (para /mis-avisos)
    List<Notificacion> findByUsuarioIdUsuarioOrderByFechaCreacionNDesc(Long idUsuario);
    long countByUsuarioIdUsuarioAndLeidaNotificacionFalse(Long idUsuario);
}
