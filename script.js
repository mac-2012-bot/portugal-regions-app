// Dados das regiões e cidades de Portugal
const regionsData = {
    "Norte": {
        name: "Norte",
        color: "#4facfe",
        cities: [
            { name: "Porto", population: "237 mil", facts: [
                "Porto é a segunda maior cidade de Portugal",
                "A Ribeira é Património Mundial da UNESCO",
                "A ponte Dom Luís I foi projetada por um aluno de Gustave Eiffel",
                "O vinho do Porto é produzido nas vinhas da região",
                "A Livraria Lello inspirou J.K. Rowling na escrita de Harry Potter"
            ], coords: [41.1496, -8.6112] },
            { name: "Braga", population: "193 mil", facts: [
                "Braga é considerada a cidade mais antiga de Portugal",
                "Santuário do Bom Jesus do Monte tem escadaria barroca",
                "Conhecida como a 'Roma Portuguesa'",
                "Famosa pelos seus santuários e igrejas barrocas",
                "Sede da arquidiocese mais antiga do país"
            ], coords: [41.5503, -8.4204] },
            { name: "Viana do Castelo", population: "36 mil", facts: [
                "Conhecida pela sua arquitetura renascentista",
                "Praia do Cabedelo é uma das mais bonitas",
                "Festas da Senhora da Agonia são famosas",
                "Ponte Eiffel sobre o rio Lima",
                "Tradicional na produção de rendas"
            ], coords: [41.6911, -8.8333] },
            { name: "Guimarães", population: "158 mil", facts: [
                "Berço da nacionalidade portuguesa",
                "Castelo de Guimarães é Património Mundial",
                "Conhecida como 'Cidade Berço'",
                "Palácio dos Duques do Bragança",
                "Património da Humanidade pela UNESCO"
            ], coords: [41.4426, -8.2919] },
            { name: "Vila Real", population: "50 mil", facts: [
                "Conhecida pelos seus vinhos generosos",
                "Douro Vinhateiro é Património Mundial",
                "Palácio de Mateus é um ícone barroco",
                "Famosa pelos seus queijos e enchidos",
                "Região montanhosa com paisagens deslumbrantes"
            ], coords: [41.2916, -7.7464] }
        ]
    },
    
    "Centro": {
        name: "Centro",
        color: "#00f2fe",
        cities: [
            { name: "Coimbra", population: "143 mil", facts: [
                "Universidade de Coimbra é a mais antiga de Portugal",
                "Biblioteca Joanina é um tesouro barroco",
                "Fado de Coimbra é cantado por estudantes",
                "Sé Velha é um exemplo de arquitetura românica",
                "Conhecida como 'Cidade dos Estudantes'"
            ], coords: [40.2111, -8.4291] },
            { name: "Aveiro", population: "80 mil", facts: [
                "Conhecida como a 'Veneza Portuguesa'",
                "Moliceiro é o tradicional barco de passeio",
                "Famosa pelos ovos moles",
                "Arquitetura Art Nouveau",
                "Lagoas e canais por toda a cidade"
            ], coords: [40.6405, -8.6538] },
            { name: "Leiria", population: "128 mil", facts: [
                "Castelo de Leiria é um marco histórico",
                "Conhecida pela sua cerâmica tradicional",
                "Famosa pelo seu queijo de ovelha",
                "Região de pinheiros e praias",
                "Santuário de Nossa Senhora da Encarnação"
            ], coords: [39.7441, -8.8051] },
            { name: "Viseu", population: "99 mil", facts: [
                "Conhecida como 'Cidade do Verde Pinho'",
                "Famosa pelos seus vinhos Dão",
                "Catedral de Viseu é um exemplo românico",
                "Tradicional na produção de presuntos",
                "Região montanhosa e verdejante"
            ], coords: [40.6586, -7.9147] },
            { name: "Castelo Branco", population: "56 mil", facts: [
                "Conhecida pela sua fortaleza medieval",
                "Famosa pelos seus azeites",
                "Região de oliveiras e cerejas",
                "Castelo de Castelo Branco é um marco",
                "Tradicional na produção de enchidos"
            ], coords: [39.8222, -7.4909] }
        ]
    },
    
    "Lisboa e Vale do Tejo": {
        name: "Lisboa e Vale do Tejo",
        color: "#43e97b",
        cities: [
            { name: "Lisboa", population: "545 mil", facts: [
                "Capital de Portugal desde o século XII",
                "Famosa pelos seus elétricos amarelos",
                "Castelo de São Jorge oferece vistas incríveis",
                "Belém é Património Mundial da UNESCO",
                "Pastel de Belém é uma iguaria local"
            ], coords: [38.7223, -9.1393] },
            { name: "Sintra", population: "38 mil", facts: [
                "Palácio da Pena é um exemplo de arquitetura romântica",
                "Conhecida como 'Cidade das Mil Cores'",
                "Castelo dos Mouros oferece vistas panorâmicas",
                "Palácio Nacional de Sintra tem cones icónicos",
                "Património Mundial da UNESCO"
            ], coords: [38.7814, -9.3916] },
            { name: "Setúbal", population: "118 mil", facts: [
                "Conhecida pela sua indústria conserveira",
                "Parque Natural da Arrábida tem praias paradisíacas",
                "Famosa pelo seu choco frito",
                "Sado é um rio importante da região",
                "Tradicional na produção de vinho moscatel"
            ], coords: [38.5244, -8.8882] },
            { name: "Cascais", population: "214 mil", facts: [
                "Conhecida como estância balnear desde o século XIX",
                "Praia do Guincho é famosa entre surfistas",
                "Cidadela de Cascais é um marco histórico",
                "Famosa pelos seus restaurantes de marisco",
                "Boca do Inferno é uma formação rochosa icónica"
            ], coords: [38.6969, -9.4236] },
            { name: "Évora", population: "53 mil", facts: [
                "Centro histórico é Património Mundial da UNESCO",
                "Templo romano de Évora é um marco",
                "Conhecida pelo seu queijo de ovelha",
                "Famosa pelos seus vinhos Alentejo",
                "Cromleque dos Almendres é um monumento megalítico"
            ], coords: [38.5737, -7.9072] }
        ]
    },
    
    "Alentejo": {
        name: "Alentejo",
        color: "#f9d423",
        cities: [
            { name: "Évora", population: "53 mil", facts: [
                "Centro histórico é Património Mundial da UNESCO",
                "Templo romano de Évora é um marco",
                "Conhecida pelo seu queijo de ovelha",
                "Famosa pelos seus vinhos Alentejo",
                "Cromleque dos Almendres é um monumento megalítico"
            ], coords: [38.5737, -7.9072] },
            { name: "Beja", population: "35 mil", facts: [
                "Conhecida pela sua herança romana",
                "Castelo de Beja é um marco medieval",
                "Famosa pelos seus vinhos",
                "Região de planícies e montados",
                "Tradicional na produção de cortiça"
            ], coords: [38.0251, -7.8659] },
            { name: "Portalegre", population: "23 mil", facts: [
                "Conhecida pela sua indústria de cortiça",
                "Castelo de Portalegre é um marco",
                "Famosa pelos seus vinhos Portalegre",
                "Região montanhosa",
                "Tradicional na produção de queijos"
            ], coords: [39.2946, -7.4286] },
            { name: "Sines", population: "14 mil", facts: [
                "Vasco da Gama nasceu aqui",
                "Praia de São Torpes é famosa entre surfistas",
                "Porto de Sines é um importante hub industrial",
                "Famosa pelas suas praias desertas",
                "Região de falésias e dunas"
            ], coords: [37.9556, -8.8645] },
            { name: "Mértola", population: "7 mil", facts: [
                "Conhecida pela sua herança árabe",
                "Castelo de Mértola é um marco histórico",
                "Famosa pelos seus tapetes tradicionais",
                "Região de montanha e vale do Guadiana",
                "Tradicional na produção de cerâmica"
            ], coords: [37.6333, -7.6667] }
        ]
    },
    
    "Algarve": {
        name: "Algarve",
        color: "#ff6b6b",
        cities: [
            { name: "Faro", population: "68 mil", facts: [
                "Capital do Algarve",
                "Ilha de Faro é uma reserva natural",
                "Catedral de Faro é um marco histórico",
                "Famosa pelas suas praias de areia branca",
                "Aeroporto de Faro é o principal do Algarve"
            ], coords: [37.0194, -7.9309] },
            { name: "Lagos", population: "31 mil", facts: [
                "Ponta da Piedade é um marco natural",
                "Praia Dona Ana é uma das mais bonitas",
                "Famosa pela sua vida noturna",
                "Primeira capital do Reino do Algarve",
                "Tradicional na produção de figos"
            ], coords: [37.1022, -8.6736] },
            { name: "Portimão", population: "55 mil", facts: [
                "Praia da Rocha é um marco turístico",
                "Famosa pela sua indústria conserveira",
                "Porto de pesca movimentado",
                "Tradicional na produção de amêijoas",
                "Região de falésias e grutas marinhas"
            ], coords: [37.1111, -8.5361] },
            { name: "Tavira", population: "26 mil", facts: [
                "Castelo de Tavira é um marco histórico",
                "Ilha de Tavira é uma reserva natural",
                "Famosa pelos seus doces conventuais",
                "Conhecida pela sua herança árabe",
                "Praias de areia fina e águas cristalinas"
            ], coords: [37.1206, -7.6458] },
            { name: "Albufeira", population: "44 mil", facts: [
                "Praia dos Pescadores é um marco",
                "Famosa pela sua vida noturna animada",
                "Tradicional na pesca de sardinha",
                "Região de falésias e grutas",
                "Um dos destinos turísticos mais populares"
            ], coords: [37.0892, -8.2506] }
        ]
    },
    
    "Madeira": {
        name: "Madeira",
        color: "#6c5ce7",
        cities: [
            { name: "Funchal", population: "112 mil", facts: [
                "Capital da Região Autónoma da Madeira",
                "Famosa pelos seus jardins tropicais",
                "Cable car para o Monte oferece vistas incríveis",
                "Tradicional na produção de vinho Madeira",
                "Cidade mais ensolarada de Portugal"
            ], coords: [32.6656, -16.9209] },
            { name: "Câmara de Lobos", population: "35 mil", facts: [
                "Conhecida pela pesca tradicional de atum",
                "Famosa pelos seus vinhos Madeira",
                "Ponta do Pargo oferece vistas panorâmicas",
                "Tradicional na produção de bordados",
                "Região de falésias e mar"
            ], coords: [32.6500, -16.9833] },
            { name: "Santa Cruz", population: "29 mil", facts: [
                "Aeroporto Cristiano Ronaldo está aqui",
                "Famosa pelas suas praias de areia negra",
                "Tradicional na produção de cana-de-açúcar",
                "Região de planícies e costa",
                "Conhecida pelos seus festivais de música"
            ], coords: [32.6464, -16.7222] },
            { name: "Porto Santo", population: "5 mil", facts: [
                "Ilha com a única praia de areia dourada",
                "Famosa pelo seu clima ameno",
                "Tradicional na pesca de sardinha",
                "Região de dunas e planícies",
                "Destino turístico popular"
            ], coords: [33.0667, -16.3500] }
        ]
    },
    
    "Açores": {
        name: "Açores",
        color: "#a29bfe",
        cities: [
            { name: "Ponta Delgada", population: "68 mil", facts: [
                "Capital da Região Autónoma dos Açores",
                "Famosa pelos seus campos de milho",
                "Portas da Cidade são um marco histórico",
                "Tradicional na produção de chá",
                "Ilha de São Miguel é a maior do arquipélago"
            ], coords: [37.7414, -25.6756] },
            { name: "Angra do Heroísmo", population: "35 mil", facts: [
                "Património Mundial da UNESCO",
                "Famosa pela sua baía natural",
                "Conhecida como 'Cidade Branca'",
                "Tradicional na produção de laranja",
                "Região vulcânica com lagoas"
            ], coords: [38.6464, -27.2181] },
            { name: "Horta", population: "15 mil", facts: [
                "Conhecida como capital da baleia",
                "Porto da Horta é um marco para navegadores",
                "Famosa pela sua marina colorida",
                "Tradicional na pesca de atum",
                "Ilha do Faial é um hub de comunicações"
            ], coords: [38.5225, -28.6106] },
            { name: "Pico", population: "14 mil", facts: [
                "Montanha do Pico é o ponto mais alto de Portugal",
                "Famosa pela sua indústria vinícola",
                "Tradicional na pesca de baleia",
                "Região de vinhas em pedra vulcânica",
                "Património Mundial da UNESCO"
            ], coords: [38.4500, -28.3000] },
            { name: "Terceira", population: "56 mil", facts: [
                "Conhecida pelos seus touros de corda",
                "Famosa pela sua gastronomia tradicional",
                "Algar do Carvão é uma gruta vulcânica",
                "Tradicional na produção de queijo",
                "Ilha com paisagens verdes e montanhosas"
            ], coords: [38.7333, -27.2167] }
        ]
    }
};

