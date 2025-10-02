import { db } from './firebaseConfig.js';
import { collection, addDoc } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

function getInput(){
    return {
        numero: document.getElementById("numero"),
        camas: document.getElementById("camas"),
        pessoas: document.getElementById("pessoas"),
        banheiros: document.getElementById("banheiros"),
        preco: document.getElementById("preco"),
        cidade: document.getElementById("cidade"),
        arcondicionado: document.getElementById("arcondicionado"),
        pet: document.getElementById("pet"),
        televisao: document.getElementById("televisao"),
        banheira: document.getElementById("banheira"),   
        disponivel: document.getElementById("disponivel")             
    }
}


function getValores({numero, camas, pessoas, banheiros, preco,  cidade, arcondicionado, pet, televisao, banheira, disponivel}){
    return{
        numero: parseInt(numero.value),
        camas: parseInt(camas.value),
        pessoas: parseInt(pessoas.value),
        banheiros: parseInt(banheiros.value),
        preco: parseFloat(preco.value),
        cidade: cidade.value.trim(),
        arcondicionado: arcondicionado.value,
        pet: pet.value,
        televisao: televisao.value,
        banheira: banheira.value,
        disponivel: disponivel.value
    }
}

document.getElementById("btnEnviar").addEventListener("click", async function(){
    const input = getInput();
    
    const camposObrigatorios = [
        input.numero.value.trim(),
        input.camas.value.trim(),
        input.pessoas.value.trim(),
        input.banheiros.value.trim(),
        input.preco.value.trim(),
        input.cidade.value.trim(),
        input.arcondicionado.value,
        input.pet.value,
        input.televisao.value,
        input.banheira.value,
        input.disponivel.value
    ];
    if (camposObrigatorios.some(valor => !valor)) {
        alert('Por favor, preencha todos os campos antes de cadastrar.');
        return;
    }
    const dados = getValores(input);
    if (dados.camas > 4) {
        alert("Não é permitido cadastrar quartos com mais de 4 camas!")
        return 
    } else if (dados.banheiros > 2) {
        alert("Não é permitido cadastrar quartos com mais de 2 banheiros!")
        return 
    } else if (dados.pessoas > 6) {
        alert("Não é permitido cadastrar quartos com capacidade maior que 4 pessoas!")
        return 
    }
    console.log("Dados", dados)

    try{
        const ref = await addDoc(collection(db, "quartos"), dados)
        console.log("ID do documento", ref.id)
        alert("O quarto foi cadastrado com sucesso!")
    } catch (e){
        console.log("Erro:", e)
    }
})   