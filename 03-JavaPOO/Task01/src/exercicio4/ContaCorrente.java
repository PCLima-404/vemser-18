package exercicio4;

public class ContaCorrente extends ContaBancaria {
    private double limiteEspecial;

    public ContaCorrente(String titular, int numeroConta, double saldo, double limiteEspecial) {
        super(titular, numeroConta, saldo);
        this.limiteEspecial = limiteEspecial;
    }

    @Override
    public void sacar(double valor) {
        if (valor > 0 && valor <= getSaldo() + limiteEspecial) {
            debitar(valor);
        } else {
            System.out.println("Limite do cheque especial excedido.");
        }
    }
}