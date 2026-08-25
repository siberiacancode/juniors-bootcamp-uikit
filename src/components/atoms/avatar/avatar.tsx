import type { ComponentProps, HTMLAttributeReferrerPolicy, ReactNode } from 'react';

import { cn, useImage, useTimeout } from '@siberiacancode/reactuse';
import { createContext, use, useState } from 'react';

import styles from './avatar.module.css';

type AvatarStatus = 'error' | 'idle' | 'loading' | 'success';

interface AvatarContextValue {
  status: AvatarStatus;
  setStatus: (status: AvatarStatus) => void;
}

const AvatarContext = createContext<AvatarContextValue | null>(null);

const useAvatarContext = () => {
  const context = use(AvatarContext);
  if (!context) throw new Error('Avatar parts must be used within Avatar');
  return context;
};

export type AvatarProps = ComponentProps<'span'>;

export const Avatar = ({ className, ...props }: AvatarProps) => {
  const [status, setStatus] = useState<AvatarStatus>('idle');

  return (
    <AvatarContext value={{ status, setStatus }}>
      <span className={cn(styles.avatar, className)} data-slot='avatar' {...props} />
    </AvatarContext>
  );
};

export interface AvatarImageProps extends Omit<ComponentProps<'img'>, 'src'> {
  crossorigin?: string;
  referrerPolicy?: HTMLAttributeReferrerPolicy | undefined;
  sizes?: string;
  src: string;
  srcset?: string;
}

export const AvatarImage = ({
  className,
  src,
  crossorigin,
  referrerPolicy,
  sizes,
  srcset,
  ...props
}: AvatarImageProps) => {
  const context = useAvatarContext();

  const image = useImage(src, {
    crossorigin,
    referrerPolicy,
    sizes,
    srcset,
    onSuccess: () => context.setStatus('success'),
    onError: () => context.setStatus('error')
  });

  if (!image.isSuccess) return null;

  return (
    <img
      className={cn(styles.avatar_image, className)}
      data-slot='avatar-image'
      referrerPolicy={referrerPolicy}
      sizes={sizes}
      src={src}
      srcSet={srcset}
      {...props}
    />
  );
};

export interface AvatarFallbackProps extends ComponentProps<'span'> {
  children?: ReactNode;
  delay?: number;
}

export const AvatarFallback = ({ className, delay, children, ...props }: AvatarFallbackProps) => {
  const context = useAvatarContext();
  const timeout = useTimeout(() => {}, delay);
  const canRender = delay === undefined || timeout.ready;

  if (!canRender || context.status === 'success') return null;

  return (
    <span className={cn(styles.avatar_fallback, className)} data-slot='avatar-fallback' {...props}>
      {children}
    </span>
  );
};

export type AvatarBadgePlacement = 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right';

export interface AvatarBadgeProps extends ComponentProps<'span'> {
  placement?: AvatarBadgePlacement;
}

export const AvatarBadge = ({
  className,
  placement = 'bottom-right',
  ...props
}: AvatarBadgeProps) => (
  <span
    className={cn(styles.avatar_badge, className)}
    data-placement={placement}
    data-slot='avatar-badge'
    {...props}
  />
);

export interface AvatarGroupProps extends ComponentProps<'div'> {
  spacing?: number;
}

export const AvatarGroup = ({ className, spacing, style, ...props }: AvatarGroupProps) => (
  <div
    style={{
      ...style,
      ...(typeof spacing === 'number' && {
        '--avatar-group-spacing': `${spacing}px`
      })
    }}
    className={cn(styles.avatar_group, className)}
    data-slot='avatar-group'
    role='group'
    {...props}
  />
);

export type AvatarGroupCountProps = ComponentProps<'span'>;

export const AvatarGroupCount = ({ className, children, ...props }: AvatarGroupCountProps) => (
  <span
    className={cn(styles.avatar, styles.avatar_group_count, className)}
    data-slot='avatar-group-count'
    {...props}
  >
    {children}
  </span>
);
