const request = require('supertest');
const app = require('../src/app');
const userStore = require('../src/models/userStore');

describe('User Management REST API', () => {
  beforeEach(() => {
    userStore.reset();
  });

  describe('GET /health', () => {
    it('should return 200 OK with status UP', async () => {
      const res = await request(app).get('/health');
      expect(res.statusCode).toEqual(200);
      expect(res.body.status).toEqual('UP');
      expect(res.body).toHaveProperty('uptime');
    });
  });

  describe('GET /api/users', () => {
    it('should return all seed users', async () => {
      const res = await request(app).get('/api/users');
      expect(res.statusCode).toEqual(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.length).toBeGreaterThanOrEqual(3);
    });

    it('should filter users by search query', async () => {
      const res = await request(app).get('/api/users?search=alice');
      expect(res.statusCode).toEqual(200);
      expect(res.body.data.length).toBe(1);
      expect(res.body.data[0].name).toContain('Alice');
    });

    it('should paginate users list', async () => {
      const res = await request(app).get('/api/users?page=1&limit=2');
      expect(res.statusCode).toEqual(200);
      expect(res.body.data.length).toBe(2);
      expect(res.body.page).toBe(1);
      expect(res.body.totalPages).toBeGreaterThanOrEqual(2);
    });
  });

  describe('GET /api/users/:id', () => {
    it('should return a user by valid ID', async () => {
      const res = await request(app).get('/api/users/u-101');
      expect(res.statusCode).toEqual(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.name).toEqual('Alice Smith');
    });

    it('should return 404 for non-existent user ID', async () => {
      const res = await request(app).get('/api/users/non-existent-id');
      expect(res.statusCode).toEqual(404);
      expect(res.body.success).toBe(false);
      expect(res.body.error).toEqual('Not Found');
    });
  });

  describe('POST /api/users', () => {
    it('should create a new user with valid data', async () => {
      const newUser = {
        name: 'Eva Green',
        email: 'eva.green@example.com',
        age: 30
      };

      const res = await request(app)
        .post('/api/users')
        .send(newUser);

      expect(res.statusCode).toEqual(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveProperty('id');
      expect(res.body.data.name).toEqual('Eva Green');
      expect(res.body.data.email).toEqual('eva.green@example.com');
      expect(res.body.data.age).toEqual(30);
    });

    it('should return 400 validation error if required fields are missing', async () => {
      const res = await request(app)
        .post('/api/users')
        .send({ name: 'Eva' });

      expect(res.statusCode).toEqual(400);
      expect(res.body.success).toBe(false);
      expect(res.body.error).toEqual('Validation Error');
    });

    it('should return 400 validation error for invalid email format', async () => {
      const res = await request(app)
        .post('/api/users')
        .send({ name: 'Eva Green', email: 'invalid-email', age: 25 });

      expect(res.statusCode).toEqual(400);
      expect(res.body.error).toEqual('Validation Error');
    });

    it('should return 400 validation error for duplicate email', async () => {
      const res = await request(app)
        .post('/api/users')
        .send({ name: 'Duplicate User', email: 'alice.smith@example.com', age: 25 });

      expect(res.statusCode).toEqual(400);
      expect(res.body.error).toEqual('Validation Error');
    });
  });

  describe('PUT /api/users/:id', () => {
    it('should perform full update on an existing user', async () => {
      const updatedData = {
        name: 'Alice Smith Updated',
        email: 'alice.new@example.com',
        age: 29
      };

      const res = await request(app)
        .put('/api/users/u-101')
        .send(updatedData);

      expect(res.statusCode).toEqual(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.name).toEqual('Alice Smith Updated');
      expect(res.body.data.email).toEqual('alice.new@example.com');
      expect(res.body.data.age).toEqual(29);
    });

    it('should return 404 if updating non-existent user ID', async () => {
      const res = await request(app)
        .put('/api/users/u-999')
        .send({ name: 'Ghost', email: 'ghost@example.com', age: 40 });

      expect(res.statusCode).toEqual(404);
    });
  });

  describe('PATCH /api/users/:id', () => {
    it('should perform partial update on user fields', async () => {
      const res = await request(app)
        .patch('/api/users/u-102')
        .send({ age: 35 });

      expect(res.statusCode).toEqual(200);
      expect(res.body.data.age).toEqual(35);
      expect(res.body.data.name).toEqual('Bob Johnson');
    });

    it('should return 400 if no fields are provided for patch', async () => {
      const res = await request(app)
        .patch('/api/users/u-102')
        .send({});

      expect(res.statusCode).toEqual(400);
    });
  });

  describe('DELETE /api/users/:id', () => {
    it('should delete a user by ID', async () => {
      const res = await request(app).delete('/api/users/u-103');
      expect(res.statusCode).toEqual(200);
      expect(res.body.success).toBe(true);

      const checkRes = await request(app).get('/api/users/u-103');
      expect(checkRes.statusCode).toEqual(404);
    });

    it('should return 404 when deleting non-existent ID', async () => {
      const res = await request(app).delete('/api/users/non-existent');
      expect(res.statusCode).toEqual(404);
    });
  });
});
