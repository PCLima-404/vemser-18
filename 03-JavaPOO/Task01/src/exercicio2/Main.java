package exercicio2;

import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        Veiculo[] frota = new Veiculo[2];

        for (int i = 0; i < frota.length; i++) {
            System.out.println("Veículo " + (i + 1));
            System.out.print("Marca: ");
            String marca = scanner.nextLine();

            System.out.print("Modelo: ");
            String modelo = scanner.nextLine();

            System.out.print("Ano de fabricação: ");
            int ano = scanner.nextInt();

            System.out.print("Preço base: R$ ");
            double preco = scanner.nextDouble();
            scanner.nextLine();

            System.out.print("Tipo (1 - Carro / 2 - Caminhão): ");
            int tipo = scanner.nextInt();
            scanner.nextLine();

            if (tipo == 1) {
                System.out.print("Quantidade de portas: ");
                int portas = scanner.nextInt();
                scanner.nextLine();

                System.out.print("Tem ar-condicionado? (s/n): ");
                boolean ar = scanner.nextLine().equalsIgnoreCase("s");

                frota[i] = new Carro(marca, modelo, ano, preco, portas, ar);
            } else if (tipo == 2) {
                System.out.print("Capacidade de carga (toneladas): ");
                double carga = scanner.nextDouble();
                System.out.print("Quantidade de eixos: ");
                int eixos = scanner.nextInt();
                scanner.nextLine();

                frota[i] = new Caminhao(marca, modelo, ano, preco, carga, eixos);

            } else {
                System.out.println("Tipo inválido. Cadastre novamente.");
                i--;
            }
        }

        System.out.println("\nRELATÓRIO DA FROTA");
        System.out.println("------------------------------");
        for (Veiculo veiculo : frota) {
            veiculo.exibirDados();
            System.out.printf("Imposto: R$ %.2f%n", veiculo.calcularImposto());
            System.out.println("--------------------------");
        }

        scanner.close();
    }
}