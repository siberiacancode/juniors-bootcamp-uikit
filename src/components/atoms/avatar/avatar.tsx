import type { ComponentProps } from 'react';

import { Avatar as AvatarPrimitive } from '@base-ui/react/avatar';
import { cn } from '@siberiacancode/reactuse';

import styles from './avatar.module.css';

export type AvatarSize = 'lg' | 'md' | 'sm' | 'xl';

export interface AvatarProps extends AvatarPrimitive.Root.Props {
  size?: AvatarSize;
}

export const Avatar = ({ className, size = 'md', ...props }: AvatarProps) => (
  <AvatarPrimitive.Root
    className={cn(styles.avatar, className)}
    data-size={size}
    data-slot='avatar'
    {...props}
  />
);

export type AvatarImageProps = AvatarPrimitive.Image.Props;

export const AvatarImage = ({ className, ...props }: AvatarImageProps) => (
  <AvatarPrimitive.Image
    className={cn(styles.avatar_image, className)}
    data-slot='avatar-image'
    {...props}
  />
);

export type AvatarFallbackProps = AvatarPrimitive.Fallback.Props;

export const AvatarFallback = ({ className, ...props }: AvatarFallbackProps) => (
  <AvatarPrimitive.Fallback
    className={cn(styles.avatar_fallback, className)}
    data-slot='avatar-fallback'
    {...props}
  />
);

export type AvatarBadgeProps = ComponentProps<'span'>;

export const AvatarBadge = ({ className, ...props }: AvatarBadgeProps) => (
  <span className={cn(styles.avatar_badge, className)} data-slot='avatar-badge' {...props} />
);

export type AvatarGroupProps = ComponentProps<'div'>;

export const AvatarGroup = ({ className, ...props }: AvatarGroupProps) => (
  <div
    className={cn(styles.avatar_group, className)}
    data-slot='avatar-group'
    role='group'
    {...props}
  />
);

export type AvatarGroupCountProps = ComponentProps<'div'>;

export const AvatarGroupCount = ({ className, ...props }: AvatarGroupCountProps) => (
  <div
    className={cn(styles.avatar, styles.avatar_group_count, className)}
    data-slot='avatar-group-count'
    {...props}
  />
);
