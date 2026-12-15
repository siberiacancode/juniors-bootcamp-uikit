import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';

import { testConformance } from '../../../../tests/describe-conformance';
import { GiantButton } from './giant-button';

import styles from './giant-button.module.css';

const GIANT_BUTTON_TEST_ID = 'giant-button';

testConformance(<GiantButton>Button</GiantButton>, {
  tag: 'BUTTON',
  slot: 'giant-button',
  rootClass: styles.giant_button
});

it('Should render as default', () => {
  render(<GiantButton data-testid={GIANT_BUTTON_TEST_ID}>Button</GiantButton>);
  const giantButton = screen.getByTestId(GIANT_BUTTON_TEST_ID);

  expect(giantButton.textContent).toBe('Button');
  expect(giantButton.getAttribute('data-size')).toBe('lg');
  expect(giantButton.classList.contains(styles.giant_button)).toBeTruthy();
});
