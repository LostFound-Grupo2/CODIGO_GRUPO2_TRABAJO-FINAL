package pe.edu.upc.demosi.dtos;

// HUF24: cantidad de reportes PERDIDO y ENCONTRADO por periodo (día o mes)
public class EvolucionReporteDTO {
    private String periodo;
    private int perdidos;
    private int encontrados;
    private int total;

    public String getPeriodo() {
        return periodo;
    }

    public void setPeriodo(String periodo) {
        this.periodo = periodo;
    }

    public int getPerdidos() {
        return perdidos;
    }

    public void setPerdidos(int perdidos) {
        this.perdidos = perdidos;
    }

    public int getEncontrados() {
        return encontrados;
    }

    public void setEncontrados(int encontrados) {
        this.encontrados = encontrados;
    }

    public int getTotal() {
        return total;
    }

    public void setTotal(int total) {
        this.total = total;
    }
}
