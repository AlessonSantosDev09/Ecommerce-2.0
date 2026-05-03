# Site E-commerce - HEMILLY E-COMMERCE

## Descrição
Site de e-commerce completo desenvolvido em HTML, CSS e JavaScript vanilla com sistema de carrinho de compras funcional e design responsivo moderno.

## Produtos Disponíveis
1. **Jaqueta Masculina Preta** - R$ 50,00
2. **Jaqueta Feminina Preta** - R$ 50,00
3. **Tesoura Profissional** - R$ 40,00
4. **Depilador Kemei 3 em 1** - R$ 80,00
5. **Chapinha 2 em 1 - Alisa e Enrola** - R$ 20,00
6. **Furadeira Elétrica com Kit** - R$ 100,00

## Funcionalidades Principais

### 🛒 Sistema de Carrinho
- Adicionar produtos ao carrinho
- Controle de quantidade (aumentar/diminuir)
- Remover itens individuais
- Limpar carrinho completo
- Cálculo automático de subtotal, frete e total
- Frete grátis para compras acima de R$ 100
- Persistência no localStorage (carrinho mantido entre sessões)
- Modal interativo com animações

### 🔍 Sistema de Busca e Filtros
- Busca em tempo real por nome, descrição ou categoria
- Filtros por categoria:
  - Todos os produtos
  - Roupas Masculinas
  - Roupas Femininas
  - Utensílios
  - Beleza e Cuidados
  - Ferramentas

### 📱 Design Responsivo
- Layout adaptável para desktop, tablet e mobile
- Menu hambúrguer para dispositivos móveis
- Grid de produtos responsivo
- Imagens otimizadas

### 🎨 Interface Moderna
- Design com gradientes e cores modernas
- Animações suaves e transições
- Efeitos hover nos produtos
- Notificações toast para feedback
- Avaliações com estrelas
- Cards de produtos com sombras e efeitos

### 📋 Detalhes dos Produtos
- Modal com informações completas
- Seleção de tamanhos (para roupas)
- Seleção de cores
- Controle de quantidade
- Avaliações e reviews

## Estrutura de Arquivos

```
ecommerce-site/
├── index.html          # Página principal
├── css/
│   └── styles.css      # Estilos CSS responsivos
├── js/
│   ├── products.js     # Configuração dos produtos
│   ├── cart.js         # Sistema de carrinho
│   └── main.js         # Lógica principal da aplicação
├── images/             # Imagens dos produtos
│   ├── JaquetaMasculino.jpeg
│   ├── JaquetaFeminina.jpeg
│   ├── Tesoura.png
│   ├── DepiladordePelos.jpeg
│   ├── Chapinha.jpeg
│   └── Furadeira.jpeg
└── README.md           # Esta documentação
```

## Como Usar

1. **Abrir o Site**: Abra o arquivo `index.html` em qualquer navegador moderno
2. **Navegar**: Use os filtros ou busca para encontrar produtos
3. **Adicionar ao Carrinho**: Clique em "Adicionar" ou use o modal de detalhes
4. **Gerenciar Carrinho**: Clique no ícone do carrinho para ver, editar ou finalizar
5. **Finalizar Compra**: Use o botão "Finalizar Compra" no carrinho

## Tecnologias Utilizadas
- **HTML5**: Estrutura semântica
- **CSS3**: Estilos modernos com Flexbox e Grid
- **JavaScript ES6+**: Funcionalidades interativas
- **Font Awesome**: Ícones
- **Google Fonts**: Tipografia (Inter)

## Funcionalidades Técnicas
- **Classes ES6**: Organização orientada a objetos
- **LocalStorage**: Persistência de dados
- **Event Delegation**: Gerenciamento eficiente de eventos
- **Responsive Design**: Media queries para diferentes telas
- **Modular Code**: Separação de responsabilidades

## Compatibilidade
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Personalização
Para adicionar novos produtos, edite o arquivo `js/products.js` seguindo a estrutura existente. Para modificar estilos, edite `css/styles.css`.

---

**Desenvolvido com ❤️ usando JavaScript vanilla**

