const ongList = document.getElementById('ong-list');
const searchInput = document.getElementById('search');

const ongs = [
    {
        nome: "Instituto AMPARA Animal",
        endereco: "São Paulo, SP",
        site: "https://institutoamparanimal.org.br/",
        servicos: "Mutirões de castração; vacinação de cães e gatos; controle populacional",
        imagem: "ongsimg/Ampara.png"
    },
    {
        nome: "Fundação Alexandra Schlumberger (FAS)",
        endereco: "Sorocaba, SP",
        site: "https://fundacao.org.br/",
        servicos: "Castração de caninos e felinos; vacinação antirrábica e V8/V3",
        imagem: "ongsimg/FAS.png"
    },
    {
        nome: "Associação Protetora dos Animais de Cotia (APAC)",
        endereco: "Cotia, SP",
        site: "https://www.atados.com.br/ong/associacao-protetora-dos-animais-de-cotia-apac",
        servicos: "Castração e vacinação gratuitas de cães e gatos",
        imagem: "ongsimg/Apac.png"
    },
    {
        nome: "ATEAC (Instituto para Atividades, Terapias e Educação Assistida por Animais)",
        endereco: "Campinas-SP",
        site: "https://ateac.org.br",
        servicos: "Terapia assistida por animais, inclusão social, educação com apoio animal",
        imagem: "ongsimg/ateac.png"
    },
    {
        nome: "AAAC Associação Amigos dos Animais de Campinas",
        endereco: "Campinas-SP",
        site: "https://aaac.org.br",
        servicos: "Resgate de cães e gatos, castração, adoção, conscientização sobre guarda responsável.",
        imagem: "ongsimg/AAAC.png"
    },
    {
        nome: "Amor de Bicho",
        endereco: "Campinas-SP",
        site: "http://amordebicho.org.br/",
        servicos: "Proteção animal: cães/gatos resgatados, adoção, cuidados",
        imagem: "ongsimg/AmorDeBicho.png"
    },
    {
        nome: "Viralatinhas",
        endereco: "Sumaré-SP",
        site: "https://viralatinhas.com",
        servicos: "Resgate e adoção de cães e gatos, castração, feiras de adoção, campanhas educativas.",
        imagem: "ongsimg/ViraLatinhas.png"
    },
    {
        nome: "SOS Animais Paulínia SP",
        endereco: "Paulínia-SP",
        site: "https://adotar.com.br/paulinia-sp",
        servicos: "Proteção animal em Paulínia: adoção, arrecadação de ração/medicamentos etc.",
        imagem: "ongsimg/Adotar.png"
    },
    {
        nome: "ONG S.E.H. Social Saúde, Educação e Habitação",
        endereco: "Estado de São Paulo (plas regional)",
        site: "https://www.ongsehsocial.org.br",
        servicos: "Ações de promoção social: crianças, jovens, adultos, meio ambiente, proteção dos animais, habitação, educação",
        imagem: "ongsimg/OngSEH.png"
    },
    {
        nome: "Associação Sempre a Seu Lado",
        endereco: "Araras-SP",
        site: "https://sempreaseulado.org.br",
        servicos: "Resgate de cães/gatos abandonados, castração, vacinação, tratamento, feiras de adoção",
        imagem: "ongsimg/Sempreaseulado.png"
    },
    {
        nome: "ONG PAS Projeto Adote Suzano",
        endereco: "Suzano-SP",
        site: "https://www.projetoadotesuzano.com.br",
        servicos: "Resgate de cães/gatos, adoção responsável, campanhas de castração, atendimento a animais em risco",
        imagem: "ongsimg/Projetoadotesuzano.png"
    },
    {
        nome: "ONG Canto da Terra",
        endereco: "São Paulo-SP (Zona Norte)",
        site: "https://ongcantodaterra.org",
        servicos: "Atendimento veterinário, castração, resgate de cães/gatos e outros animais, feiras de adoção",
        imagem: "ongsimg/Cantodaterra.png"
    },
    {
        nome: "ViraLata ViraCasa",
        endereco: "Valinhos (SP)",
        site: "https://www.viralataviracasa.com.br",
        servicos: "Resgate de animais em situação de abandono, abrigos temporários, tratamentos veterinários (vacinação, medicação), feiras de adoção, conscientização sobre guarda responsável",
        imagem: "ongsimg/Viralataviracasa.png"
    }
];

function displayONGs(lista) {
    ongList.innerHTML = '';
    lista.forEach(ong => {
        const card = document.createElement('div');
        card.className = 'ong-card';
        card.innerHTML = `
            <div class="ong-header">
                <img src="${ong.imagem}" alt="${ong.nome}" class="ong-img">
                <h2>${ong.nome}</h2>
            </div>
            <p><strong>Endereço:</strong> ${ong.endereco}</p>
            <p><strong>Serviços:</strong> ${ong.servicos}</p>
            <p><a href="${ong.site}" target="_blank">Visitar site</a></p>
        `;
        ongList.appendChild(card);
    });
}

// Mostrar todas as ONGs ao carregar
displayONGs(ongs);

// Filtrar ONGs pelo nome
searchInput.addEventListener('input', () => {
    const searchTerm = searchInput.value.toLowerCase();
    const filtered = ongs.filter(ong => ong.nome.toLowerCase().includes(searchTerm));
    displayONGs(filtered);
});
