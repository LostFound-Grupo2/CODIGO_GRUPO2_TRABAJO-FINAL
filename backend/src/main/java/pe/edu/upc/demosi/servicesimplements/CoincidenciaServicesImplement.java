package pe.edu.upc.demosi.servicesimplements;
import java.util.ArrayList;
import pe.edu.upc.demosi.dtos.DistribucionSimilitudDTO;
import org.springframework.stereotype.Service;
import pe.edu.upc.demosi.dtos.SumaSimilitudEstadoDTO;
import pe.edu.upc.demosi.entities.Categoria;
import pe.edu.upc.demosi.entities.Coincidencia;
import pe.edu.upc.demosi.exceptions.ResourceNotFoundException;
import pe.edu.upc.demosi.repositories.ICoincidenciaRepository;
import pe.edu.upc.demosi.servicesinterfaces.ICoincidenciaService;

import java.util.List;
import java.util.Optional;

@Service
public class CoincidenciaServicesImplement implements ICoincidenciaService {

    private final ICoincidenciaRepository cR;

    public CoincidenciaServicesImplement(ICoincidenciaRepository cR) {
        this.cR = cR;
    }

    @Override
    public List<Coincidencia> list() {
        return cR.findAll();
    }

    @Override
    public void insert(Coincidencia coincidencia) {
        cR.save(coincidencia);
    }

    @Override
    public Optional<Coincidencia> listId(Long id) {
        return cR.findById(id);
    }

    @Override
    public void delete(long id) {
        Coincidencia coincidencia = listId(id).orElse(null);
        if (coincidencia == null) {
            throw new ResourceNotFoundException("No se encontró la coincidencia con el ID: " + id);
        }
        cR.delete(coincidencia);
    }

    @Override
    public void update(Coincidencia coincidencia) {
        cR.save(coincidencia);
    }

    @Override
    public List<SumaSimilitudEstadoDTO> obtenerSumaSimilitudPorEstado() {
        return cR.obtenerSumaSimilitudPorEstado();
    }

    // HUF25: distribución de similitud (siempre devuelve los 5 rangos, aunque tengan 0)
    @Override
    public List<DistribucionSimilitudDTO> distribucionSimilitud() {
        String[] rangos = {"0-19 %", "20-39 %", "40-59 %", "60-79 %", "80-100 %"};
        List<Object[]> lista = cR.distribucionSimilitud();
        List<DistribucionSimilitudDTO> listaDTO = new ArrayList<>();

        for (String rango : rangos) {
            DistribucionSimilitudDTO dto = new DistribucionSimilitudDTO();
            dto.setRango(rango);
            dto.setCantidad(0);
            for (Object[] columna : lista) {
                if (rango.equals(columna[0].toString())) {
                    dto.setCantidad(Integer.parseInt(columna[1].toString()));
                }
            }
            listaDTO.add(dto);
        }
        return listaDTO;
    }
}
