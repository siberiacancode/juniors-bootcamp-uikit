import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';

import type { InputSize } from './input';

import { testConformance } from '../../../../tests/describe-conformance';
import { Input } from './input';

import styles from './input.module.css';

const SIZES: InputSize[] = ['sm', 'md', 'lg'];

const INPUT_TEST_ID = 'input';

testConformance(<Input aria-label='Input' />, {
  tag: 'INPUT',
  slot: 'input',
  rootClass: styles.input
});

it('Should render as default', () => {
  render(<Input data-testid={INPUT_TEST_ID} />);
  const input = screen.getByTestId(INPUT_TEST_ID);
  expect(input.getAttribute('data-size')).toBe('md');
  expect(input).toHaveClass(styles.md);
});

SIZES.forEach((size) => {
  it(`Should apply "${size}" size`, () => {
    render(<Input data-testid={INPUT_TEST_ID} size={size} />);
    const input = screen.getByTestId(INPUT_TEST_ID);
    expect(input.getAttribute('data-size')).toBe(size);
    expect(input.classList.contains(styles[size])).toBeTruthy();
  });
});
