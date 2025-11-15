import request from 'supertest';
import app from '../index';

describe('Health Check', () => {
  it('should return health status', async () => {
    const response = await request(app).get('/api/health').expect(200);

    expect(response.body).toHaveProperty('status', 'ok');
    expect(response.body).toHaveProperty('timestamp');
    expect(response.body).toHaveProperty('uptime');
  });

  it('should return API info', async () => {
    const response = await request(app).get('/api').expect(200);

    expect(response.body).toHaveProperty(
      'message',
      'PromptToImage API is running'
    );
    expect(response.body).toHaveProperty('version', '1.0.0');
  });
});
