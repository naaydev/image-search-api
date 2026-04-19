const express = require('express');
const app = express();
app.use(express.json());

const images = {
    nature: ['https://images.unsplash.com/nature1.jpg', 'https://images.unsplash.com/nature2.jpg'],
    city: ['https://images.unsplash.com/city1.jpg', 'https://images.unsplash.com/city2.jpg'],
    animal: ['https://images.unsplash.com/animal1.jpg', 'https://images.unsplash.com/animal2.jpg']
};

app.get('/api/images/:category', (req, res) => {
    const category = req.params.category.toLowerCase();
    const imgs = images[category];
    if (!imgs) return res.status(404).json({ error: 'Category not found', categories: Object.keys(images) });
    res.json({ category, images: imgs });
});

app.get('/api/images', (req, res) => res.json(Object.keys(images).map(c => ({ category: c, count: images[c].length })));

const PORT = 3000;
app.listen(PORT, () => console.log(`Image Search API on port ${PORT}`));
module.exports = app;