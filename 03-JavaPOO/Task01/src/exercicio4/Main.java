package exercicio4;

public class Main {
    public static void main(String[] args) {
        ContaCorrente corrente = new ContaCorrente("Pedro", 1001, 200, 300);
        ContaPoupanca poupanca = new ContaPoupanca("César", 2001, 500);

        corrente.sacar(250);
        corrente.sacar(400);
        poupanca.sacar(600);
        poupanca.renderRendimento(10);

        ContaBancaria[] contas = {corrente, poupanca};
        for (ContaBancaria c : contas) {
            System.out.println(c.getTitular() + " | Conta " + c.getNumeroConta() + " | Saldo: R$" + c.getSaldo());
        }
    }
}