import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';

import type { ButtonSize, ButtonVariant } from './button';

import { testConformance } from '../../../../tests/describe-conformance';
import { Button, buttonVariants } from './button';

import styles from './button.module.css';

const VARIANTS: ButtonVariant[] = ['primary', 'secondary', 'outline', 'ghost', 'link'];
const SIZES: ButtonSize[] = ['sm', 'md', 'lg'];

const BUTTON_TEST_ID = 'button';

testConformance(<Button>Button</Button>, {
  tag: 'BUTTON',
  slot: 'button',
  rootClass: styles.button
});

it('Should expose the default classes through buttonVariants', () => {
  const classes = buttonVariants().split(' ');
  expect(classes).toEqual(expect.arrayContaining([styles.button, styles.primary, styles.md]));
});

it('Should render as default', () => {
  render(<Button data-testid={BUTTON_TEST_ID} />);
  const button = screen.getByTestId(BUTTON_TEST_ID);
  expect(button.getAttribute('data-variant')).toBe('primary');
  expect(button.getAttribute('data-size')).toBe('md');
  expect(button.classList.contains(styles.primary)).toBeTruthy();
  expect(button.classList.contains(styles.md)).toBeTruthy();
});

VARIANTS.forEach((variant) => {
  it(`Should apply "${variant}" variant`, () => {
    render(<Button data-testid={BUTTON_TEST_ID} variant={variant} />);
    const button = screen.getByTestId(BUTTON_TEST_ID);
    expect(button.getAttribute('data-variant')).toBe(variant);
    expect(button.classList.contains(styles[variant])).toBeTruthy();
  });
});

SIZES.forEach((size) => {
  it(`Should apply "${size}" size`, () => {
    render(<Button data-testid={BUTTON_TEST_ID} size={size} />);
    const button = screen.getByTestId(BUTTON_TEST_ID);
    expect(button.getAttribute('data-size')).toBe(size);
    expect(button.classList.contains(styles[size])).toBeTruthy();
  });
});
