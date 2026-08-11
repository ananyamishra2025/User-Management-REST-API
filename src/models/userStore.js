const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const DATA_FILE = path.join(__dirname, '../../data/users.json');

// Default initial users if data file doesn't exist
const DEFAULT_SEED_USERS = [
  {
    id: "u-101",
    name: "Alice Smith",
    email: "alice.smith@example.com",
    age: 28,
    createdAt: "2026-08-01T10:00:00.000Z",
    updatedAt: "2026-08-01T10:00:00.000Z"
  },
  {
    id: "u-102",
    name: "Bob Johnson",
    email: "bob.johnson@example.com",
    age: 34,
    createdAt: "2026-08-02T11:30:00.000Z",
    updatedAt: "2026-08-02T11:30:00.000Z"
  },
  {
    id: "u-103",
    name: "Charlie Davis",
    email: "charlie.davis@example.com",
    age: 22,
    createdAt: "2026-08-03T14:15:00.000Z",
    updatedAt: "2026-08-03T14:15:00.000Z"
  }
];

class UserStore {
  constructor() {
    this.users = [];
    this.loadData();
  }

  loadData() {
    try {
      if (fs.existsSync(DATA_FILE)) {
        const fileContent = fs.readFileSync(DATA_FILE, 'utf-8');
        this.users = JSON.parse(fileContent);
      } else {
        this.users = [...DEFAULT_SEED_USERS];
        this.saveData();
      }
    } catch (err) {
      console.error('Error loading users data file, initializing seed defaults:', err.message);
      this.users = [...DEFAULT_SEED_USERS];
    }
  }

  saveData() {
    try {
      const dir = path.dirname(DATA_FILE);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(DATA_FILE, JSON.stringify(this.users, null, 2), 'utf-8');
    } catch (err) {
      console.error('Error saving users data file:', err.message);
    }
  }

  getAll({ search, sortBy = 'createdAt', order = 'asc', page, limit } = {}) {
    let result = [...this.users];

    // Filter / Search by name or email
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(u => 
        u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
      );
    }

    // Sort by field
    if (['name', 'email', 'age', 'createdAt'].includes(sortBy)) {
      result.sort((a, b) => {
        let valA = a[sortBy];
        let valB = b[sortBy];
        if (typeof valA === 'string') valA = valA.toLowerCase();
        if (typeof valB === 'string') valB = valB.toLowerCase();

        if (valA < valB) return order === 'desc' ? 1 : -1;
        if (valA > valB) return order === 'desc' ? -1 : 1;
        return 0;
      });
    }

    const total = result.length;

    // Pagination
    if (page && limit) {
      const pageNum = parseInt(page, 10) || 1;
      const limitNum = parseInt(limit, 10) || 10;
      const startIndex = (pageNum - 1) * limitNum;
      result = result.slice(startIndex, startIndex + limitNum);
      return {
        users: result,
        total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(total / limitNum)
      };
    }

    return { users: result, total };
  }

  getById(id) {
    return this.users.find(u => u.id === id) || null;
  }

  getByEmail(email) {
    if (!email) return null;
    return this.users.find(u => u.email.toLowerCase() === email.trim().toLowerCase()) || null;
  }

  create({ name, email, age }) {
    const now = new Date().toISOString();
    const newUser = {
      id: uuidv4(),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      age: parseInt(age, 10),
      createdAt: now,
      updatedAt: now
    };

    this.users.push(newUser);
    this.saveData();
    return newUser;
  }

  update(id, { name, email, age }) {
    const userIndex = this.users.findIndex(u => u.id === id);
    if (userIndex === -1) return null;

    const existingUser = this.users[userIndex];
    const updatedUser = {
      ...existingUser,
      ...(name !== undefined && { name: name.trim() }),
      ...(email !== undefined && { email: email.trim().toLowerCase() }),
      ...(age !== undefined && { age: parseInt(age, 10) }),
      updatedAt: new Date().toISOString()
    };

    this.users[userIndex] = updatedUser;
    this.saveData();
    return updatedUser;
  }

  delete(id) {
    const userIndex = this.users.findIndex(u => u.id === id);
    if (userIndex === -1) return false;

    this.users.splice(userIndex, 1);
    this.saveData();
    return true;
  }

  reset() {
    this.users = JSON.parse(JSON.stringify(DEFAULT_SEED_USERS));
    this.saveData();
    return this.users;
  }
}

module.exports = new UserStore();
