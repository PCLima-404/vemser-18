package exercicio2;

public class Carro extends Veiculo {

    private int quantidadePortas;
    private boolean temArCondicionado;

    public Carro(String marca, String modelo, int anoFabricacao, double precoBase, int quantidadePortas, boolean temArCondicionado) {
        super(marca, modelo, anoFabricacao, precoBase);
        this.quantidadePortas = quantidadePortas;
        this.temArCondicionado = temArCondicionado;}

    public int getQuantidadePortas() {
        return quantidadePortas;
    }

    public boolean temArCondicionado() {
        return temArCondicionado;
    }

    @Override
    public double calcularImposto() {
        double percentual = 0.05;
        if (temArCondicionado) {
            percentual += 0.05;
        }
        return getPrecoBase() * percentual;
    }
    @Override
    public void exibirDados() {
        super.exibirDados();
        System.out.println("Tipo: Carro");
        System.out.println("Quantidade de portas: " + quantidadePortas);
        System.out.println("Ar-condicionado: " + temArCondicionado);
    }
}