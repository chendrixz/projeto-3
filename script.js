const tela = document.getElementById("tela");


// 1. SOLTA vs. ESTRITA

const num = 10;
const texto = "10";

tela.innerHTML += `
<div class="cartao">
    <h3>1. Solta vs. Estrita</h3>
    10 == '10': <b>${num == texto}</b> <br>
    10 === '10': <b>${num === texto}</b> <br>
    10 != '10': <b>${num != texto}</b> <br>
    10 !== '10': <b>${num !== texto}</b>
</div>`;
// == (Solta): Só olha para o valor. Ignora se é número ou texto.
// === (Estrita): Olha para o valor E para o tipo (mais seguro usar este).
// != e !== : Fazem o mesmo, mas, testam se são diferentes.


// 2. MAIOR E MENOR

const x = 18;

tela.innerHTML += `
<div class="cartao">
    <h3>2. Maior e Menor (x = 18)</h3>
    x > 10: <b>${x > 10}</b> <br>
    x < 10: <b>${x < 10}</b> <br>
    x >= 18: <b>${x >= 18}</b> <br>
    x <= 17: <b>${x <= 17}</b>
</div>`;
// > e < : Testam se é estritamente maior ou menor (ex: 18 > 18 dá false).
// >= e <= : Incluem o próprio número (ex: 18 >= 18 dá true).


// 3. OPERADORES LÓGICOS

const a = true;
const b = false;

tela.innerHTML += `
<div class="cartao">
    <h3>3. Operadores Lógicos</h3>
    true && false (E): <b>${a && b}</b> <br>
    true || false (OU): <b>${a || b}</b> <br>
    !true (NÃO): <b>${!a}</b>
</div>`;
// && (E): Exige que tudo seja verdade para dar true.
// || (OU): Basta uma coisa ser verdade para dar true.
// ! (NÃO): Inverte o resultado (true vira false, false vira true).


// 4. TESTE DO ALUNO

let idade = 16;
let autorizacao = true;

let aluno1 = (idade >= 15 && idade <= 18) && (autorizacao === true);
// Dá true: tem idade entre 15 e 18 E tem autorização.

idade = 16;
autorizacao = false;
let aluno2 = (idade >= 15 && idade <= 18) && (autorizacao === true);
// Dá false: tem a idade entre 15 e 18, mas como usamos && (E), e o aluno não tem autorização, dá false.

idade = 14;
autorizacao = true;

let aluno3 = (idade >= 15 && idade <= 18) && (autorizacao === true);
// Dá false: não tem idade entre 15 e 18 E tem autorização, pelo mesmo motivo dá false.

tela.innerHTML += `
<div class="cartao">
    <h3>4. Teste do Aluno</h3>
    16 anos + Autorização : <b>${aluno1}</b> <br>
    16 anos + Sem Autorização : <b>${aluno2}</b> <br>
	14 anos + Autorização : <b>${aluno3}</b>
</div>`;