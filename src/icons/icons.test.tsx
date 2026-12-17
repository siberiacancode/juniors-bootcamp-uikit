import { describe } from 'vitest';

import { testConformance } from '../../tests/describe-conformance';
import * as icons from './index';

Object.entries(icons).forEach(([name, Icon]) => {
  describe(name, () => {
    testConformance(<Icon />, { tag: 'svg' });
  });
});
