package exercicio5;

import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        Imovel[] portfolio = new Imovel[2];

        for (int i = 0; i < portfolio.length; i++) {
            System.out.println("Imóvel " + (i + 1));
            System.out.print("Tipo (1 - Apartamento, 2 - Casa): ");
            int tipo = sc.nextInt()
                    ;
            sc.nextLine();
            System.out.print("Endereço: ");
            String endereco = sc.nextLine();
            System.out.print("Área total: ");
            double area = sc.nextDouble();
            System.out.print("Valor base do aluguel: ");
            double aluguel = sc.nextDouble();

            if (tipo == 1) {
                System.out.print("Número do andar: ");
                int andar = sc.nextInt();
                System.out.print("Valor do condomínio: ");
                double condominio = sc.nextDouble();
                portfolio[i] = new Apartamento(endereco, area, aluguel, andar, condominio);
            } else {
                System.out.print("Tamanho do quintal (m²): ");
                double quintal = sc.nextDouble();
                sc.nextLine();
                System.out.print("Possui piscina? (s/n): ");
                boolean piscina = sc.nextLine().equalsIgnoreCase("s");
                portfolio[i] = new Casa(endereco, area, aluguel, quintal, piscina);
            }
        }

        System.out.println("\nPORTFÓLIO");
        for (int i = 0; i < portfolio.length; i++) {
            Imovel imovel = portfolio[i];
            System.out.println("Tipo: " + imovel.getClass().getSimpleName());
            System.out.println("Endereço: " + imovel.getEndereco());
            System.out.printf("Área: %.2f m²%n", imovel.getAreaTotal());
            System.out.printf("Aluguel base: R$ %.2f%n", imovel.getValorBaseAluguel());
            System.out.printf("Total da locação: R$ %.2f%n", imovel.calcularValorTotalLocacao());
            System.out.println("--------------------------");
        }
        sc.close();
    }
}