const texto = document.getElementById("texto")
const botao = document.getElementById("botao")
const cupom = document.getElementById("cupom")
const senha = "fifia166201223"


botao.addEventListener("click",()=>{
    const codigo = document.getElementById("cupom").value.trim().toUppercase()

    if (codigo==senha){
    texto.textContent="Você já está ganhando conhecimento."
    batao.textContent="resgatado"
    }else{
         texto.textContent="código válido."
         batao.textContent="regatar bride "

    }
    botao.textContent="Resgatado"
});