// Inicialização do mapa
let map;
let markers = [];
let currentRegion = null;

// Inicializar o mapa
document.addEventListener('DOMContentLoaded', function() {
    // Criar o mapa centrado em Portugal
    map = L.map('map').setView([39.3999, -8.2245], 7);
    
    // Adicionar camada de mapa
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 18,
    }).addTo(map);
    
    // Adicionar marcadores de regiões
    addRegionMarkers();
    
    // Adicionar controles de zoom
    L.control.zoom({
        position: 'bottomright'
    }).addTo(map);
    
    // Event listeners
    document.getElementById('searchBtn').addEventListener('click', searchData);
    document.getElementById('searchInput').addEventListener('keyup', function(e) {
        if (e.key === 'Enter') searchData();
    });
    
    document.getElementById('regionSelect').addEventListener('change', function() {
        const region = this.value;
        if (region) {
            filterByRegion(region);
        } else {
            resetMap();
        }
    });
    
    document.getElementById('zoomIn').addEventListener('click', function() {
        map.zoomIn();
    });
    
    document.getElementById('zoomOut').addEventListener('click', function() {
        map.zoomOut();
    });
    
    document.getElementById('resetView').addEventListener('click', function() {
        map.setView([39.3999, -8.2245], 7);
    });
});

// Adicionar marcadores de regiões
function addRegionMarkers() {
    // Remover marcadores antigos
    markers.forEach(marker => map.removeLayer(marker));
    markers = [];
    
    // Adicionar marcadores para cada região
    Object.keys(regionsData).forEach(regionName => {
        const region = regionsData[regionName];
        const marker = L.circleMarker(region.cities[0].coords, {
            radius: 12,
            fillColor: region.color,
            color: '#fff',
            weight: 2,
            opacity: 1,
            fillOpacity: 0.9,
            className: 'region-marker'
        }).addTo(map);
        
        // Guardar dados da região no marcador
        marker.regionData = region;
        
        // Evento de clique
        marker.on('click', function() {
            showRegionInfo(region);
            currentRegion = region;
        });
        
        // Adicionar popup
        marker.bindPopup(`<b>${region.name}</b><br>Clique para ver detalhes`, {
            className: 'region-popup'
        });
        
        markers.push(marker);
    });
}

