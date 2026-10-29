package exercicio6;

public class IngressoVIP extends Ingresso {
    private double valorCamarote;
    private boolean temOpenBar;

    public IngressoVIP(String nomeEvento, double precoBase, double valorCamarote, boolean temOpenBar) {
        super(nomeEvento, precoBase);
        this.valorCamarote = valorCamarote;
        this.temOpenBar = temOpenBar;
    }

    @Override
    public double calcularPrecoFinal() {
        double total = getPrecoBase() + valorCamarote;
        if (temOpenBar) {
            total = total + 80.0;
        }
        return total;
    }

    public double getValorCamarote() {
        return valorCamarote;
    }

    public boolean isTemOpenBar() {
        return temOpenBar;
    }
}