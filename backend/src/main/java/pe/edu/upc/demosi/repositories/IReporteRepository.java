package pe.edu.upc.demosi.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import pe.edu.upc.demosi.entities.Objeto;
import pe.edu.upc.demosi.entities.Reporte;

import java.util.List;

@Repository
public interface IReporteRepository extends JpaRepository<Reporte, Long> {
    @Query("SELECT r FROM Reporte r WHERE r.activo = true")// HU50: Ejecutar consulta JPQL findReportesActivos()
    List<Reporte> findReportesActivos();

    List<Reporte> findByUsuario_IdUsuario(Long idUsuario);

    List<Reporte> findByEstadoReporte_IdEstadoReporte(Long idEstadoReporte);

    // 1. Total por categoría (para TotalDTO)
    @Query(value = "SELECT c.nombre_categoria, COUNT(r.id_reporte) " +
            "FROM categoria c " +
            "INNER JOIN objeto o ON c.id_categoria = o.id_categoria " +
            "INNER JOIN reporte r ON o.id_objeto = r.id_objeto " +
            "WHERE r.activo = true " +
            "GROUP BY c.nombre_categoria", nativeQuery = true)
    List<Object[]> getTotalByCategory();

    // Filtra los reportes creados por el usuario autenticado (ajusta "idUsuario")
    @Query("SELECT DISTINCT r.objeto FROM Reporte r WHERE r.usuario.idUsuario = :idUsuario ORDER BY r.objeto.idObjeto DESC")
    List<Objeto> findObjetosByUsuarioId(@Param("idUsuario") Long idUsuario);

    // HUF24: evolución temporal de reportes por DÍA (SQL nativo)
    @Query(value = "SELECT TO_CHAR(r.fecha_evento_reporte, 'YYYY-MM-DD') AS periodo, " +
            "SUM(CASE WHEN UPPER(r.tipo_reporte) = 'PERDIDO' THEN 1 ELSE 0 END) AS perdidos, " +
            "SUM(CASE WHEN UPPER(r.tipo_reporte) = 'ENCONTRADO' THEN 1 ELSE 0 END) AS encontrados, " +
            "COUNT(r.id_reporte) AS total " +
            "FROM reporte r " +
            "WHERE r.activo = true " +
            "GROUP BY TO_CHAR(r.fecha_evento_reporte, 'YYYY-MM-DD') " +
            "ORDER BY periodo ASC", nativeQuery = true)
    List<Object[]> evolucionReportesPorDia();

    // HUF24: evolución temporal de reportes por MES (SQL nativo)
    @Query(value = "SELECT TO_CHAR(r.fecha_evento_reporte, 'YYYY-MM') AS periodo, " +
            "SUM(CASE WHEN UPPER(r.tipo_reporte) = 'PERDIDO' THEN 1 ELSE 0 END) AS perdidos, " +
            "SUM(CASE WHEN UPPER(r.tipo_reporte) = 'ENCONTRADO' THEN 1 ELSE 0 END) AS encontrados, " +
            "COUNT(r.id_reporte) AS total " +
            "FROM reporte r " +
            "WHERE r.activo = true " +
            "GROUP BY TO_CHAR(r.fecha_evento_reporte, 'YYYY-MM') " +
            "ORDER BY periodo ASC", nativeQuery = true)
    List<Object[]> evolucionReportesPorMes();
}
