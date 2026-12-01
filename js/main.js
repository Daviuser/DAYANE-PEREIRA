/* Lê CONFIG (js/config.js) e monta o conteúdo, animações e menu */
const $=s=>document.querySelector(s),T=(a,f)=>a.map(f).join("");
const wa="https://wa.me/"+CONFIG.whatsapp+"?text="+encodeURIComponent(CONFIG.mensagem);
document.querySelectorAll(".wal").forEach(a=>a.href=wa);
$("#k1").textContent="Medicina Veterinária aplicada à Avicultura";
$("#h1").innerHTML=CONFIG.nome.replace(" ","<br>")+"<small>Ciência, cuidado e dedicação à saúde das aves.</small>";
$("#lead").textContent="Atuação veterinária voltada à saúde, sanidade e bem-estar das aves, contribuindo para uma produção mais segura e responsável.";
$("#sw").innerHTML='<b style="grid-area:1/1;font-weight:800;visibility:hidden;height:0">&nbsp;</b>'+T(CONFIG.palavras,(w,i)=>`<span class="${i?"":"on"}">Compromisso com ${/^[A-ZÀ-Ú]/.test(w)&&["Saúde","Sanidade","Avicultura"].includes(w)?"a":"o"} ${w}</span>`).replace(/Compromisso com (a|o) /g,(m,x)=>"Compromisso com "+(x==="a"?"a ":"o "));
$("#bio").textContent=CONFIG.bio;
$("#dados").innerHTML=T(CONFIG.dados,d=>`<div><dt>${d[0]}</dt><dd class="edit">${d[1]}</dd></div>`);
$("#serv").innerHTML=T(CONFIG.servicos,s=>`<article><h3>${s[0]}</h3><p>${s[1]}</p></article>`);
$("#know").innerHTML=T(CONFIG.compromisso,s=>`<li><b>${s[0]}</b>${s[1]}</li>`);
$("#difs").innerHTML=T(CONFIG.diferenciais,s=>`<div><h3>${s[0]}</h3><p class="edit">${s[1]}</p></div>`);
const ins=CONFIG.instagram?`https://instagram.com/${CONFIG.instagram.replace("@","")}`:"";
const row=(l,v,h)=>`<div><b>${l}</b>${v?(h?`<a href="${h}" target="_blank" rel="noopener">${v}</a>`:v):'<span style="opacity:.7;font-style:italic">[EDITAR] Em breve</span>'}</div>`;
$("#cl").innerHTML=row("WhatsApp","75 9944-0649",wa)+row("Instagram",CONFIG.instagram,ins)+row("E-mail",CONFIG.email,CONFIG.email&&"mailto:"+CONFIG.email)+row("Localização",CONFIG.localizacao)+row("Horários de atendimento",CONFIG.horarios);
$("#soc").innerHTML=`<li><a href="${wa}" target="_blank" rel="noopener">WhatsApp</a></li>`+(ins?`<li><a href="${ins}" target="_blank" rel="noopener">Instagram</a></li>`:"");
$("#yr").textContent=new Date().getFullYear();
/* palavras */
const sp=[...document.querySelectorAll("#sw span")];let n=0;
if(sp.length>1&&!matchMedia("(prefers-reduced-motion:reduce)").matches)setInterval(()=>{sp[n].classList.remove("on");n=(n+1)%sp.length;sp[n].classList.add("on")},3200);
/* menu */
const bg=$("#bg"),nv=$("#nv");
const tg=o=>{nv.classList.toggle("open",o);bg.setAttribute("aria-expanded",o);document.body.style.overflow=o?"hidden":""};
bg.onclick=()=>tg(!nv.classList.contains("open"));
nv.querySelectorAll("a").forEach(a=>a.onclick=()=>tg(false));
addEventListener("keydown",e=>e.key==="Escape"&&tg(false));
const hd=$("#hd");addEventListener("scroll",()=>hd.classList.toggle("s",scrollY>40),{passive:true});
/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".rv").forEach(e=>io.observe(e));
/* galeria: lightbox */
const lb=document.createElement("dialog");lb.className="lb";lb.innerHTML='<button aria-label="Fechar imagem">&times;</button><img alt="">';document.body.append(lb);
document.querySelectorAll(".gg figure").forEach(f=>{f.tabIndex=0;f.setAttribute("role","button");const o=()=>{const i=f.querySelector("img"),v=lb.querySelector("img");v.src=i.src;v.alt=i.alt;lb.showModal()};f.onclick=o;f.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();o()}}});
lb.onclick=()=>lb.close();
