package exercicio5;

public class Casa extends Imovel {
    private double tamanhoQuintal;
    private boolean possuiPiscina;

    public Casa(String endereco, double areaTotal, double valorBaseAluguel, double tamanhoQuintal, boolean possuiPiscina) {
        super(endereco, areaTotal, valorBaseAluguel);
        this.tamanhoQuintal = tamanhoQuintal;
        this.possuiPiscina = possuiPiscina;
    }

    @Override
    public double calcularValorTotalLocacao() {
        if (possuiPiscina) {
            return getValorBaseAluguel() * 1.50;
        }
        return getValorBaseAluguel();
    }

    public double getTamanhoQuintal() {
        return tamanhoQuintal;
    }

    public boolean isPossuiPiscina() {
        return possuiPiscina;
    }
}