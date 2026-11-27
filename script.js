const brechos = [
 {nome:"Brechó Baú de Luxo",ref:"Próximo ao Piranhas Bar",end:"Calçadão João Pinto, 165 - Sl 01 - Centro, Florianópolis - SC, 88010-420",imagem:"https://lh3.googleusercontent.com/gps-cs-s/ANWiy9SmCJirxkZpizUshZcFdkUYjJeXlsyH8zbAJJyrSwE9xpTpDZbRRp2sd78lHWJwJ67dL_ziDUQvFmirpxHNqjCExtz6w6AdQNdqChZFTX3vN1WJ-34ZzVncKfKJagnjieIyrernIA=s680-w680-h510-rw",
  horarios:[["Seg a sex","9:00 às 19:00"],["Sábado","9:00 às 13:00"]],regras:[["1-5","9:00","19:00"],["6","9:00","13:00"]]},
 {nome:"Samba Brechó",ref:"Próximo ao Sebos Ivete",end:"R. Tiradentes, 136 - Centro, Florianópolis - SC, 88010-430",imagem:"https://lh3.googleusercontent.com/gps-cs-s/ANWiy9Tp7J_U6xcYQR8tSeUMv-ktLdQA8VkAcVepYI8e-CacMDedYK4A03PMcX-EbEtPlmRLcML9VHDEg1InVILDntfqUeXLxO3Pn3qw7JSoqkjfKRLsHfscRnDSPQhxhe0_efxn-0mJO3-DdhSI=s680-w680-h510-rw",
  horarios:[["Seg, ter, qua e sex","10:00 às 18:00"],["Quinta","10:00 às 17:30"]],regras:[["1,2,3,5","10:00","18:00"],["4","10:00","17:30"]]},
 {nome:"UMALUZBRECHO",ref:"",end:"R. Fernando Machado, 140 - Centro, Florianópolis - SC, 88020-130",imagem:"https://lh3.googleusercontent.com/gps-cs-s/ANWiy9SpnuPzJsPwCguCyDOoyX2miYdFZUQS436M9SGFlSs3rZ3Awv_9ZX5p0ASneLMR5UsR7lXLmx2P5Op_ndP1Ivs1su8ZP_yuHCA4Pk4l2jrJwbcuPFeizCfNqNK_lfNLxNyJ30Rk=s680-w680-h510-rw",
  horarios:[["Seg a sex","10:00 às 20:00"],["Sábado","10:00 às 17:00"]],regras:[["1-5","10:00","20:00"],["6","10:00","17:00"]]},
 {nome:"Tenda Brechó e Bar",ref:"",end:"R. Victor Meirelles, 98 - Centro, Florianópolis - SC, 88010-440",imagem:"https://lh3.googleusercontent.com/gps-cs-s/ANWiy9TxFMB1Yh3eQO0qsrcrRMYSuZD98h_hNeuEsEIbcZTshxB5PrbGYSWlm5tcOZgmjEC5_tz__Z1ooCxGj5Fo1DeLS9MbNUzIC_6oULU__AU5yKmrLaqp9z7P2Y1XFmNHDfvzb0rn=s680-w680-h510-rw",
  horarios:[["Ter a qui","18:00 às 23:00"],["Sexta","18:00 às 00:00"],["Sábado","12:00 às 00:00"],["Domingo","13:00 às 20:00"]],
  regras:[["2-4","18:00","23:00"],["5","18:00","24:00"],["6","12:00","24:00"],["0","13:00","20:00"]]},
 {nome:"Opah Brechó",ref:"",end:"R. Anita Garibaldi, 256 - Centro, Florianópolis - SC, 88020-120",imagem:"https://lh3.googleusercontent.com/gps-cs-s/ANWiy9QPhpw03Lnn0Uf8uFYFmpCqU-RPRAkNWND_l0_teoFWTZN4l-BfniUyqkyI8XF8oN2Zu7bXzGcYWJraAJZcnz5r3f-reUv6YXZNxYTycBAjPHjPGNT65pjGEpbR57aYIALpbGM=s680-w680-h510-rw",
  horarios:[["Seg a sáb","11:00 às 20:00"]],regras:[["1-6","11:00","20:00"]]},
 {nome:"Brechik",ref:"",end:"Tv. Jorn. Osvaldo Melo, 73 - Loja - Centro, Florianópolis - SC, 88020-110",imagem:"https://lh3.googleusercontent.com/gps-cs-s/ANWiy9SDmiIReRFItX0cULmsfBOIOOAjtTZW7M1OzRJLBh4T95KhfGWRZo3RjgaXFcE6_K7tJvV-bgu6sjB7iJUfIn2Q5Q-WIBfTDxDSG-CGHr7WtL00PCfanHbCtCmkYgfRglvcNXgFkg=s680-w680-h510-rw",
  horarios:[["Seg a sex","9:00 às 18:30"],["Sábado","9:00 às 12:30"]],regras:[["1-5","9:00","18:30"],["6","9:00","12:30"]]},
 {nome:"Bio Brechó",ref:"Hantei Office Building, Lj 17",end:"R. Emílio Blum, 131 - Lj 17 - Centro, Florianópolis - SC, 88020-010",imagem:"https://lh3.googleusercontent.com/gps-cs-s/ANWiy9REKRLIoraV0R4-ApzFWBDT_hMUdfH2sSHJf3BaVIRdG8hZs2ifgJCidF1fl8c-vKKOEqD3jrK8n3Bm6RuE8ptiBodkqMcVFr2uns8O8nRak94kwp1V3kHsHHm8zEnV0unIYa1KqovzmO0=s680-w680-h510-rw",
  horarios:[["Seg a sex","10:00 às 18:00"]],regras:[["1-5","10:00","18:00"]]},
 {nome:"Misteriosa Ilha Brechó",ref:"",end:"Praça Pereira Oliveira, 06 - 12 - Centro, Florianópolis - SC, 88010-540",imagem:"https://lh3.googleusercontent.com/gps-cs-s/ANWiy9T-n03p7UpFP8JzDwlb-59SWrhOe6rxb-IU-ONs1enk4SAj3IUcdMm_HX029pUTeF206dCaLuV9gksIxAQq-B3R4ErLPntm3aQISGUr-ZL4NRXsnFdn6ZWw3Co_knmL38uv8iU=s680-w680-h510-rw",
  horarios:[["Seg a sex","9:00 às 18:30"]],regras:[["1-5","9:00","18:30"]]},
 {nome:"Brechó Peça Rara Floripa",ref:"",end:"R. Trajano, 287 - Centro, Florianópolis - SC, 88010-010",imagem:"https://lh3.googleusercontent.com/gps-cs-s/ANWiy9T8OGJl9H11ZzxODMcgcFBgryErU9jYTKkf8I13kktaLeHN6jes4Yu6a6GJuOLbtLo42-0vmvtqquzAJC8Eqw2TYF8UumS0H6CiEntMLcvOXnNRyzLyt1nrPqvlb383NytVjEL7=s680-w680-h510-rw",
  horarios:[["Seg a sex","9:30 às 18:30"],["Sábado","10:00 às 14:00"]],regras:[["1-5","9:30","18:30"],["6","10:00","14:00"]]},
 {nome:"Circulare Brechó",ref:"Edifício Dias Velho, 5º andar, sala 510",end:"R. Felipe Schmidt, 303 - 5º Andar, Sala 510 - Centro, Florianópolis - SC, 88010-000",imagem:"https://lh3.googleusercontent.com/gps-cs-s/ANWiy9T70fcyX1LpUJ2znhGDw3VjTMeRga6Y2jYMmeIe4m6x-qamptj2IIz_74Wr9J86Ba3_r4Qv1B0CRnpFfgw7JoKqGSTF0Z6RGw4VVH0Y-MaIPyw-MbeMIal9n_pkDDc_WZYS-0M=s680-w680-h510-rw",
  horarios:[["Seg a sex","11:00 às 17:00"]],regras:[["1-5","11:00","17:00"]]},
 {nome:"Botiga Brechó",ref:"",end:"R. Ten. Silveira, 199 - Centro, Florianópolis - SC, 88010-300",imagem:"https://scontent.ffln10-1.fna.fbcdn.net/v/t39.30808-6/431206466_122095695314236092_6387060563437875280_n.jpg?stp=dst-jpg_tt6&cstp=mx887x890&ctp=s887x890&_nc_cat=111&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=5jTqk25NHocQ7kNvwGWzvP9&_nc_oc=Adp5mVZbx8l_tt0vgW3wEGVoHcfTojLJnFaItfKpsJ4_6YYkZfKxvKlE0YM89VWAAkflvPKrqpGpSWc7Z-eqV70v&_nc_zt=23&_nc_ht=scontent.ffln10-1.fna&_nc_gid=FDW5-lVurtcXXP_DAxI8_Q&_nc_ss=7b3a8&oh=00_AQQCVGurCxuaXCU-649UtyHprwJI8rH31wx5ZCJT6QidmQ&oe=6B0AC12B",
  horarios:[["Horário","Não possui horário de funcionamento"]],regras:[]},
 {nome:"Lagarta Brechó",ref:"Centro Executivo Ildefonso Linhares, 1º andar, sala 106",end:"R. Jerônimo Coelho, 383 - Centro, Florianópolis - SC, 88010-030",imagem:"https://lh3.googleusercontent.com/gps-cs-s/ANWiy9RHOaHCOSurM1QwtBsiBZZaI0iwtLBH8lrUK35kjwuck9fDRq0Jq5KS3gXp6AuUOuXeSO8wHVyFxf4N4TkQHUOf5YuWL3vG3uSXUrvha6ozSOQelAWrMQlhU-fvk5PrNjH0c6HrR-ZzCqx3=s680-w680-h510-rw",
  horarios:[["Segunda","11:00 às 18:30"],["Terça e sexta","12:30 às 18:30"],["Quinta","11:00 às 16:00"]],
  regras:[["1","11:00","18:30"],["2,5","12:30","18:30"],["4","11:00","16:00"]]}
];

