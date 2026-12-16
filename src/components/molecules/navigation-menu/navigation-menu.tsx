'use client';

import type { ComponentPropsWithRef } from 'react';

import { mergeProps } from '@base-ui/react/merge-props';
import { NavigationMenu as Primitive } from '@base-ui/react/navigation-menu';
import { useRender } from '@base-ui/react/use-render';
import { cn } from '@siberiacancode/reactuse';
import { ChevronDownIcon } from 'lucide-react';

import styles from './navigation-menu.module.css';

export type NavigationMenuPositionerProps = Primitive.Positioner.Props;

export const NavigationMenuPositioner = ({
  className,
  side = 'bottom',
  sideOffset = 8,
  align = 'start',
  ...props
}: NavigationMenuPositionerProps) => (
  <Primitive.Portal>
    <Primitive.Positioner
      align={align}
      className={cn(styles.positioner, className)}
      side={side}
      sideOffset={sideOffset}
      {...props}
    >
      <Primitive.Popup className={styles.popup}>
        <Primitive.Viewport className={styles.viewport} />
      </Primitive.Popup>
    </Primitive.Positioner>
  </Primitive.Portal>
);

export type NavigationMenuProps = Primitive.Root.Props &
  Pick<NavigationMenuPositionerProps, 'align'>;

export const NavigationMenu = ({ align, className, children, ...props }: NavigationMenuProps) => (
  <Primitive.Root className={cn(styles.root, className)} data-slot='navigation-menu' {...props}>
    {children}
    <NavigationMenuPositioner align={align} />
  </Primitive.Root>
);

export type NavigationMenuListProps = ComponentPropsWithRef<typeof Primitive.List>;

export const NavigationMenuList = ({ className, ...props }: NavigationMenuListProps) => (
  <Primitive.List
    className={cn(styles.list, className)}
    data-slot='navigation-menu-list'
    {...props}
  />
);

export type NavigationMenuItemProps = ComponentPropsWithRef<typeof Primitive.Item>;

export const NavigationMenuItem = ({ className, ...props }: NavigationMenuItemProps) => (
  <Primitive.Item
    className={cn(styles.item, className)}
    data-slot='navigation-menu-item'
    {...props}
  />
);

export type NavigationMenuTriggerProps = Primitive.Trigger.Props;

export const NavigationMenuTrigger = ({
  className,
  children,
  ...props
}: NavigationMenuTriggerProps) => (
  <Primitive.Trigger
    className={cn(styles.trigger, className)}
    data-slot='navigation-menu-trigger'
    {...props}
  >
    {children}
    <ChevronDownIcon aria-hidden='true' className={styles.trigger_icon} />
  </Primitive.Trigger>
);

export type NavigationMenuContentProps = Primitive.Content.Props;

export const NavigationMenuContent = ({ className, ...props }: NavigationMenuContentProps) => (
  <Primitive.Content
    className={cn(styles.content, className)}
    data-slot='navigation-menu-content'
    {...props}
  />
);

export type NavigationMenuLinkProps = Primitive.Link.Props;

export const NavigationMenuLink = ({ className, ...props }: NavigationMenuLinkProps) => (
  <Primitive.Link
    className={cn(styles.link, className)}
    data-slot='navigation-menu-link'
    {...props}
  />
);

export type NavigationMenuIndicatorProps = ComponentPropsWithRef<typeof Primitive.Icon>;

export const NavigationMenuIndicator = ({ className, ...props }: NavigationMenuIndicatorProps) => (
  <Primitive.Icon
    className={cn(styles.indicator, className)}
    data-slot='navigation-menu-indicator'
    {...props}
  />
);

export type NavigationMenuCardProps = useRender.ComponentProps<'div'>;

export const NavigationMenuCard = ({ className, render, ...props }: NavigationMenuCardProps) =>
  useRender({
    defaultTagName: 'div',
    render,
    props: mergeProps<'div'>({ className: cn(styles.card, className) }, props),
    state: { slot: 'navigation-menu-card' }
  });

export type NavigationMenuCardIconProps = useRender.ComponentProps<'span'>;

export const NavigationMenuCardIcon = ({
  className,
  render,
  ...props
}: NavigationMenuCardIconProps) =>
  useRender({
    defaultTagName: 'span',
    render,
    props: mergeProps<'span'>({ className: cn(styles.card_icon, className) }, props),
    state: { slot: 'navigation-menu-card-icon' }
  });

export type NavigationMenuCardTitleProps = useRender.ComponentProps<'strong'>;

export const NavigationMenuCardTitle = ({
  className,
  render,
  ...props
}: NavigationMenuCardTitleProps) =>
  useRender({
    defaultTagName: 'strong',
    render,
    props: mergeProps<'strong'>({ className: cn(styles.card_title, className) }, props),
    state: { slot: 'navigation-menu-card-title' }
  });

export type NavigationMenuCardDescriptionProps = useRender.ComponentProps<'small'>;

export const NavigationMenuCardDescription = ({
  className,
  render,
  ...props
}: NavigationMenuCardDescriptionProps) =>
  useRender({
    defaultTagName: 'small',
    render,
    props: mergeProps<'small'>({ className: cn(styles.card_description, className) }, props),
    state: { slot: 'navigation-menu-card-description' }
  });

export type NavigationMenuActionProps = useRender.ComponentProps<'div'>;

export const NavigationMenuAction = ({ className, render, ...props }: NavigationMenuActionProps) =>
  useRender({
    defaultTagName: 'div',
    render,
    props: mergeProps<'div'>({ className: cn(styles.action, className) }, props),
    state: { slot: 'navigation-menu-action' }
  });
