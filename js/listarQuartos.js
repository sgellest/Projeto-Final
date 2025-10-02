import { db } from "./firebaseConfig.js"
import { getDoc, getDocs, collection, doc, deleteDoc, setDoc} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";


async function buscarQuartos() {
    const dadosBanco = await getDocs(collection(db, "quartos"))
    const quartos = [ ]
for (const doc of dadosBanco.docs) {
    quartos.push({ id: doc.id, ...doc.data() });
}
    return quartos;
}

const listaQuartoDiv = document.getElementById("listar-quartos");

async function carregarListaDeQuartos() {
    listaQuartoDiv.innerHTML = '<p> Carregando Lista de Quartos ... </p>'
    try{
        const quartos = await buscarQuartos()
        console.log(quartos)
        renderizarListaDeQuartos(quartos)
    }catch (error) {
        console.log("Erro ao carregar a lista de quartos: ", error);
        listaQuartoDiv.innerHTML = '<p> Erro ao Carregar a lista de quartos </p>'
    }
}

function renderizarListaDeQuartos(quartos){
    listaQuartoDiv.innerHTML = " "

    if(quartos.length === 0){
        listaQuartoDiv.innerHTML = '<p> Nenhum quarto foi cadastrado ainda ;( </p>'
        return
    }

    for (let quarto of quartos){
        const quartoDiv = document.createElement("div");
        quartoDiv.classList.add('quarto-item');
        quartoDiv.innerHTML = ` 
        <strong> Número do Quarto: </strong> ${quarto.numero}<br>
        <strong> Quantidade de Camas: </strong> ${quarto.camas}<br>
        <strong> Capacidade máxima de Pessoas: </strong> ${quarto.pessoas} <br>
        <strong> Quantidade de banheiros: </strong> ${quarto.banheiros} <br>
        <strong> Possui Ar-Condicionado? </strong> ${quarto.arcondicionado} <br>   
        <strong> Possui Televisão? </strong> ${quarto.televisao} <br>
        <strong> Possui Banheira? </strong> ${quarto.banheira} <br>
        <strong> É possível a entrada de Pets? </strong> ${quarto.pet} <br> 
        <strong> O preço da diária: </strong> R$ ${quarto.preco} <br>   
        <strong> Qual a cidade? </strong> ${quarto.cidade} <br>
        <strong> O quarto está disponível? </strong> ${quarto.disponivel} <br>                          
        <button class="btn-Excluir" data-id="${quarto.id}"> Excluir </button>
        <button class="btn-Editar" data-id="${quarto.id}"> Editar </button>
        `
        listaQuartoDiv.appendChild(quartoDiv)
    } 
    addEventListener();
}

async function excluirQuarto(idQuarto) {
    try{
        const documentoDeletar = doc(db, "quartos", idQuarto);
        await deleteDoc(documentoDeletar)
        console.log("Quarto com ID" + idQuarto + "foi excluído.")
        return true;
    }catch (erro){
        console.log("Erro ao excluir o quarto", erro)
        alert("Ocorreu um erro ao excluir o quarto. Tente novamente!")
        return false;
    }
}

let edicao = null;


