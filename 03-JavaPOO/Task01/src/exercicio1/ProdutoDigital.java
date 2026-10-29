package exercicio1;

public class ProdutoDigital extends Produto {

    private double tamanhoArquivoMB;
    private double taxaDownloadPorMB;

    public ProdutoDigital(String nome, double precoBase, double tamanhoArquivoMB, double taxaDownloadPorMB) {
        super(nome, precoBase);
        this.tamanhoArquivoMB = tamanhoArquivoMB;
        this.taxaDownloadPorMB = taxaDownloadPorMB;
    }

    public double getTamanhoArquivoMB() {
        return tamanhoArquivoMB;
    }

    public double getTaxaDownloadPorMB() {
        return taxaDownloadPorMB;
    }

    @Override
    public double calcularPrecoFinal() {
        return getPrecoBase() + (tamanhoArquivoMB * taxaDownloadPorMB);
    }
}