const cores=["#f4a7bb","#f9c08a","#d9b3e6","#9fd8cb","#f7b2a0","#a9c6f0","#f2a9c9","#f6cf8e"];
const min=h=>{const[a,b]=h.split(":");return +a*60+ +b};
const dias=s=>s.split(",").flatMap(p=>{if(p.includes("-")){const[a,b]=p.split("-").map(Number);return Array.from({length:b-a+1},(_,i)=>a+i)}return[+p]});

function status(b){
  if(!b.regras.length) return "sem";
  const d=new Date(), m=d.getHours()*60+d.getMinutes();
  return b.regras.some(([ds,a,f])=>dias(ds).includes(d.getDay())&&m>=min(a)&&m<min(f))?"aberto":"fechado";
}
const rotulo={aberto:"Aberto agora",fechado:"Fechado agora",sem:"Sem horário fixo"};
function foto(b,i){
  const bg=b.imagem?`background-image:url('${b.imagem}')`:`background:${cores[i%cores.length]}`;
  return `<div class="foto" style="${bg}">${b.imagem?"":b.nome[0]}</div>`;
}
function diaDeHoje(b){ // linha de horário correspondente a hoje
  const d=new Date().getDay();
  return b.regras.map(([ds])=>dias(ds).includes(d));
}

