const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());

// --- DATASET REALISTA ---
const products = [
    { id: 1, title: "Laptop Gamer Nitro 5", description: "Potente laptop para gaming con tarjeta RTX 3060.", category: "Electronica", price: 1200, tags: ["gaming", "oferta"], date: "2023-10-01" },
    { id: 2, title: "MacBook Air M2", description: "Ligera y rápida, chip M2, 8GB RAM. Color Plata.", category: "Electronica", price: 999, tags: ["premium", "nuevo"], date: "2023-11-15" },
    { id: 3, title: "Samsung Galaxy S23 Ultra", description: "El Android definitivo con cámara de 200MP.", category: "Electronica", price: 1100, tags: ["premium", "fotografia"], date: "2023-09-10" },
    { id: 4, title: "Sony WH-1000XM5", description: "Cancelación de ruido líder, 30 horas de batería.", category: "Electronica", price: 350, tags: ["audio", "oferta"], date: "2023-12-01" },
    { id: 5, title: "Monitor LG Ultrawide", description: "Monitor curvo 34 pulgadas QHD.", category: "Electronica", price: 450, tags: ["oficina"], date: "2023-08-20" },
    { id: 10, title: "Camiseta Algodón Negra", description: "Pack de 3 camisetas básicas suaves.", category: "Ropa", price: 25, tags: ["basico", "oferta"], date: "2023-07-15" },
    { id: 11, title: "Jeans Levi's 501", description: "Pantalón de mezclilla corte recto original.", category: "Ropa", price: 60, tags: ["clasico"], date: "2023-09-20" },
    { id: 12, title: "Chamarra de Cuero", description: "Estilo motociclista, color negro.", category: "Ropa", price: 85, tags: ["moda", "invierno"], date: "2023-10-10" },
    { id: 14, title: "Sudadera Nike Tech", description: "Sudadera deportiva ligera y moderna.", category: "Ropa", price: 110, tags: ["deportivo", "premium"], date: "2023-11-20" },
    { id: 20, title: "Nike Pegasus 40", description: "Zapatillas running amortiguación reactiva.", category: "Deportes", price: 130, tags: ["running", "nuevo"], date: "2023-11-01" },
    { id: 21, title: "Mancuernas Ajustables", description: "Set de peso variable hasta 24kg.", category: "Deportes", price: 180, tags: ["fitness", "casa"], date: "2023-08-15" },
    { id: 23, title: "Balón Adidas Pro", description: "Balón oficial alta calidad.", category: "Deportes", price: 45, tags: ["futbol"], date: "2023-10-25" },
    { id: 30, title: "Cafetera Bialetti", description: "Cafetera moka italiana clásica 6 tazas.", category: "Hogar", price: 40, tags: ["cocina", "clasico"], date: "2023-10-12" },
    { id: 31, title: "Robot Roomba i3", description: "Aspiradora inteligente con mapeo.", category: "Hogar", price: 300, tags: ["limpieza", "smart"], date: "2023-11-05" },
    { id: 33, title: "Set Cuchillos Chef", description: "Acero inoxidable profesional.", category: "Hogar", price: 120, tags: ["cocina", "premium"], date: "2023-12-05" },
    { id: 45, title: "Silla Herman Miller", description: "Ergonómica tope de gama para oficina.", category: "Hogar", price: 1400, tags: ["premium", "oficina"], date: "2023-12-10" }
];

// --- ENDPOINT /api/search ---
app.get('/api/search', (req, res) => {
    let { q = '', category, min, max, tags, sort, page = 1, limit = 9 } = req.query;
    
    // Convertir tipos
    page = parseInt(page) || 1;
    limit = parseInt(limit) || 9;
    const minPrice = min ? parseFloat(min) : 0;
    const maxPrice = max ? parseFloat(max) : Infinity;

    // 1. Calcular Score y filtrar texto
    let results = products.map(p => {
        let score = 0;
        const term = q.toLowerCase().trim();
        if (term) {
            if (p.title.toLowerCase().includes(term)) score += 10;
            if (p.category.toLowerCase().includes(term)) score += 5;
            if (p.description.toLowerCase().includes(term)) score += 3;
            if (p.tags.some(t => t.includes(term))) score += 2;
        } else {
            score = 1; 
        }
        return { ...p, score };
    });

    // Eliminar los que no coinciden con la búsqueda de texto
    results = results.filter(p => p.score > 0);

    // 2. Filtros Avanzados
    if (category) results = results.filter(p => p.category === category);
    results = results.filter(p => p.price >= minPrice && p.price <= maxPrice);
    if (tags) {
        const tagsArray = tags.split(',').map(t => t.trim().toLowerCase());
        results = results.filter(p => tagsArray.some(tag => p.tags.includes(tag)));
    }

    // 3. Ordenamiento
    if (sort === 'price_asc') results.sort((a, b) => a.price - b.price);
    else if (sort === 'price_desc') results.sort((a, b) => b.price - a.price);
    else if (sort === 'newest') results.sort((a, b) => new Date(b.date) - new Date(a.date));
    else results.sort((a, b) => b.score - a.score); 

    // 4. Paginación
    const total = results.length;
    const totalPages = Math.ceil(total / limit);
    const startIndex = (page - 1) * limit;
    const paginatedResults = results.slice(startIndex, startIndex + limit);

    res.json({
        total,
        page,
        totalPages,
        items: paginatedResults
    });
});

app.listen(PORT, () => {
    console.log(`Backend LISTO corriendo en http://localhost:${PORT}`);
});