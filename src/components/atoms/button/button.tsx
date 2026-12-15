import type { VariantProps } from 'class-variance-authority';

import { Button as ButtonPrimitive } from '@base-ui/react/button';
import { cn } from '@siberiacancode/reactuse';
import { cva } from 'class-variance-authority';

import styles from './button.module.css';

export type ButtonVariant = 'ghost' | 'link' | 'outline' | 'primary' | 'secondary';
export type ButtonSize = 'lg' | 'md' | 'sm';

export const buttonVariants = cva(styles.button, {
  variants: {
    variant: {
      primary: styles.primary,
      secondary: styles.secondary,
      outline: styles.outline,
      ghost: styles.ghost,
      link: styles.link
    },
    size: {
      lg: styles.lg,
      md: styles.md,
      sm: styles.sm
    }
  },
  defaultVariants: {
    variant: 'primary',
    size: 'md'
  }
});

export type ButtonProps = ButtonPrimitive.Props & VariantProps<typeof buttonVariants>;

export const Button = ({ className, variant = 'primary', size = 'md', ...props }: ButtonProps) => (
  <ButtonPrimitive
    className={cn(buttonVariants({ variant, size, className }))}
    data-size={size}
    data-slot='button'
    data-variant={variant}
    {...props}
  />
);
