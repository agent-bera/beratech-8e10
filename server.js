const express = require('express');
const path = require('path');
const store = require('./lib/store');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const users = store.collection('users');
const products = store.collection('products');
const enquiries = store.collection('enquiries');

const SEED_USERS = [
  { fullName: 'Bruce Bera', email: 'bruce@beratech.com', password: 'password123' },
  { fullName: 'Alice Kimani', email: 'alice@beratech.com', password: 'password456' },
  { fullName: 'Bob Ochieng', email: 'bob@beratech.com', password: 'password789' }
];

const SEED_PRODUCTS = [
  { name: 'BeraERP', description: 'Enterprise resource planning software', price: 500000, category: 'Enterprise' },
  { name: 'BeraPOS', description: 'Point of sale system for retail', price: 150000, category: 'Retail' },
  { name: 'BeraCRM', description: 'Customer relationship management tool', price: 200000, category: 'CRM' }
];

const SEED_ENQUIRIES = [
  { name: 'John Mwangi', email: 'john@example.com', message: 'Interested in BeraERP demo' },
  { name: 'Jane Wanjiku', email: 'jane@example.com', message: 'Please send pricing for BeraPOS' },
  { name: 'Peter Kamau', email: 'peter@example.com', message: 'Need custom CRM solution' }
];

async function start() {
  await users.init(SEED_USERS);
  await products.init(SEED_PRODUCTS);
  await enquiries.init(SEED_ENQUIRIES);

  app.get('/api/health', async (req, res) => {
    try {
      res.json({ ok: true });
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.get('/api/users', async (req, res) => {
    try {
      const list = await users.list();
      const safeList = list.map(user => {
        const { password, ...safe } = user;
        return safe;
      });
      res.json(safeList);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.post('/api/users', async (req, res) => {
    try {
      const { fullName, email, password } = req.body;
      const created = await users.create({ fullName, email, password });
      const { password: _, ...userWithoutPassword } = created;
      res.status(201).json(userWithoutPassword);
    } catch (e) {
      res.status(400).json({ error: 'Bad Request or Duplicate email' });
    }
  });

  app.get('/api/users/:id', async (req, res) => {
    try {
      const id = Number(req.params.id);
      const user = await users.get(id);
      if (!user) {
        res.status(404).json({ error: 'User not found' });
        return;
      }
      const { password, ...safe } = user;
      res.json(safe);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.put('/api/users/:id', async (req, res) => {
    try {
      const id = Number(req.params.id);
      const { fullName, email, password } = req.body;
      const updated = await users.update(id, { fullName, email, password });
      if (!updated) {
        res.status(404).json({ error: 'User not found' });
        return;
      }
      const { password: _, ...safe } = updated;
      res.json(safe);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.delete('/api/users/:id', async (req, res) => {
    try {
      const id = Number(req.params.id);
      const removed = await users.remove(id);
      if (!removed) {
        res.status(404).json({ error: 'User not found' });
        return;
      }
      res.status(204).send();
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.post('/api/login', async (req, res) => {
    try {
      const { email, password } = req.body;
      const allUsers = await users.list();
      const foundUser = allUsers.find(u => u.email === email && u.password === password);
      if (!foundUser) {
        res.status(401).json({ error: 'Incorrect email or password' });
        return;
      }
      const { password: _, ...userWithoutPassword } = foundUser;
      res.json(userWithoutPassword);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.get('/api/products', async (req, res) => {
    try {
      const list = await products.list();
      res.json(list);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.post('/api/products', async (req, res) => {
    try {
      const { name, description, price, category } = req.body;
      const created = await products.create({ name, description, price, category });
      res.status(201).json(created);
    } catch (e) {
      res.status(400).json({ error: 'Bad Request or Duplicate name' });
    }
  });

  app.get('/api/products/:id', async (req, res) => {
    try {
      const id = Number(req.params.id);
      const product = await products.get(id);
      if (!product) {
        res.status(404).json({ error: 'Product not found' });
        return;
      }
      res.json(product);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.put('/api/products/:id', async (req, res) => {
    try {
      const id = Number(req.params.id);
      const { name, description, price, category } = req.body;
      const updated = await products.update(id, { name, description, price, category });
      if (!updated) {
        res.status(404).json({ error: 'Product not found' });
        return;
      }
      res.json(updated);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.delete('/api/products/:id', async (req, res) => {
    try {
      const id = Number(req.params.id);
      const removed = await products.remove(id);
      if (!removed) {
        res.status(404).json({ error: 'Product not found' });
        return;
      }
      res.status(204).send();
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.get('/api/enquiries', async (req, res) => {
    try {
      const list = await enquiries.list();
      res.json(list);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.post('/api/enquiries', async (req, res) => {
    try {
      const { name, email, message } = req.body;
      const created = await enquiries.create({ name, email, message });
      res.status(201).json(created);
    } catch (e) {
      res.status(400).json({ error: 'Bad Request or Duplicate name email combination' });
    }
  });

  app.get('/api/*', (req, res) => {
    res.status(404).json({ error: 'Resource not found' });
  });

  app.post('/api/*', (req, res) => {
    res.status(404).json({ error: 'Resource not found' });
  });

  app.put('/api/*', (req, res) => {
    res.status(404).json({ error: 'Resource not found' });
  });

  app.delete('/api/*', (req, res) => {
    res.status(404).json({ error: 'Resource not found' });
  });

  app.use((err, req, res, _next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Internal Server Error' });
  });

  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
  });
}

start().catch(e => {
  console.error('[start error]', e);
});

process.on('unhandledRejection', (e) => { console.error('[unhandledRejection]', e && e.message); });