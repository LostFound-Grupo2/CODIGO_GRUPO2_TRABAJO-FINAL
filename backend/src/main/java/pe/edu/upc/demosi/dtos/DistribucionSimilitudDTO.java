package pe.edu.upc.demosi.dtos;

// HUF25: cuántas coincidencias caen en cada rango de similitud
public class DistribucionSimilitudDTO {
    private String rango;
    private int cantidad;

    public String getRango() {
        return rango;
    }

    public void setRango(String rango) {
        this.rango = rango;
    }

    public int getCantidad() {
        return cantidad;
    }

    public void setCantidad(int cantidad) {
        this.cantidad = cantidad;
    }
}
