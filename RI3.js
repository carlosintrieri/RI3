// RI3 - Construindo Objetos com Atributos Privados

// Classe Telefone
class Telefone {
    constructor(ddd, numero) {
        this.ddd = ddd;
        this.numero = numero;
    }

    getDDD() {
        return this.ddd;
    }

    setDDD(novoDDD) {
        this.ddd = novoDDD;
    }

    getNumero() {
        return this.numero;
    }

    setNumero(novoNumero) {
        this.numero = novoNumero;
    }

    getDDDMaiusculo() {
        return String(this.ddd).toUpperCase();
    }

    getDDDMinusculo() {
        return String(this.ddd).toLowerCase();
    }

    getNumeroMaiusculo() {
        return String(this.numero).toUpperCase();
    }

    getNumeroMinusculo() {
        return String(this.numero).toLowerCase();
    }
}

// Classe Endereco
class Endereco {
    constructor(estado, cidade, rua, numero) {
        this.estado = estado;
        this.cidade = cidade;
        this.rua = rua;
        this.numero = numero;
    }

    getEstado() {
        return this.estado;
    }

    setEstado(novoEstado) {
        this.estado = novoEstado;
    }

    getCidade() {
        return this.cidade;
    }

    setCidade(novaCidade) {
        this.cidade = novaCidade;
    }

    getRua() {
        return this.rua;
    }

    setRua(novaRua) {
        this.rua = novaRua;
    }

    getNumero() {
        return this.numero;
    }

    setNumero(novoNumero) {
        this.numero = novoNumero;
    }

    getEstadoMaiusculo() {
        return this.estado.toUpperCase();
    }

    getEstadoMinusculo() {
        return this.estado.toLowerCase();
    }

    getCidadeMaiusculo() {
        return this.cidade.toUpperCase();
    }

    getCidadeMinusculo() {
        return this.cidade.toLowerCase();
    }

    getRuaMaiusculo() {
        return this.rua.toUpperCase();
    }

    getRuaMinusculo() {
        return this.rua.toLowerCase();
    }
}

// Classe Cliente com atributo privado
class Cliente {
    #cpf; // Atributo privado

    constructor(nome, cpf, endereco) {
        this.nome = nome;
        this.#cpf = cpf;
        this.endereco = endereco;
        this.telefones = new Set();
    }

    // Getter para CPF (apenas leitura)
    getCPF() {
        return this.#cpf;
    }

    getNome() {
        return this.nome;
    }

    setNome(novoNome) {
        this.nome = novoNome;
    }

    getNomeMaiusculo() {
        return this.nome.toUpperCase();
    }

    getNomeMinusculo() {
        return this.nome.toLowerCase();
    }

    getCPFMaiusculo() {
        return this.#cpf.toUpperCase();
    }

    getCPFMinusculo() {
        return this.#cpf.toLowerCase();
    }

    adicionarTelefone(telefone) {
        this.telefones.add(telefone);
    }

    removerTelefone(telefone) {
        this.telefones.delete(telefone);
    }
}

// Classe Empresa com atributo privado
class Empresa {
    #cnpj; // Atributo privado

    constructor(razaoSocial, nomeFantasia, cnpj, endereco) {
        this.razaoSocial = razaoSocial;
        this.nomeFantasia = nomeFantasia;
        this.#cnpj = cnpj;
        this.endereco = endereco;
        this.clientes = new Set();
        this.telefones = new Set();
    }

    // Getter para CNPJ (apenas leitura)
    getCNPJ() {
        return this.#cnpj;
    }

    getRazaoSocial() {
        return this.razaoSocial;
    }

    setRazaoSocial(novaRazaoSocial) {
        this.razaoSocial = novaRazaoSocial;
    }

    getNomeFantasia() {
        return this.nomeFantasia;
    }

    setNomeFantasia(novoNomeFantasia) {
        this.nomeFantasia = novoNomeFantasia;
    }

    getRazaoSocialMaiusculo() {
        return this.razaoSocial.toUpperCase();
    }

    getRazaoSocialMinusculo() {
        return this.razaoSocial.toLowerCase();
    }

    getNomeFantasiaMaiusculo() {
        return this.nomeFantasia.toUpperCase();
    }

    getNomeFantasiaMinusculo() {
        return this.nomeFantasia.toLowerCase();
    }

    getCNPJMaiusculo() {
        return this.#cnpj.toUpperCase();
    }

    getCNPJMinusculo() {
        return this.#cnpj.toLowerCase();
    }

    adicionarCliente(cliente) {
        this.clientes.add(cliente);
    }

    removerCliente(cliente) {
        this.clientes.delete(cliente);
    }

    adicionarTelefone(telefone) {
        this.telefones.add(telefone);
    }

    removerTelefone(telefone) {
        this.telefones.delete(telefone);
    }

    detalhe() {
        let output = "Razão Social: " + this.razaoSocial + "\n";
        output += "Nome fantasia: " + this.nomeFantasia + "\n";
        output += "cnpj: " + this.#cnpj + "\n";
        output += "Endereço\n";
        output += "Rua: " + this.endereco.rua + " Bairro: " + this.endereco.cidade +
            " Cidade: " + this.endereco.cidade + " numero: " + this.endereco.numero + "\n";

        // Exibir telefones da empresa
        this.telefones.forEach(tel => {
            output += "ddd: " + tel.ddd + " numero: " + tel.numero + "\n";
        });
        output += "\n";

        // Exibir clientes
        this.clientes.forEach(cliente => {
            output += "Nome: " + cliente.nome + "\n";
            output += "Estado: " + cliente.endereco.estado + " cidade: " + cliente.endereco.cidade +
                " rua: " + cliente.endereco.rua + " numero: " + cliente.endereco.numero + "\n";

            cliente.telefones.forEach(tel => {
                output += "ddd: " + tel.ddd + " numero: " + tel.numero + "\n";
            });
            output += "\n";
        });

        return output;
    }
}

// Testando o código
console.log("=== TESTANDO CLASSES COM ATRIBUTOS PRIVADOS ===\n");

// Criar empresa
let enderecoEmpresa = new Endereco('SP', 'São José dos Campos', 'Av Andrômeda', '987');
let empresa = new Empresa('ABC LTDA', 'Mercado Online', '999-999-999-999-99', enderecoEmpresa);

// Adicionar 2 telefones à empresa
let tel1Empresa = new Telefone('12', '99999999');
let tel2Empresa = new Telefone('12', '88888888');
empresa.adicionarTelefone(tel1Empresa);
empresa.adicionarTelefone(tel2Empresa);

// Criar 5 clientes
for (let i = 1; i <= 5; i++) {
    let nomes = ['João', 'Gabriel', 'Barbara', 'Márcia', 'Pedro'];
    let endereco = new Endereco('SP', 'São José dos Campos', 'Av Andrômeda', String(400 + i * 10));
    let cliente = new Cliente(nomes[i - 1], `${i}${i}${i}.${i}${i}${i}.${i}${i}${i}-${i}${i}`, endereco);

    // Adicionar 2 telefones a cada cliente
    let tel1 = new Telefone(String(i).repeat(8), String(i).repeat(8));
    let tel2 = new Telefone(String(i).repeat(8), String(i).repeat(8));
    cliente.adicionarTelefone(tel1);
    cliente.adicionarTelefone(tel2);

    empresa.adicionarCliente(cliente);
}

// Exibir resultado
console.log(empresa.detalhe());