// Adicionar marcadores de cidades
function addCityMarkers(region) {
    region.cities.forEach(city => {
        const marker = L.circleMarker(city.coords, {
            radius: 10,
            fillColor: '#fff',
            color: region.color,
            weight: 2,
            opacity: 1,
            fillOpacity: 0.9,
            className: 'city-marker'
        }).addTo(map);
        
        // Guardar dados da cidade no marcador
        marker.cityData = city;
        
        // Evento de clique
        marker.on('click', function() {
            showCityInfo(city, region);
        });
        
        // Adicionar popup
        marker.bindPopup(`<b>${city.name}</b><br>Clique para ver detalhes`, {
            className: 'city-popup'
        });
        
        markers.push(marker);
    });
}

// Mostrar informações da região
function showRegionInfo(region) {
    const infoContent = document.getElementById('infoContent');
    const citiesList = document.getElementById('citiesList');
    const factsContent = document.getElementById('factsContent');
    const regionTitle = document.getElementById('regionTitle');
    const regionBadge = document.getElementById('regionBadge');
    
    // Atualizar título
    regionTitle.textContent = region.name;
    regionBadge.style.background = region.color;
    regionBadge.textContent = '📍';
    
    // Informações gerais
    let infoHTML = `
        <p><strong>Região:</strong> ${region.name}</p>
        <p><strong>Número de cidades principais:</strong> ${region.cities.length}</p>
        <p><strong>Características:</strong> Região do norte de Portugal conhecida por...</p>
        <img src="https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" alt="${region.name}" style="width: 100%; border-radius: 8px;">
    `;
    
    infoContent.innerHTML = infoHTML;
    
    // Lista de cidades
    let citiesHTML = '<ul>';
    region.cities.forEach(city => {
        citiesHTML += `<li onclick="showCityInfoByName('${city.name}', '${region.name}')">${city.name} (${city.population})</li>`;
    });
    citiesHTML += '</ul>';
    citiesList.innerHTML = `<h3><i class="fas fa-city"></i> Cidades Principais</h3>${citiesHTML}`;
    
    // Curiosidades
    let factsHTML = '';
    region.cities.forEach(city => {
        factsHTML += `<div class="fact-item"><strong>${city.name}:</strong> ${city.facts[0]}</div>`;
    });
    factsContent.innerHTML = factsHTML;
    
    // Adicionar marcadores de cidades
    addCityMarkers(region);
    
    // Centralizar mapa na região
    const centerCoords = region.cities[0].coords;
    map.setView(centerCoords, 9);
}

