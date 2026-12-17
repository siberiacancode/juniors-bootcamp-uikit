import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';

import type { InputSize } from '../../atoms/input/input';

import { TextInput } from './text-input';

const SIZES: InputSize[] = ['sm', 'md', 'lg'];

describe('TextInput', () => {
  SIZES.forEach((size) => {
    it(`Should forward "${size}" size to the input`, () => {
      render(<TextInput label='Email' size={size} />);
      expect(screen.getByRole('textbox', { name: 'Email' })).toHaveAttribute('data-size', size);
    });
  });

  it('Should associate each input with its own accessible text', () => {
    render(
      <>
        <TextInput description='Work address' label='Email' />
        <TextInput description='Public name' label='Nickname' />
      </>
    );

    expect(screen.getByRole('textbox', { name: 'Email' })).toHaveAccessibleDescription(
      'Work address'
    );
    expect(screen.getByRole('textbox', { name: 'Nickname' })).toHaveAccessibleDescription(
      'Public name'
    );
    const emailLabel = screen.getByText('Email');
    const nicknameLabel = screen.getByText('Nickname');
    expect(emailLabel.id).not.toBe('');
    expect(nicknameLabel.id).not.toBe(emailLabel.id);
  });

  it('Should use the supplied input id', () => {
    render(<TextInput id='email' label='Email' />);
    expect(screen.getByRole('textbox', { name: 'Email' })).toHaveAttribute('id', 'email');
  });

  it('Should render a decorative asterisk', () => {
    render(<TextInput asterisk label='Email' />);
    expect(screen.getByText('*')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByRole('textbox')).toHaveAccessibleName('Email');
  });

  it('Should render the default field state', () => {
    render(<TextInput label='Email' />);
    const input = screen.getByRole('textbox');
    expect(screen.queryByText('*')).not.toBeInTheDocument();
    expect(input).not.toHaveAttribute('aria-describedby');
    expect(input).not.toHaveAttribute('aria-invalid');
    expect(screen.getByRole('group')).not.toHaveAttribute('data-invalid');
  });

  it('Should prioritize the error as the accessible description', () => {
    render(<TextInput description='Work address' error='Invalid email' label='Email' />);
    const input = screen.getByRole('textbox', { name: 'Email' });
    expect(input).toHaveAccessibleDescription('Invalid email');
    expect(input).toBeInvalid();
    expect(screen.getByRole('group')).toHaveAttribute('data-invalid', 'true');
    expect(screen.getByText('Work address')).toBeVisible();
  });

  it('Should propagate aria-invalid to the field', () => {
    render(<TextInput aria-invalid aria-label='Email' />);
    expect(screen.getByRole('group')).toHaveAttribute('data-invalid', 'true');
    expect(screen.getByRole('textbox')).toBeInvalid();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});

describe('TextInput a11y', () => {
  it('Should have no accessibility violations with an error', async () => {
    const { container } = render(<TextInput error='Invalid email' label='Email' />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
