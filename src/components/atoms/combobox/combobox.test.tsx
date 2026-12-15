import { render, screen, within } from '@testing-library/react';
import { expect, it } from 'vitest';

import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxInput
} from './combobox';

import styles from './combobox.module.css';

it('applies the input size to both the group and the field', () => {
  render(
    <Combobox>
      <ComboboxInput aria-label='Tech stack' size='lg' />
    </Combobox>
  );
  const input = screen.getByRole('combobox');
  expect(input).toHaveClass(styles.input);
  expect(input).toHaveAttribute('data-size', 'lg');
  expect(input.closest('[data-slot="combobox-input-group"]')).toHaveAttribute('data-size', 'lg');
});

it('shows only the trigger by default for a filled field', () => {
  render(
    <Combobox defaultValue='React'>
      <ComboboxInput aria-label='Tech stack' />
    </Combobox>
  );
  expect(screen.getByRole('button')).toHaveAccessibleName();
  expect(screen.getByRole('button')).toHaveClass(styles.trigger);
});

it('can show the clear button without the trigger', () => {
  render(
    <Combobox defaultValue='React'>
      <ComboboxInput showClear aria-label='Tech stack' showTrigger={false} />
    </Combobox>
  );
  expect(screen.getByRole('button')).toHaveAccessibleName();
  expect(screen.getByRole('button')).toHaveClass(styles.clear);
});

it('allows hiding the remove button on individual chips', () => {
  render(
    <Combobox multiple defaultValue={['React', 'Vue']}>
      <ComboboxChips>
        <ComboboxChip data-testid='removable'>React</ComboboxChip>
        <ComboboxChip data-testid='fixed' showRemove={false}>
          Vue
        </ComboboxChip>
        <ComboboxChipsInput aria-label='Tech stack' />
      </ComboboxChips>
    </Combobox>
  );
  const remove = within(screen.getByTestId('removable')).getByRole('button');
  expect(remove).toHaveAccessibleName();
  expect(remove).toHaveAttribute('data-variant', 'ghost');
  expect(remove).toHaveAttribute('data-size', 'sm');
  expect(within(screen.getByTestId('fixed')).queryByRole('button')).toBeNull();
});
