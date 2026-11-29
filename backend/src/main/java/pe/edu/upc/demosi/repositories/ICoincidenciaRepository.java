package pe.edu.upc.demosi.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import pe.edu.upc.demosi.dtos.SumaSimilitudEstadoDTO;
import pe.edu.upc.demosi.entities.Coincidencia;

import java.util.List;

@Repository
public interface ICoincidenciaRepository extends JpaRepository<Coincidencia, Long> {
    @Query("SELECT new pe.edu.upc.demosi.dtos.SumaSimilitudEstadoDTO(" +
            "ec.nombreEC, COALESCE(SUM(c.porcentajeSimilitudC), 0.0)) " +
            "FROM Coincidencia c " +
            "JOIN c.estadoCoincidencia ec " +
            "GROUP BY ec.idEstadoCoincidencia, ec.nombreEC " +
            "ORDER BY ec.nombreEC ASC")
    List<SumaSimilitudEstadoDTO> obtenerSumaSimilitudPorEstado();
    // HUF25: distribución de coincidencias por rango de similitud (SQL nativo)
    @Query(value = "SELECT CASE " +
            "WHEN c.porcentaje_similitud_coincidencia >= 80 THEN '80-100 %' " +
            "WHEN c.porcentaje_similitud_coincidencia >= 60 THEN '60-79 %' " +
            "WHEN c.porcentaje_similitud_coincidencia >= 40 THEN '40-59 %' " +
            "WHEN c.porcentaje_similitud_coincidencia >= 20 THEN '20-39 %' " +
            "ELSE '0-19 %' END AS rango, " +
            "COUNT(c.id_coincidencia) AS cantidad " +
            "FROM coincidencia c " +
            "GROUP BY rango", nativeQuery = true)
    List<Object[]> distribucionSimilitud();
}
