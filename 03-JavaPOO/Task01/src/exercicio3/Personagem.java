package exercicio3;
public class Personagem {
    private String nome;
    private int vida;
    private int nivel;

    public Personagem(String nome, int vida, int nivel) {
        this.nome = nome;
        this.vida = vida;
        this.nivel = nivel;
    }

    public void receberDano(int dano) {
        if (dano < 0) {
            System.out.println("Dano inválido: " + dano + ". O valor não pode ser negativo.");
            return;
        }
        vida = vida - dano;
        if (vida <= 0) {
            vida = 0;
            System.out.println(nome + " derrotado");
        } else {
            System.out.println(nome + " recebeu " + dano + " de dano. Vida: " + vida);
        }}

    public void atacar(Personagem alvo) {
        int dano = nivel;
        System.out.println(nome + " ataca " + alvo.getNome() + "!");
        alvo.receberDano(dano);
    }

    public String getNome() {
        return nome;
    }

    public int getVida() {
        return vida;
    }

    public int getNivel() {
        return nivel;
    }
}