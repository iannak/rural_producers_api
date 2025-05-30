import { Logger } from '@nestjs/common';
import { webcrypto } from 'crypto';
globalThis.crypto = webcrypto as any;

// Desabilitar logs durante os testes
Logger.overrideLogger(['error']);

// Aumentar timeout para testes de integração
jest.setTimeout(30000);

// Limpar mocks após cada teste
afterEach(() => {
  jest.clearAllMocks();
});
