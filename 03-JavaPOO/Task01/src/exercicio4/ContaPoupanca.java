package exercicio4;

public class ContaPoupanca extends ContaBancaria {

    public ContaPoupanca(String titular, int numeroConta, double saldo) {
        super(titular, numeroConta, saldo);
    }

    @Override
    public void sacar(double valor) {
        if (valor > getSaldo()) {
            System.out.println("Saldo insuficiente na poupança.");
        } else {
            super.sacar(valor);
        }
    }

    public void renderRendimento(double taxa) {
        depositar(getSaldo() * taxa / 100);
    }
}