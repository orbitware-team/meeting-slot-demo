import '@testing-library/jest-dom';
import { clearTimeOverride } from '../shared/time/nowUtils';

// Clear time override before each test
import { beforeEach } from 'vitest';

beforeEach(() => {
  clearTimeOverride();
});