// Mostrar informações da cidade
function showCityInfo(city, region) {
    const infoContent = document.getElementById('infoContent');
    const regionTitle = document.getElementById('regionTitle');
    const regionBadge = document.getElementById('regionBadge');
    
    // Atualizar título
    regionTitle.textContent = city.name;
    regionBadge.style.background = region.color;
    regionBadge.textContent = '🏙️';
    
    // Informações da cidade
    let infoHTML = `
        <p><strong>Cidade:</strong> ${city.name}</p>
        <p><strong>População:</strong> ${city.population}</p>
        <p><strong>Região:</strong> ${region.name}</p>
        <p><strong>Curiosidades:</strong></p>
        <ul style="padding-left: 20px;">
            ${city.facts.map(fact => `<li>${fact}</li>`).join('')}
        </ul>
        <img src="https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" alt="${city.name}" style="width: 100%; border-radius: 8px; margin-top: 15px;">
    `;
    
    infoContent.innerHTML = infoHTML;
    
    // Centralizar mapa na cidade
    map.setView(city.coords, 12);
}

// Pesquisar dados
function searchData() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    if (!searchTerm) {
        alert('Por favor, insira um termo de pesquisa');
        return;
    }
    
    // Procurar por região
    for (const regionName in regionsData) {
        const region = regionsData[regionName];
        if (regionName.toLowerCase().includes(searchTerm) ||
            region.name.toLowerCase().includes(searchTerm)) {
            showRegionInfo(region);
            currentRegion = region;
            return;
        }
        
        // Procurar por cidade
        for (const city of region.cities) {
            if (city.name.toLowerCase().includes(searchTerm)) {
                showCityInfo(city, region);
                return;
            }
        }
    }
    
    // Procurar por curiosidade
    for (const regionName in regionsData) {
        const region = regionsData[regionName];
        for (const city of region.cities) {
            for (const fact of city.facts) {
                if (fact.toLowerCase().includes(searchTerm)) {
                    showCityInfo(city, region);
                    return;
                }
            }
        }
    }
    
    alert('Nenhum resultado encontrado para "' + searchTerm + '"');
}

