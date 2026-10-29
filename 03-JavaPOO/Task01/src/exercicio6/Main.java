package exercicio6;

import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<Ingresso> ingressos = new ArrayList<>();
        String continuar;

        do {
            System.out.print("Tipo (1 - Normal, 2 - VIP, 3 - Meia): ");
            int tipo = sc.nextInt();
            sc.nextLine();
            System.out.print("Nome do evento: ");
            String evento = sc.nextLine();
            System.out.print("Preço base: ");
            double preco = sc.nextDouble();

            if (tipo == 2) {
                System.out.print("Valor do camarote: ");
                double camarote = sc.nextDouble();
                sc.nextLine();
                System.out.print("Tem open bar? (s/n): ");
                boolean openBar = sc.nextLine().equalsIgnoreCase("s");
                ingressos.add(new IngressoVIP(evento, preco, camarote, openBar));
            } else if (tipo == 3) {
                sc.nextLine();
                System.out.print("Documento comprobatório: ");
                String documento = sc.nextLine();
                System.out.print("Percentual de desconto (ex: 0,5 para 50%): ");
                double desconto = sc.nextDouble();
                sc.nextLine();
                ingressos.add(new IngressoMeia(evento, preco, documento, desconto));
            } else {
                sc.nextLine();
                ingressos.add(new Ingresso(evento, preco));
            }

            System.out.print("Deseja cadastrar outro ingresso? (s/n): ");
            continuar = sc.nextLine();
        } while (continuar.equalsIgnoreCase("s"));

        System.out.println("Ingressos ");
        for (Ingresso ingresso : ingressos) {
            System.out.println(ingresso.getClass().getSimpleName() + " | " + ingresso.getNomeEvento() + " | Preço base: R$" + ingresso.getPrecoBase()
                    + " | Preço final: R$" + ingresso.calcularPrecoFinal());
        }

        sc.close();
    }
}