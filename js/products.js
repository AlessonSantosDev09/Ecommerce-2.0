// Configuração dos produtos do e-commerce
const products = [
    {
        id: 1,
        name: "Kit Microfone Sem Fio Profissional",
        price: 100.00,
        category: "Eletrônicos",
        image: "images/microfone.jpg",
        description: "Sistema de microfone sem fio com receptor e dois bastões de mão. Ideal para eventos e apresentações."
    },
    {
        id: 2,
        name: "Relógio Inteligente Infantil com GPS",
        price: 50.00,
        category: "Eletrônicos",
        image: "images/smartwatch-infantil.jpg",
        description: "Relógio com rastreamento em tempo real, chamadas de voz e botão SOS para segurança das crianças."
    },
    {
        id: 3,
        name: "Papel de Parede Vinílico Mármore",
        price: 50.00,
        category: "Decoração",
        image: "images/papel-marmore.jpg",
        description: "4 Rolos de adesivo impermeável com acabamento brilhante em mármore para pias e bancadas."
    },

    {
        id: 11,
        name: "Berço Portátil Premium 6 em 1",
        price: 300.00,
        category: "Móveis",
        image: "images/berco-portatil.jpg",
        description: "Berço totalmente atualizado com kit completo: inclui colchão, mosquiteiro, cesto de armazenamento, trocador de fraldas, travesseiro e esteira de bambu."
    },
    {
        id: 4,
        name: "Escova Elétrica de Limpeza 9 em 1",
        price: 40.00,
        category: "Utensílios",
        image: "images/escova-eletrica.jpg",
        description: "Mop elétrico multifuncional com 9 cabeças intercambiáveis para limpeza pesada e delicada."
    },
    {
        id: 5,
        name: "Caixa de Som Bluetooth RGB Kapbom",
        price: 60.00,
        category: "Eletrônicos",
        image: "images/caixa-som.jpg",
        description: "Som potente de 30W com luzes LED coloridas e resistência à água."
    },
    {
        id: 6,
        name: "Tablet Android 14 Pro Kit Completo",
        price: 500.00,
        category: "Eletrônicos",
        image: "images/tablet-kit.jpg",
        description: "Tablet de 512GB com teclado bluetooth, mouse, caneta touch e capa protetora inclusos."
    },
    {
        id: 7,
        name: "Kit Segurança CCTV 4 Câmeras FullSec",
        price: 450.00,
        category: "Segurança",
        image: "images/kit-cctv.jpg",
        description: "Sistema completo de monitoramento com DVR, HD de 500GB e 4 câmeras infravermelho."
    },
    {
        id: 8,
        name: "Projetor Portátil 4K Smart Wi-Fi",
        price: 50.00,
        category: "Eletrônicos",
        image: "images/projetor.jpg",
        description: "Projetor com Android nativo, Netflix e YouTube. Projeta até 130 polegadas com rotação 180°."
    },
    {
        id: 13,
        name: "Guarda-Roupa Casal de Tecido (1,30m)",
        price: 50.00,
        category: "Móveis",
        image: "images/guarda-roupa-130.jpg",
        description: "Armário organizador portátil com medidas de 1,30m x 1,75m x 45cm. Disponível nas cores Vinho, Marrom, Cinza, Azul e Preto."
    },
    {
        id: 9,
        name: "Barbeador Elétrico 5 em 1 Multifuncional",
        price: 60.00,
        category: "Beleza",
        image: "images/barbeador.jpg",
        description: "Aparelho de barbear rotativo com acessórios para nariz, limpeza facial e corte de cabelo."
    },
    {
        id: 14,
        name: "Câmera de Segurança Solar Wi-Fi IP65",
        price: 100.00,
        category: "Segurança",
        image: "images/camera-solar.jpg",
        description: "Câmera inteligente com painel solar, detecção de movimento, áudio bidirecional e visão noturna. Totalmente resistente à chuva (IP65) e controlada via App V3."
    },
    {
        id: 12,
        name: "Parafusadeira e Furadeira Impacto 48V",
        price: 100.00,
        category: "Ferramentas",
        image: "images/parafusadeira-48v.jpg",
        description: "Kit completo com maleta rígida, duas baterias de 48V e conjunto de bits e brocas. Ideal para trabalhos pesados e domésticos."
    },
    {
        id: 10,
        name: "Roupeiro de Tecido Casal Duplo",
        price: 70.00,
        category: "Móveis",
        image: "images/roupeiro.jpg",
        description: "Armário organizador dobrável de grandes dimensões (1,67m x 1,70m) disponível em várias cores."
    }
];
// Função para obter todos os produtos
function getAllProducts() {
    return products;
}

// Função para obter produto por ID
function getProductById(id) {
    return products.find(product => product.id === id);
}

// Função para filtrar produtos por categoria
function getProductsByCategory(category) {
    return products.filter(product => product.category === category);
}

// Função para buscar produtos por nome
function searchProducts(query) {
    return products.filter(product => 
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase())
    );
}

