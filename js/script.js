/* script.js - JS mínimo para manipulação do DOM */

// Baixar CV: abre o arquivo cv.pdf que deve estar na raiz do site
document.getElementById('downloadBtn').addEventListener('click', function(){
  window.open('cv.pdf','_blank');
});

// Validação e feedback simples do formulário
function handleSubmit(e){
  e.preventDefault();
  const name=document.getElementById('cname').value.trim();
  const email=document.getElementById('cemail').value.trim();
  const msg=document.getElementById('cmsg').value.trim();
  if(!name||!email||!msg){
    alert('Por favor, preencha todos os campos.');
    return false;
  }
  // Simulação de envio
  const contacts = JSON.parse(localStorage.getItem('contacts')||'[]');
  contacts.push({name,email,msg,at:new Date().toISOString()});
  localStorage.setItem('contacts', JSON.stringify(contacts));
  alert('Mensagem enviada! (simulação)');
  e.target.reset();
  return false;
}

// Abrir modal com conteúdo do projeto
function openProject(id){
  const title = document.getElementById('projectModalTitle');
  const body = document.getElementById('projectModalBody');
  if(id==='proj1'){
    title.textContent='Projeto 1 — Sistema de Tarefas';
    body.innerHTML=`<p>App de tarefas com: <strong>Adicionar</strong>, <strong>Editar</strong>, <strong>Remover</strong> e persistência em <code>localStorage</code>.</p>
    <p><strong>Tecnologias:</strong> HTML, CSS, JavaScript (Vanilla).</p>`;
  } else if(id==='proj2'){
    title.textContent='Projeto 2 — Site Institucional';
    body.innerHTML=`<p>Landing page responsiva com seções: serviços, contato e portfólio.</p>`;
  } else {
    title.textContent='Projeto';
    body.textContent='Detalhes em breve.';
  }
  const modal = new bootstrap.Modal(document.getElementById('projectModal'));
  modal.show();
}
