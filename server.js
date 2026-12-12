const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
const destinations = [
  { id: 1, name: 'Kyoto', country: 'Japan', region: 'Asia', category: 'Culture', image: '/images/kyoto.jpg', imageAlt: 'Traditional Kyoto pagoda surrounded by cherry blossoms', tagline: 'Where every season tells a story', rating: '4.98', days: '5–7 days', price: '$1,240', featured: true },
  { id: 2, name: 'Amalfi Coast', country: 'Italy', region: 'Europe', category: 'Coast', image: '/images/amalfi.jpg', imageAlt: 'Colorful villages climbing the Amalfi Coast above turquoise water', tagline: 'The art of doing beautifully nothing', rating: '4.96', days: '4–6 days', price: '$1,580', featured: true },
  { id: 3, name: 'Marrakech', country: 'Morocco', region: 'Africa', category: 'Culture', image: '/images/marrakech.jpg', imageAlt: 'Marrakech market illuminated with warm lantern light', tagline: 'Follow the scent of something new', rating: '4.93', days: '3–5 days', price: '$890', featured: true },
  { id: 4, name: 'Patagonia', country: 'Chile & Argentina', region: 'Americas', category: 'Nature', image: '/images/patagonia.jpg', imageAlt: 'Dramatic Patagonian mountain peaks reflected in a lake', tagline: 'A little farther from everything', rating: '4.99', days: '8–12 days', price: '$2,450', featured: true },
  { id: 5, name: 'Bali', country: 'Indonesia', region: 'Asia', category: 'Nature', image: '/images/bali.jpg', imageAlt: 'Lush green Bali rice terraces in the morning light', tagline: 'Find your own slower rhythm', rating: '4.92', days: '6–9 days', price: '$1,120', featured: false },
  { id: 6, name: 'Copenhagen', country: 'Denmark', region: 'Europe', category: 'City', image: '/images/copenhagen.jpg', imageAlt: 'Colorful historic waterfront houses in Copenhagen', tagline: 'Small moments, thoughtfully made', rating: '4.95', days: '3–4 days', price: '$1,390', featured: false }
];
app.get('/api/health', (_req, res) => res.json({ ok: true, service: 'Atlas World API' }));
app.get('/api/destinations', (req, res) => {
  const { region, q } = req.query;
  let results = destinations;
  if (region && region !== 'All') results = results.filter((item) => item.region === region);
  if (q) { const term = q.toLowerCase(); results = results.filter((item) => `${item.name} ${item.country} ${item.category}`.toLowerCase().includes(term)); }
  res.json(results);
});
app.get('/api/destinations/:id', (req, res) => {
  const destination = destinations.find((item) => item.id === Number(req.params.id));
  if (!destination) return res.status(404).json({ error: 'Destination not found' });
  res.json(destination);
});
app.get('*', (_req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));
app.listen(PORT, () => console.log(`Atlas World is ready at http://localhost:${PORT}`));

