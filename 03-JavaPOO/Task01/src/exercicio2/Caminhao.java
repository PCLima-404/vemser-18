package exercicio2;

public class Caminhao extends Veiculo {

    private double capacidadeCargaToneladas;
    private int quantidadeEixos;

    public Caminhao(String marca, String modelo, int anoFabricacao, double precoBase, double capacidadeCargaToneladas, int quantidadeEixos) {
        super(marca, modelo, anoFabricacao, precoBase);
        this.capacidadeCargaToneladas = capacidadeCargaToneladas;
        this.quantidadeEixos = quantidadeEixos;}

    public double getCapacidadeCargaToneladas() {
        return capacidadeCargaToneladas;
    }

    public int getQuantidadeEixos() {
        return quantidadeEixos;
    }

    @Override
    public double calcularImposto() {
        double impostoBase = getPrecoBase() * 0.01;
        double impostoEixos = quantidadeEixos * 100.0;
        double impostoCarga = capacidadeCargaToneladas * 50.0;
        return impostoBase + impostoEixos + impostoCarga;
    }
    @Override
    public void exibirDados() {
        super.exibirDados();
        System.out.println("Tipo: Caminhão");
        System.out.println("Capacidade de carga: " + capacidadeCargaToneladas);
        System.out.println("Quantidade de eixos: " + quantidadeEixos);
    }
}