async function lidarClique(eventoDeClique) {
    const btnExcluir = eventoDeClique.target.closest('.btn-Excluir')
    if(btnExcluir){
        const certeza = confirm("Tem certeza que deseja fazer essa exclusão?")
        if(certeza){
            
            const idQuarto = btnExcluir.dataset.id;
            const exclusaoBemSucedida = await excluirQuarto(idQuarto)

            if(exclusaoBemSucedida) {
                carregarListaDeQuartos();
                alert("O quarto foi excluído com sucesso!")
            } 
        } else {
                alert("Exclusão cancelada")
        }
    }

    const btnEditar = eventoDeClique.target.closest('.btn-Editar')
    if (btnEditar){
        const idQuarto = btnEditar.dataset.id
        const quarto = await buscarQuartosPorId(idQuarto)

    edicao = getValoresEditar()

    if (edicao.editarNumero) edicao.editarNumero.value = quarto.numero;
    if (edicao.editarCamas) edicao.editarCamas.value = quarto.camas;
    else console.error("Campo editar-camas não encontrado!");
    if (edicao.editarPessoas) edicao.editarPessoas.value = quarto.pessoas;
    if (edicao.editarBanheiros) edicao.editarBanheiros.value = quarto.banheiros;
    if (edicao.editarArcondicionado) edicao.editarArcondicionado.value = quarto.arcondicionado;
    if (edicao.editarTelevisao) edicao.editarTelevisao.value = quarto.televisao || quarto.televisão;
    if (edicao.editarBanheira) edicao.editarBanheira.value = quarto.banheira;
    if (edicao.editarPet) edicao.editarPet.value = quarto.pet;
    if (edicao.editarPreco) edicao.editarPreco.value = quarto.preco;
    if (edicao.editarCidade) edicao.editarCidade.value = quarto.cidade;
    if (edicao.editarDisponivel) edicao.editarDisponivel.value = quarto.disponivel;

    if (edicao.editarId) edicao.editarId.value = quarto.id;

        edicao.formularioEdicao.style.display = 'block'
    }
}

function getValoresEditar() {
    return {
        editarNumero: document.getElementById("editar-numero"),
        editarCamas: document.getElementById("editar-camas"),
        editarPessoas: document.getElementById("editar-pessoas"),
        editarBanheiros: document.getElementById("editar-banheiros"),
        editarPreco: document.getElementById("editar-preco"),
        editarCidade: document.getElementById("editar-cidade"),
        editarArcondicionado: document.getElementById("editar-arcondicionado"),
        editarPet: document.getElementById("editar-pet"),
        editarTelevisao: document.getElementById("editar-televisao"),
        editarBanheira: document.getElementById("editar-banheira"),
        editarDisponivel: document.getElementById("editar-disponivel"),
        editarId: document.getElementById("editar-id"),
        formularioEdicao: document.getElementById("formulario-edicao")

    }
}

async function buscarQuartosPorId(id) {
    try{
        const quartoDoc = doc(db, "quartos", id)
        const dadoAtual = await getDoc(quartoDoc)

        if (dadoAtual.exists()){
            return {id: dadoAtual.id, ...dadoAtual.data()}
        }else {
            console.log("Quarto não encontrando com o ID", id);
            return null;
        }
    } catch (erro){
        console.log("Erro ao buscar o quarto por ID ", erro)
        alert("Erro ao buscar quarto para editar")
        return null
    }
    
}

document.getElementById("btnSalvarEdicao").addEventListener("click", async () => {
    const id = edicao.editarId.value;
    const novoDados={
        numero: parseInt(edicao.editarNumero.value),
        camas: parseInt(edicao.editarCamas.value),
        pessoas: parseInt(edicao.editarPessoas.value),
        banheiros: parseInt(edicao.editarBanheiros.value),
        preco: parseFloat(edicao.editarPreco.value),
        cidade: edicao.editarCidade.value.trim(),
        arcondicionado: edicao.editarArcondicionado.value,
        pet: edicao.editarPet.value,
        televisao: edicao.editarTelevisao.value,
        banheira: edicao.editarBanheira.value,
        disponivel: edicao.editarDisponivel.value
    
    }

    try{
        console.log("DB instance:", db); // Should log a Firestore instance
        console.log("Document ID:", id); // Verify id is a valid string
        console.log("novoDados:", novoDados); // Verify data
        const ref = doc(db, "quartos", id)
        await setDoc(ref, novoDados)
        alert("Quarto atualizado com sucesso!")
        edicao.formularioEdicao.style.display = 'none'
        carregarListaDeQuartos();
    } catch (error){
        console.log("Erro ao salvar edicão", error);
        alert("Erro ao atualizar o quarto.")
    }
})

document.getElementById('btnCancelarEdicao').addEventListener('click', () => {
    document.getElementById("formulario-edicao").style.display = 'none'
})

function addEventListener(){
    listaQuartoDiv.addEventListener("click", lidarClique)
}

document.addEventListener("DOMContentLoaded", carregarListaDeQuartos)