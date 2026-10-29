package exercicio3;

public class Main {
    public static void main(String[] args) {
        Guerreiro guerreiro = new Guerreiro("Pedro César", 100, 3, 5);
        Mago mago = new Mago("Silver", 30, 3, 40);
        Arqueiro arqueiro = new Arqueiro("Legolas", 2, 3, 0.3);

        mago.atacar(guerreiro);
        arqueiro.atacar(guerreiro);
        guerreiro.atacar(mago);
        mago.atacar(arqueiro);

        Personagem[] personagens = {guerreiro, mago, arqueiro};

        System.out.println("Situação final");
        for (Personagem p : personagens) {
            System.out.println("Nome: " + p.getNome() + " | Vida: " + p.getVida() + " | Nível: " + p.getNivel());
        }
    }
}