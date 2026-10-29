package exercicio3;

public class Mago extends Personagem {
    private int mana;

    public Mago(String nome, int vida, int nivel, int mana) {
        super(nome, vida, nivel);
        this.mana = mana;
    }

    @Override
    public void atacar(Personagem alvo) {
        if (mana >= 20) {
            mana = mana - 20;
            int dano = getNivel() * 5;
            System.out.println(getNome() + " usa ataque especial! Mana restante: " + mana);
            alvo.receberDano(dano);
        } else {
            System.out.println(getNome() + " está sem mana, faz um ataque comum.");
            super.atacar(alvo);
        }
    }
}