const cat=document.getElementById("catalogo"), det=document.getElementById("detalhe");
const busca=document.getElementById("busca"), abertos=document.getElementById("abertos");

function render(){
  const q=busca.value.toLowerCase();
  const lista=brechos.map((b,i)=>({b,i})).filter(({b})=>
    (b.nome+b.end).toLowerCase().includes(q) && (!abertos.checked||status(b)==="aberto"));
  cat.innerHTML=lista.length?lista.map(({b,i})=>{
    const s=status(b);
    return `<article class="card" data-i="${i}">${foto(b,i)}<div class="info"><h3>${b.nome}</h3>
    <small>📍 ${b.end.split(" - ").slice(0,2).join(" - ")}</small><span class="tag ${s}">${rotulo[s]}</span></div></article>`;
  }).join(""):`<p class="vazio">Nenhum brechó encontrado.</p>`;
}

function abrir(i){
  const b=brechos[i], s=status(b);
  const mapa="https://www.google.com/maps?q="+encodeURIComponent(b.nome+", "+b.end)+"&output=embed";
  const hoje=diaDeHoje(b);
  det.innerHTML=`<div class="topo">${foto(b,i)}<div class="txt">
    <button class="voltar" type="button" id="voltar">↑ Voltar ao catálogo</button>
    <h2>${b.nome}</h2><span class="tag ${s}">${rotulo[s]}</span>
    <p><strong>📍 Localização:</strong><br>${b.end}${b.ref?`<br><em>${b.ref}</em>`:""}</p>
    <strong>🕒 Horário de funcionamento</strong>
    <ul>${b.horarios.map(([d,h],k)=>`<li class="${b.regras.length&&hoje[k]?"hoje":""}"><span>${d}</span><span>${h}</span></li>`).join("")}</ul></div></div>
    <iframe src="${mapa}" loading="lazy" title="Mapa de ${b.nome}"></iframe>`;
  det.hidden=false;
  document.getElementById("voltar").onclick=()=>cat.scrollIntoView({behavior:"smooth",block:"start"});
  document.querySelectorAll(".card").forEach(c=>c.classList.toggle("ativo",+c.dataset.i===i));
  det.scrollIntoView({behavior:"smooth",block:"start"});
}

cat.addEventListener("click",e=>{const c=e.target.closest(".card");if(c)abrir(+c.dataset.i)});
busca.addEventListener("input",render);
abertos.addEventListener("change",render);
render();

const mapaGeral=document.getElementById("mapaGeral"), iframeGeral=document.getElementById("iframeGeral");
document.getElementById("btnTodos").addEventListener("click",()=>{
  if(!iframeGeral.src) iframeGeral.src="https://www.google.com/maps?q="+encodeURIComponent("brechós Centro, Florianópolis - SC")+"&z=16&output=embed";
  mapaGeral.hidden=false;
  mapaGeral.scrollIntoView({behavior:"smooth",block:"start"});
});
document.getElementById("fecharMapa").addEventListener("click",()=>{mapaGeral.hidden=true});