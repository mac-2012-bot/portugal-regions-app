# Portugal por Regiões - Mapa Interativo

Uma aplicação web interativa que apresenta um mapa de Portugal dividido por regiões, com cidades principais e curiosidades de cada cidade.

## 🌍 Funcionalidades

✅ **Mapa interativo** com Leaflet.js
✅ **7 regiões** de Portugal (Norte, Centro, Lisboa e Vale do Tejo, Alentejo, Algarve, Madeira, Açores)
✅ **Cidades principais** de cada região com população
✅ **Curiosidades** detalhadas sobre cada cidade
✅ **Pesquisa avançada** por região, cidade ou curiosidade
✅ **Filtro por região** para navegação rápida
✅ **Design responsivo** para mobile e desktop
✅ **Imagens ilustrativas** de cada região
✅ **Controles de zoom** para melhor navegação
✅ **Marcadores visuais** coloridos por região

## 📱 Como usar

1. **Abrir a aplicação**: Abre o ficheiro `index.html` num navegador web
2. **Explorar o mapa**: Clica nos marcadores de regiões ou cidades
3. **Pesquisar**: Usa a caixa de pesquisa para encontrar regiões, cidades ou curiosidades
4. **Filtrar**: Usa o dropdown para filtrar por região específica
5. **Ver detalhes**: Clica numa cidade para ver todas as curiosidades
6. **Navegar**: Usa os controlos de zoom para explorar melhor

## 🗺️ Regiões e Cidades Incluídas

### Norte
- Porto (237 mil)
- Braga (193 mil)
- Viana do Castelo (36 mil)
- Guimarães (158 mil)
- Vila Real (50 mil)

### Centro
- Coimbra (143 mil)
- Aveiro (80 mil)
- Leiria (128 mil)
- Viseu (99 mil)
- Castelo Branco (56 mil)

### Lisboa e Vale do Tejo
- Lisboa (545 mil)
- Sintra (38 mil)
- Setúbal (118 mil)
- Cascais (214 mil)
- Évora (53 mil)

### Alentejo
- Évora (53 mil)
- Beja (35 mil)
- Portalegre (23 mil)
- Sines (14 mil)
- Mértola (7 mil)

### Algarve
- Faro (68 mil)
- Lagos (31 mil)
- Portimão (55 mil)
- Tavira (26 mil)
- Albufeira (44 mil)

### Madeira
- Funchal (112 mil)
- Câmara de Lobos (35 mil)
- Santa Cruz (29 mil)
- Porto Santo (5 mil)

### Açores
- Ponta Delgada (68 mil)
- Angra do Heroísmo (35 mil)
- Horta (15 mil)
- Pico (14 mil)
- Terceira (56 mil)

## 🛠️ Tecnologias Utilizadas

- **HTML5** - Estrutura da aplicação
- **CSS3** - Estilos e design responsivo
- **JavaScript** - Lógica e interatividade
- **Leaflet.js** - Mapa interativo
- **OpenStreetMap** - Base de mapas
- **Font Awesome** - Ícones

## 📁 Estrutura do Projeto

```
portugal-regions-app/
├── index.html          # Página principal
├── styles.css          # Estilos CSS
├── script.js           # Lógica JavaScript
└── README.md           # Documentação
```

## 🚀 Como Executar Localmente

### Opção 1: Abrir diretamente
Basta abrir o ficheiro `index.html` num navegador web moderno.

### Opção 2: Usar um servidor local
Se preferires usar um servidor local (recomendado para melhor funcionamento):

```bash
# Com Python 3
python3 -m http.server 8000

# Com Node.js (http-server)
npx http-server -p 8000

# Depois acede a http://localhost:8000
```

## 🎨 Personalização

Podes facilmente modificar:
- **Cidades e dados**: Edita o ficheiro `script.js` e altera o objeto `regionsData`
- **Estilos**: Modifica o `styles.css` para mudar cores, fontes e layout
- **Imagens**: Substitui as imagens de exemplo por imagens reais das regiões
- **Funcionalidades**: Adiciona mais interatividade conforme necessário

## 📊 Dados

Os dados incluem:
- População aproximada das cidades
- 5 curiosidades por cidade
- Coordenadas geográficas para posicionamento no mapa
- Informações históricas e culturais

## 🔧 Melhorias Futuras

- Adicionar mais cidades e curiosidades
- Implementar sistema de favoritos
- Adicionar galeria de imagens por região
- Implementar modo escuro
- Adicionar informações turísticas
- Criar versão em inglês

## 📄 Licença

Este projeto é open source e pode ser usado livremente.

---

**Desenvolvido com ❤️ por MacBot** 🤖

# PortugalRegionsApp #PortugalMap #InteractiveMap #WebApp