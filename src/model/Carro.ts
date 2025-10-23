import { DatabaseModel } from "./DatabaseModel.js";
const database=new DatabaseModel().pool;
class carro {
    private idCarro:number = 0
    private cor: string;
    private modelo: string;
    private ano: number;
    private marca: string
    constructor(
        _cor: string,
        _modelo: string,
        _ano: number,
        _marca:string,
    ) {
        this.cor = _cor;
        this.modelo = _modelo;
        this.ano = _ano;
        this.marca=_marca

    }
    public getIdCarro(): number {
        return this.idCarro;
    }
  
    
    public getModeelo(): string {
        return this.modelo;
    }
     public setModelo(_modelo: string): void {
        this.modelo = _modelo;
    } 
    public getAno(): string {
        return this.ano.toString();
    }
        public setAno(_ano: number): void {
            this.ano = _ano;
        }
    public getCor(): string {
        return this.cor;    
    }
    public setIdCarro(idCarro: number): void {
        this.idCarro = idCarro;
    }
    public setCor(_cor: string): void {
        this.cor = _cor;
    }
    public acelerar(velocidade:number): void {
        console.log(`o carro ${this.modelo} está acelerando.`)
    }   
    static async listarCarro(): Promise<Array<carro> | null> {
        try {
            // Cria uma lista vazia que irá armazenar os objetos do tipo Cliente
            let listaDeCarro: Array<carro> = [];

            // Define a consulta SQL que irá buscar todos os registros da tabela 'clientes'
            const querySelectCarro = `SELECT * FROM carro;`;

            // Executa a consulta no banco de dados e aguarda a resposta
            const respostaBD = await database.query(querySelectCarro);

            // Percorre cada linha retornada pela consulta
            respostaBD.rows.forEach((carroBD) => {
                // Cria um novo objeto Cliente usando os dados da linha atual (nome, cpf, telefone)
                const novoCarro: carro= new carroBD(
                    carroBD.cor,
                    carroBD.modelo,
                    carroBD.ano,
                    carroBD.marca
                );

                // Define o ID do cliente usando o valor retornado do banco
                novoCarro.setIdCarro(carroBD.id_carro);

                // Adiciona o novo cliente à lista de clientes
                listaDeCarro.push(novoCarro);
            });

            // Retorna a lista completa de clientes
            return listaDeCarro;
        } catch (error) {
            // Em caso de erro na execução da consulta, exibe uma mensagem no console
            console.error(`Erro na consulta ao banco de dados. ${error}`);

            // Retorna null para indicar que houve uma falha na operação
            return null;
        }
    
}

}
export default carro