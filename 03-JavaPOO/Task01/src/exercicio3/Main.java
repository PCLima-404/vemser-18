package exercicio3;

import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        Guerreiro guerreiro = new Guerreiro("Pedro César", 50, 3, 5);
        Mago mago = new Mago("Silver", 30, 3, 40);
        Arqueiro arqueiro = new Arqueiro("Legolas", 35, 3, 0.3);

        Personagem[] personagens = {guerreiro, mago, arqueiro};

        System.out.println("Escolha seu lutador:");
        for (int i = 0; i < personagens.length; i++) {
            System.out.println((i + 1) + " - " + personagens[i].getNome());
        }

        System.out.print("\nQuem será o primeiro lutador? (1-3): ");
        Personagem p1 = personagens[sc.nextInt() - 1];

        System.out.print("E quem vai enfrentá-lo? (1-3): ");
        Personagem p2 = personagens[sc.nextInt() - 1];

        System.out.println(p1.getNome() + " VS " + p2.getNome() + "!\n");

        while (p1.getVida() > 0 && p2.getVida() > 0) {
            p1.atacar(p2);
            if (p2.getVida() > 0) {
                p2.atacar(p1);
            }
        }

        System.out.println("\nSituação final");
        for (Personagem p : personagens) {
            System.out.println("Nome: " + p.getNome() + " | Vida: " + p.getVida() + " | Nível: " + p.getNivel());
        }

        if (p1.getVida() > 0) {
            System.out.println("\n" + p1.getNome() + " venceu a batalha!");
        } else {
            System.out.println("\n" + p2.getNome() + " venceu a batalha!");
        }

        sc.close();
    }
}