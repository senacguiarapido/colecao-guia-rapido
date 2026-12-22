(() => {
  "use strict";
  const courses = window.PORTAL_CURSOS || [];
  const resources = window.PORTAL_MATERIAIS || [];
  const byId = new Map(courses.map(c => [c.id, c]));
  const resourceCourses = r => (r.cursoIds || [r.cursoId]).map(id=>byId.get(id)).filter(Boolean);
  const belongsTo = (r,id) => resourceCourses(r).some(c=>c.id===id);
  const $ = id => document.getElementById(id);
  const norm = text => String(text ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const safeUrl = value => {
    const url = new URL(value, document.baseURI);
    if (!["https:", "http:"].includes(url.protocol)) throw new Error("Endereço inválido");
    return url;
  };
  const makeLink = (text, href, cls, blank=false) => {
    const a=el("a",cls,text); a.href=safeUrl(href).href;
    if(blank){a.target="_blank";a.rel="noopener noreferrer";}
    return a;
  };
  const makeButton=(text,cls,fn)=>{const b=el("button",cls,text);b.type="button"; b.addEventListener("click",fn); return b;};
  const filter = {area:$("area"),course:$("course"),topic:$("topic"),format:$("format"),sort:$("sort"),q:$("catalog-search")};
  const search=$("search");
  function setOptions(select, entries, first) {
    const previous=select.value;
    select.replaceChildren(new Option(first,""),...entries.map(([value,label])=>new Option(label,value)));
    if([...select.options].some(opt=>opt.value===previous))select.value=previous;
  }
  function syncOptions() {
    setOptions(filter.area,[...new Set(courses.map(c=>c.segmento))].sort().map(s=>[s,s]),"Todos os segmentos");
    const matchingCourses=courses.filter(c=>!filter.area.value || c.segmento===filter.area.value);
    setOptions(filter.course,matchingCourses.map(c=>[c.id,c.curso]),"Todos os cursos");
    const topics=[...new Set(resources.filter(r=>matchingCourses.some(c=>belongsTo(r,c.id))&&(!filter.course.value||belongsTo(r,filter.course.value))).map(r=>r.assunto))].sort((a,b)=>a.localeCompare(b,"pt-BR"));
    setOptions(filter.topic,topics.map(t=>[t,t]),"Todos os assuntos");
  }
  function jump(){document.getElementById("acervo").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});}
  function reset(scroll=false){
    filter.area.value="";filter.course.value="";filter.topic.value="";filter.format.value="";filter.sort.value="collection";filter.q.value="";search.value="";syncOptions();render();if(scroll)jump();
  }
  function chooseCourse(id) {reset();filter.course.value=id;syncOptions();render();jump();}
  function chooseTopic(topic) {reset();filter.topic.value=topic;render();jump();}
  const videoDialog=$("video-dialog"), player=$("video-player");
  let lastFocus=null;
  function openVideo(r,button) {
    lastFocus=button; $("video-title").textContent=r.titulo; $("video-description").textContent=r.descricao; $("video-link").href=safeUrl(r.arquivo).href;
    player.src=safeUrl(r.arquivo).href;
    if(typeof videoDialog.showModal==="function"){videoDialog.showModal();$("close-dialog").focus();}
    else window.open(safeUrl(r.arquivo).href,"_blank","noopener");
  }
  $("close-dialog").addEventListener("click",()=>videoDialog.close());
  videoDialog.addEventListener("close",()=>{player.pause();player.removeAttribute("src");player.load();if(lastFocus)lastFocus.focus();});
  videoDialog.addEventListener("click",e=>{if(e.target===videoDialog)videoDialog.close();});
  function renderCourses() {
    $("course-grid").replaceChildren(...courses.map(c=>{
      const card=el("article","course-card");
      const icon=el("div","course-icon "+(c.cor||"azul"),c.icone||"ED");icon.setAttribute("aria-hidden","true");
      const content=el("div");
      content.append(el("div","course-meta",c.segmento),el("h3","",c.curso),el("p","",c.colecao+" · "+c.descricao));
      const actions=el("div","course-actions");
      const count=resources.filter(r=>belongsTo(r,c.id)).length;
      if(count){actions.append(makeButton("Explorar "+count+" "+(count===1?"material":"materiais")+" →","",()=>chooseCourse(c.id)));if(c.pagina)actions.append(makeLink("Visão geral",c.pagina,""));}
      else actions.append(el("span","course-status","Em preparação · aguardando materiais"));
      content.append(actions);card.append(icon,content);return card;
    }));
  }
  function makeCard(r){
    const linkedCourses=resourceCourses(r);
    const collections=[...new Set(linkedCourses.map(c=>c.colecao))];
    const metadata=[...collections, ...(r.autor?[r.autor]:[]), ...(linkedCourses.length>1?["Compartilhado por "+linkedCourses.length+" cursos"]:[])].join(" · ");
    const card=el("article","resource-card");
    const top=el("div","resource-top "+(r.cor||"azul"));
    top.append(el("span","type-badge",r.formato));
    const icon=el("div",r.formato==="Vídeo"?"video-icon":r.formato==="Simulador"?"sim-icon":"doc-icon",r.simbolo||(r.formato==="Vídeo"?"▶":"PDF"));icon.setAttribute("aria-hidden","true");top.append(icon);
    const body=el("div","resource-body");
    body.append(el("p","resource-topic",r.assunto),el("h3","",r.titulo),el("p","resource-desc",r.descricao),el("p","resource-author",metadata));
    if(r.aviso)body.append(el("p","resource-warning",r.aviso));
    const actions=el("div","resource-actions");
    if(r.formato==="Vídeo"){
      const button=makeButton("▶ Assistir","button primary",()=>openVideo(r,button));actions.append(button,makeLink("Abrir vídeo",r.arquivo,"button secondary",true));
    }else if(r.formato==="PDF"){
      const read=makeLink("Ler PDF ↗",r.arquivo,"button primary",true);
      const download=makeLink("↓ Baixar",r.arquivo,"button secondary",false);
      if(safeUrl(r.arquivo).origin===location.origin)download.download="";
      else{download.target="_blank";download.rel="noopener noreferrer";download.textContent="Abrir arquivo ↗";}
      actions.append(read,download);
    }else if(r.formato==="Simulador"){
      actions.append(makeLink("Abrir simulador ↗",r.arquivo,"button primary",true));
      if(safeUrl(r.arquivo).origin===location.origin){const download=makeLink("↓ Baixar HTML",r.arquivo,"button secondary");download.download="";actions.append(download);}
    }else actions.append(makeLink("Abrir material ↗",r.arquivo,"button primary",true));
    body.append(actions);
    if(r.pagina)body.append(makeLink("Ver detalhes do material →",r.pagina,"card-details"));
    card.append(top,body);return card;
  }
  function render(){
    const query=norm(filter.q.value).split(/\s+/).filter(Boolean);
    const found=resources.filter(r=>{
      const linked=resourceCourses(r);
      const searchable=norm([r.titulo,r.descricao,r.assunto,r.formato,r.palavras,r.autor,...linked.flatMap(c=>[c.segmento,c.curso,c.colecao])].join(" "));
      return linked.some(c=>(!filter.area.value||c.segmento===filter.area.value)&&(!filter.course.value||c.id===filter.course.value))&&(!filter.topic.value||r.assunto===filter.topic.value)&&(!filter.format.value||r.formato===filter.format.value)&&query.every(word=>searchable.includes(word));
    }).sort((a,b)=>filter.sort.value==="alpha"?a.titulo.localeCompare(b.titulo,"pt-BR"):filter.sort.value==="recent"?(String(b.data||"").localeCompare(String(a.data||""))||(a.ordem||0)-(b.ordem||0)):(a.ordem||0)-(b.ordem||0));
    $("result-count").textContent=found.length+" "+(found.length===1?"material encontrado":"materiais encontrados");
    $("empty").hidden=found.length!==0;
    $("empty-text").textContent=filter.course.value&&byId.get(filter.course.value)?.status==="preparacao"?"Os materiais deste curso serão incorporados ao acervo após a revisão e publicação.":"Tente outro assunto ou ajuste os filtros.";
    $("results").replaceChildren(...found.map(makeCard));
  }
  $("stat-resources").textContent=resources.length;
  $("stat-pdf").textContent=resources.filter(r=>r.formato==="PDF").length;
  $("stat-videos").textContent=resources.filter(r=>r.formato==="Vídeo").length;
  $("stat-simulators").textContent=resources.filter(r=>r.formato==="Simulador").length;
  $("hero-search").addEventListener("submit",e=>{e.preventDefault();filter.area.value="";filter.course.value="";filter.topic.value="";filter.format.value="";filter.q.value=search.value;syncOptions();render();jump();});
  filter.q.addEventListener("input",()=>{search.value=filter.q.value;render();});
  ["area","course"].forEach(key=>filter[key].addEventListener("change",()=>{syncOptions();render();}));
  ["topic","format","sort"].forEach(key=>filter[key].addEventListener("change",render));
  document.querySelectorAll("[data-topic]").forEach(b=>b.addEventListener("click",()=>chooseTopic(b.dataset.topic)));
  $("clear").addEventListener("click",()=>reset());$("clear-empty").addEventListener("click",()=>reset(true));
  syncOptions();renderCourses();render();
})();
