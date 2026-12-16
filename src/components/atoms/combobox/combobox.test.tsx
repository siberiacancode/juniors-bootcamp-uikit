import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';

import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList
} from './combobox';

import styles from './combobox.module.css';

const CONTENT_TEST_ID = 'combobox-content';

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

describe('Combobox a11y', () => {
  it('Should have no accessibility violations', async () => {
    const { container } = render(
      <Combobox defaultOpen>
        <ComboboxInput aria-label='Framework' />
        <ComboboxContent data-testid={CONTENT_TEST_ID}>
          <ComboboxList>
            <ComboboxItem value='vue'>Vue</ComboboxItem>
            <ComboboxItem value='react'>React</ComboboxItem>
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    );
    const content = await screen.findByTestId(CONTENT_TEST_ID);
    expect(await axe(container)).toHaveNoViolations();
    expect(await axe(content)).toHaveNoViolations();
  });
});
