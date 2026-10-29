package exercicio3;

public class Arqueiro extends Personagem {
    private double chanceCritico;
    public Arqueiro(String nome, int vida, int nivel, double chanceCritico) {
        super(nome, vida, nivel);
        this.chanceCritico = chanceCritico;
    }

    @Override
    public void atacar(Personagem alvo) {
        int dano = getNivel() * 2;
        if (Math.random() < chanceCritico) {
            dano = dano * 2;
            System.out.println(getNome() + " acertou um golpe crítico");
        } else {
            System.out.println(getNome() + " atira uma flecha.");
        }
        alvo.receberDano(dano);
    }
}
