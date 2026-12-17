const P=t=>`<mark>Preencher: ${t}</mark>`;
const steps=[
["1. Primeiro dia: conheça a função",["Apresentar-se à direção e à coordenação","Ler o resumo da função em “Quero consultar”","Confirmar horário e a quem responder: "+P("nome e horário")]],
["2. Primeira semana: conheça os espaços",["Visitar salas, laboratório e depósito: "+P("locais"),"Conferir o inventário de equipamentos","Saber onde ficam chaves, cabos e controles: "+P("local")]],
["3. Acessos",["Receber os acessos a computadores, Wi-Fi e sistemas","Trocar as senhas que eram da pessoa anterior","Saber onde as senhas são guardadas: "+P("local seguro")]],
["4. Pratique os processos",["Montar e testar um projetor","Ligar e testar o som","Imprimir e tirar cópias","Registrar um empréstimo e sua devolução"]],
["5. Primeiro mês: assuma a rotina",["Seguir a rotina diária e semanal","Anotar os próximos eventos da escola","Atualizar este guia com o que aprendeu"]]];
const ref={
"A função":[
["O que faz o técnico",`<p>Apoia professores e equipe com recursos didáticos e tecnologia. Confira esta lista:</p><ul><li>Preparar equipamentos para aulas e eventos</li><li>Cuidar da conservação e do empréstimo</li><li>Apoiar impressões e o uso dos computadores</li><li>Acionar o suporte quando necessário</li></ul><p>${P("outras atribuições")}</p>`],
["Rotina",`<ul><li><b>Todo dia:</b> ver os pedidos, preparar e recolher equipamentos.</li><li><b>Toda semana:</b> testar aparelhos e conferir toner e papel.</li><li><b>Todo mês:</b> revisar o inventário e as pendências.</li></ul><p>${P("tarefas próprias da escola e datas")}</p>`]],
"Processos":[
["Reserva e empréstimo de equipamentos",`<ol><li>Receber o pedido (${P("por onde e com qual antecedência")}).</li><li>Verificar se o item está livre.</li><li>Registrar quem pegou, o quê e quando.</li><li>Na devolução, testar e dar baixa.</li></ol><p>Onde fica o registro: ${P("caderno ou planilha")}</p>`],
["Impressões e cópias",`<ol><li>Receber o arquivo ou original.</li><li>Conferir quantidade e prazo.</li><li>Imprimir uma amostra antes do lote.</li><li>Entregar e registrar.</li></ol><p>Cotas e regras: ${P("limites por professor")}</p>`],
["Apoio a eventos",`<ol><li>Levantar com a coordenação o que será usado.</li><li>Testar som, microfone e projeção na véspera.</li><li>Separar pilhas, cabos e extensão reserva.</li><li>Recolher e guardar tudo ao final.</li></ol>`]],
"Quando algo dá errado":[
["Projetor ou TV sem imagem",`<ol><li>Conferir tomada e luz de energia.</li><li>Firmar o cabo HDMI ou VGA nas duas pontas.</li><li>Escolher a entrada correta no controle.</li><li>No Windows, apertar Windows + P e escolher “Duplicar”.</li><li>Testar outro cabo ou computador.</li></ol>`],
["Som não sai",`<ol><li>Ver se a caixa está ligada e com volume.</li><li>Conferir o cabo ou o Bluetooth.</li><li>No computador, selecionar a saída de áudio certa.</li><li>Trocar as pilhas do microfone.</li></ol>`],
["Sem internet",`<ol><li>Ver se é um aparelho ou a escola toda.</li><li>Desligar o roteador por 30 segundos e religar.</li><li>Se continuar, chamar o provedor: ${P("nome, telefone e código do cliente")}</li></ol>`],
["Impressora não imprime",`<ol><li>Ler o aviso no painel.</li><li>Conferir papel, toner e atolamento.</li><li>Cancelar a fila no computador e reiniciar os dois.</li><li>Chamar a assistência: ${P("contato")}</li></ol>`]],
"Tecnologia da escola":[
["Inventário de equipamentos",`<p>Para cada item, anote quantidade, local, patrimônio e estado.</p><ul><li>Computadores: ${P("dados")}</li><li>Projetores e TVs: ${P("dados")}</li><li>Som e microfones: ${P("dados")}</li><li>Impressoras: ${P("modelos e toner")}</li></ul>`],
["Rede, senhas e sistemas",`<p><b>Não escreva senhas nesta página.</b> Indique apenas onde estão guardadas e quem autoriza o acesso.</p><ul><li>Wi-Fi e roteadores: ${P("locais")}</li><li>Sistemas usados: ${P("nomes e para que servem")}</li><li>Guarda das senhas: ${P("local e responsável")}</li></ul>`]],
"Contatos e pendências":[
["Contatos importantes",`<ul><li>Direção: ${P("nome e telefone")}</li><li>Coordenação: ${P("nome e telefone")}</li><li>Secretaria de Educação / TI: ${P("contato")}</li><li>Provedor e assistência técnica: ${P("contatos")}</li></ul>`],
["Pendências deixadas na passagem",`<ul><li>${P("equipamentos com defeito")}</li><li>${P("pedidos em andamento")}</li><li>${P("avisos para quem chegar")}</li></ul>`]]};
const $=id=>document.getElementById(id),KEY="trilha-multimeios";
let done={};try{done=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
$("steps").innerHTML=steps.map(([t,a],i)=>`<details ${i?"":"open"}><summary>${t}</summary>${a.map((x,j)=>`<label><input type="checkbox" data-k="${i}-${j}" ${done[i+"-"+j]?"checked":""}><span>${x}</span></label>`).join("")}</details>`).join("");
function prog(){const c=[...document.querySelectorAll("[data-k]")],n=c.filter(x=>x.checked).length;$("pg").max=c.length;$("pg").value=n;$("pt").textContent=`${n} de ${c.length} tarefas concluídas`}
$("steps").onchange=e=>{done[e.target.dataset.k]=e.target.checked;try{localStorage.setItem(KEY,JSON.stringify(done))}catch(x){}prog()};prog();
$("ref").innerHTML=Object.entries(ref).map(([g,a])=>`<div><h2>${g}</h2>${a.map(([t,h])=>`<details><summary>${t}</summary>${h}</details>`).join("")}</div>`).join("");
function show(c){$("trilha").hidden=c;$("consulta").hidden=!c;$("b1").setAttribute("aria-pressed",!c);$("b2").setAttribute("aria-pressed",c)}
$("b1").onclick=()=>show(false);$("b2").onclick=()=>show(true);
const norm=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
$("q").oninput=e=>{const q=norm(e.target.value.trim());let total=0;for(const g of $("ref").children){let n=0;for(const d of g.querySelectorAll("details")){const ok=norm(d.textContent).includes(q);d.hidden=!ok;d.open=!!q&&ok;n+=ok}g.hidden=!n;total+=n}$("none").hidden=!!total};