// src/__tests__/basic.test.ts
import { describe, test, expect, beforeAll } from '@jest/globals';

beforeAll(() => {
  process.env.NODE_ENV = 'development';
});

const { env } = require('../utils/env');
import { logger } from '../utils/logger';
import { CharacterSchema } from '../db/models';

describe('기본 환경 및 데이터 검증', () => {
  test('환경변수가 올바르게 로드된다', () => {
    expect(env.DISCORD_TOKEN).toBeDefined();
    expect(env.AI_API_KEY).toBeDefined();
    expect(env.DB_URL).toMatch(/^mongodb/);
  });

  test('로거가 정상적으로 생성된다', () => {
    expect(logger).toBeDefined();
    expect(typeof logger.info).toBe('function');
  });

  test('캐릭터 데이터 스키마 검증', () => {
    const valid = {
      name: 'Test',
      personality: 'Friendly',
      appearance: 'Blue hair',
      memory: [],
      figures: [],
      createdAt: new Date(),
      updatedAt: new Date()
    };
    expect(() => CharacterSchema.parse(valid)).not.toThrow();
  });
});