// Mostrar cidade por nome
function showCityInfoByName(cityName, regionName) {
    const region = regionsData[regionName];
    const city = region.cities.find(c => c.name === cityName);
    if (city) {
        showCityInfo(city, region);
    }
}

// Filtrar por região
function filterByRegion(regionName) {
    const region = regionsData[regionName];
    if (region) {
        showRegionInfo(region);
        currentRegion = region;
    }
}

// Resetar mapa
function resetMap() {
    // Remover todos os marcadores
    markers.forEach(marker => map.removeLayer(marker));
    markers = [];
    
    // Adicionar apenas marcadores de regiões
    addRegionMarkers();
    
    // Resetar informações
    const infoContent = document.getElementById('infoContent');
    const citiesList = document.getElementById('citiesList');
    const factsContent = document.getElementById('factsContent');
    const regionTitle = document.getElementById('regionTitle');
    const regionBadge = document.getElementById('regionBadge');
    
    regionTitle.textContent = 'Seleciona uma Região ou Cidade';
    regionBadge.style.background = '#4facfe';
    regionBadge.textContent = '';
    
    infoContent.innerHTML = `
        <p style="text-align: center; color: #666; padding: 40px;">
            <i class="fas fa-info-circle" style="font-size: 3em; color: #4facfe; margin-bottom: 20px;"></i><br>
            Clica num ponto no mapa ou pesquisa por uma região/cidade para ver as informações
        </p>
    `;
    
    citiesList.innerHTML = '<h3><i class="fas fa-city"></i> Cidades Principais</h3><p style="color: #666;">Seleciona uma região para ver as cidades</p>';
    factsContent.innerHTML = '<h3><i class="fas fa-lightbulb"></i> Curiosidades</h3><p style="color: #666;">Seleciona uma cidade para ver curiosidades</p>';
    
    // Centralizar mapa
    map.setView([39.3999, -8.2245], 7);
}

// Função para centralizar no Porto (cidade principal)
function centerOnPorto() {
    map.setView([41.1496, -8.6112], 12);
}
