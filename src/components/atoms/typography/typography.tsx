import type { ComponentProps } from 'react';

import { cn } from '@siberiacancode/reactuse';
import { cva } from 'class-variance-authority';
import { Slot } from 'radix-ui';

import styles from './typography.module.css';

export const typographyVariants = cva(styles.typography, {
  variants: {
    variant: {
      display: styles.display,

      'heading-2xl': styles['heading-2xl'],
      'heading-xl': styles['heading-xl'],
      'heading-lg': styles['heading-lg'],
      'heading-md': styles['heading-md'],

      'title-lg': styles['title-lg'],
      'title-md': styles['title-md'],

      'body-lg': styles['body-lg'],
      'body-md': styles['body-md'],
      'body-sm': styles['body-sm'],

      link: styles.link,
      caption: styles.caption,
      'caption-sm': styles['caption-sm']
    },

    pixelify: {
      true: styles.pixelify,
      false: null
    }
  },

  defaultVariants: {
    variant: 'body-md',
    pixelify: false
  }
});

export type TypographyTag = 'a' | 'div' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span';

export type TypographyVariant =
  | 'body-lg'
  | 'body-md'
  | 'body-sm'
  | 'caption-sm'
  | 'caption'
  | 'display'
  | 'heading-2xl'
  | 'heading-lg'
  | 'heading-md'
  | 'heading-xl'
  | 'link'
  | 'title-lg'
  | 'title-md';

export type TypographyProps<Tag extends TypographyTag = 'div'> = ComponentProps<Tag> & {
  as?: Tag;
  asChild?: boolean;
  pixelify?: boolean;
  variant?: TypographyVariant;
};

export const Typography = <Tag extends TypographyTag = 'div'>({
  as = 'div' as Tag,
  className,
  asChild = false,
  pixelify = false,
  variant = 'body-md',
  ...props
}: TypographyProps<Tag>) => {
  const Component = asChild ? Slot.Root : as;
  return (
    <Component
      className={cn(typographyVariants({ pixelify, variant }), className)}
      data-slot='typography'
      data-variant={variant}
      {...(props as any)}
    />
  );
};
