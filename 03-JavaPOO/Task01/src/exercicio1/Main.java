
package exercicio1;

public class Main {

    public static void main(String[] args) {

        ProdutoFisico fisico = new ProdutoFisico("Mouse gamer", 100.00, 2.0, 10.00);
        ProdutoDigital digital = new ProdutoDigital("Curso Programação", 50.00, 100.0, 0.01);
        ProdutoPromocional promocional = new ProdutoPromocional("Cadeira ergonomica", 600.00, 15.0);
        Produto[] produtos = {fisico, digital, promocional};

        for (Produto produto : produtos) {
            System.out.println("Produto: " + produto.getNome());
            System.out.printf("Preço base: R$ %.2f%n", produto.getPrecoBase());
            System.out.printf("Preço final: R$ %.2f%n", produto.calcularPrecoFinal());
            System.out.println("--------------------------");
        }
    }
}
