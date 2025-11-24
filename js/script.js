// Inicializar ícones (roda em todas as páginas)
lucide.createIcons();

// --- GERENCIAMENTO DE DADOS (LOCALSTORAGE) ---

// Dados Padrão (Caso seja a primeira vez)
const defaultData = {
    name: "Carla Mendes",
    role: "Arquiteta de Soluções Sustentáveis",
    bio: "Apaixonada por conectar tecnologia e sustentabilidade. Atualmente liderando a transição para economia verde na Missão Delta.",
    skills: ["Gestão de Projetos ESG", "Python para Dados", "Liderança Empática"],
    languages: "Português (Nativo), Inglês (Fluente)"
};

// Função para pegar dados do navegador ou usar padrão
function getUserData() {
    const data = localStorage.getItem('auraUser');
    return data ? JSON.parse(data) : defaultData;
}

// --- FUNÇÕES DE LÓGICA POR PÁGINA ---

// 1. Página de Login
function handleLogin(event) {
    event.preventDefault(); // Impede recarregar
    // Aqui seria a validação real. Vamos apenas redirecionar.
    window.location.href = 'dashboard.html';
}

// 2. Página de Logout
function logout() {
    window.location.href = 'index.html';
}

// 3. Página Dashboard (Renderizar)
function renderDashboard() {
    const userData = getUserData();
    
    // Verifica se os elementos existem antes de tentar preencher (evita erros no console)
    if(document.getElementById('display-name')) {
        document.getElementById('display-name').innerText = userData.name;
        document.getElementById('display-role').innerText = userData.role;
        document.getElementById('display-bio').innerText = userData.bio;
        document.getElementById('display-languages').innerText = userData.languages;

        const skillsContainer = document.getElementById('display-skills');
        skillsContainer.innerHTML = '';
        userData.skills.forEach(skill => {
            skillsContainer.innerHTML += `<span class="skill-tag">${skill.trim()}</span>`;
        });
        
        lucide.createIcons(); // Recarregar ícones inseridos dinamicamente
    }
}

// 4. Página Editar (Preencher e Salvar)
function populateEditForm() {
    const userData = getUserData();
    
    if(document.getElementById('input-name')) {
        document.getElementById('input-name').value = userData.name;
        document.getElementById('input-role').value = userData.role;
        document.getElementById('input-bio').value = userData.bio;
        document.getElementById('input-skills').value = userData.skills.join(', ');
        document.getElementById('input-languages').value = userData.languages;
    }
}

function saveProfile(event) {
    event.preventDefault();

    const updatedData = {
        name: document.getElementById('input-name').value,
        role: document.getElementById('input-role').value,
        bio: document.getElementById('input-bio').value,
        languages: document.getElementById('input-languages').value,
        skills: document.getElementById('input-skills').value.split(',').map(s => s.trim()).filter(s => s !== '')
    };

    // Salva no navegador
    localStorage.setItem('auraUser', JSON.stringify(updatedData));

    alert("Passaporte Atualizado!");
    window.location.href = 'dashboard.html';
}