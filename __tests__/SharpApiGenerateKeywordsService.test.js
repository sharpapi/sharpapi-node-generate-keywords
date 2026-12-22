const { SharpApiGenerateKeywordsService } = require('../src');
const { version } = require('../package.json');

const STATUS_URL = 'https://sharpapi.com/api/v1/content/keywords/job/status/abc';

describe('SharpApiGenerateKeywordsService', () => {
  let service;
  let makeRequest;

  beforeEach(() => {
    service = new SharpApiGenerateKeywordsService('test-api-key');
    makeRequest = jest.spyOn(service, 'makeRequest').mockResolvedValue({ data: { status_url: STATUS_URL } });
  });

  test('posts only the content to /content/keywords and returns the status URL', async () => {
    const statusUrl = await service.generateKeywords('Electric cars are getting cheaper.');

    expect(makeRequest).toHaveBeenCalledWith('POST', '/content/keywords', { content: 'Electric cars are getting cheaper.' });
    expect(statusUrl).toBe(STATUS_URL);
  });

  test('sends the optional parameters under their API field names', async () => {
    await service.generateKeywords('Electric cars are getting cheaper.', 'German', 5, 'neutral', 'Focus on brands.');

    expect(makeRequest).toHaveBeenCalledWith('POST', '/content/keywords', {
      content: 'Electric cars are getting cheaper.',
      language: 'German',
      max_quantity: 5,
      voice_tone: 'neutral',
      context: 'Focus on brands.',
    });
  });

  test('sends the package version in the User-Agent', () => {
    expect(service.userAgent).toBe(`@sharpapi/sharpapi-node-generate-keywords/${version}`);
  });
});
