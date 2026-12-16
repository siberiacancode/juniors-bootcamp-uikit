'use client';

import { Drawer as DrawerPrimitive } from '@base-ui/react/drawer';
import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { cn } from '@siberiacancode/reactuse';
import { createContext, use, useMemo } from 'react';

import styles from './drawer.module.css';

export type DrawerSwipeDirection = NonNullable<DrawerPrimitive.Root.Props['swipeDirection']>;

interface DrawerContextValue {
  hasSnapPoints: boolean;
  modal: DrawerPrimitive.Root.Props['modal'];
  showSwipeHandle: boolean;
  swipeDirection: DrawerSwipeDirection;
}

const DrawerContext = createContext<DrawerContextValue | null>(null);

export const useDrawer = () => {
  const context = use(DrawerContext);
  if (!context) throw new Error('Drawer components must be used within <Drawer>');
  return context;
};

export interface DrawerProps extends DrawerPrimitive.Root.Props {
  showSwipeHandle?: boolean;
}

export const Drawer = ({
  modal = true,
  showSwipeHandle = true,
  snapPoints,
  swipeDirection = 'down',
  ...props
}: DrawerProps) => {
  const hasSnapPoints = !!snapPoints?.length;
  const value = useMemo(
    () => ({ hasSnapPoints, modal, showSwipeHandle, swipeDirection }),
    [hasSnapPoints, modal, showSwipeHandle, swipeDirection]
  );

  return (
    <DrawerContext value={value}>
      <DrawerPrimitive.Root
        modal={modal}
        snapPoints={snapPoints}
        swipeDirection={swipeDirection}
        {...props}
      />
    </DrawerContext>
  );
};

export type DrawerTriggerProps = DrawerPrimitive.Trigger.Props;

export const DrawerTrigger = ({ children, ...props }: DrawerTriggerProps) => (
  <DrawerPrimitive.Trigger data-slot='drawer-trigger' {...props}>
    {children}
  </DrawerPrimitive.Trigger>
);

export type DrawerCloseProps = DrawerPrimitive.Close.Props;

export const DrawerClose = ({ children, ...props }: DrawerCloseProps) => (
  <DrawerPrimitive.Close data-slot='drawer-close' {...props}>
    {children}
  </DrawerPrimitive.Close>
);

export type DrawerPortalProps = DrawerPrimitive.Portal.Props;

export const DrawerPortal = ({ children, ...props }: DrawerPortalProps) => (
  <DrawerPrimitive.Portal data-slot='drawer-portal' {...props}>
    {children}
  </DrawerPrimitive.Portal>
);

export type DrawerOverlayProps = DrawerPrimitive.Backdrop.Props;

export const DrawerOverlay = ({ className, ...props }: DrawerOverlayProps) => (
  <DrawerPrimitive.Backdrop
    className={cn(styles.overlay, className as string)}
    data-slot='drawer-overlay'
    {...props}
  />
);

export type DrawerSwipeHandleProps = useRender.ComponentProps<'div'>;

export const DrawerSwipeHandle = ({ className, render, ...props }: DrawerSwipeHandleProps) =>
  useRender({
    defaultTagName: 'div',
    render,
    props: mergeProps<'div'>(
      { 'aria-hidden': 'true', className: cn(styles.handle, className) },
      props
    ),
    state: { slot: 'drawer-swipe-handle' }
  });

export type DrawerContentProps = DrawerPrimitive.Popup.Props;

export const DrawerContent = ({ className, children, ...props }: DrawerContentProps) => {
  const { hasSnapPoints, modal, showSwipeHandle, swipeDirection } = useDrawer();
  const axis = swipeDirection === 'left' || swipeDirection === 'right' ? 'x' : 'y';
  const snapPointsAttr = hasSnapPoints ? '' : undefined;

  return (
    <DrawerPortal>
      {modal === true && <DrawerOverlay data-snap-points={snapPointsAttr} />}
      <DrawerPrimitive.Viewport
        className={styles.viewport}
        data-modal={modal}
        data-slot='drawer-viewport'
      >
        <DrawerPrimitive.Popup
          className={cn(styles.popup, className as string)}
          data-slot='drawer-popup'
          data-snap-points={snapPointsAttr}
          data-swipe-axis={axis}
          {...props}
        >
          {showSwipeHandle && axis === 'y' && <DrawerSwipeHandle />}
          <DrawerPrimitive.Content className={styles.content} data-slot='drawer-content'>
            {children}
          </DrawerPrimitive.Content>
        </DrawerPrimitive.Popup>
      </DrawerPrimitive.Viewport>
    </DrawerPortal>
  );
};

export type DrawerHeaderProps = useRender.ComponentProps<'div'>;

export const DrawerHeader = ({ className, render, ...props }: DrawerHeaderProps) =>
  useRender({
    defaultTagName: 'div',
    render,
    props: mergeProps<'div'>({ className: cn(styles.header, className) }, props),
    state: { slot: 'drawer-header' }
  });

export type DrawerTitleProps = DrawerPrimitive.Title.Props;

export const DrawerTitle = ({ className, ...props }: DrawerTitleProps) => (
  <DrawerPrimitive.Title
    className={cn(styles.title, className as string)}
    data-slot='drawer-title'
    {...props}
  />
);

export type DrawerDescriptionProps = DrawerPrimitive.Description.Props;

export const DrawerDescription = ({ className, ...props }: DrawerDescriptionProps) => (
  <DrawerPrimitive.Description
    className={cn(styles.description, className as string)}
    data-slot='drawer-description'
    {...props}
  />
);

export type DrawerBodyProps = useRender.ComponentProps<'div'>;

export const DrawerBody = ({ className, render, ...props }: DrawerBodyProps) =>
  useRender({
    defaultTagName: 'div',
    render,
    props: mergeProps<'div'>({ className: cn(styles.body, className) }, props),
    state: { slot: 'drawer-body' }
  });

export type DrawerFooterProps = useRender.ComponentProps<'div'>;

export const DrawerFooter = ({ className, render, ...props }: DrawerFooterProps) =>
  useRender({
    defaultTagName: 'div',
    render,
    props: mergeProps<'div'>({ className: cn(styles.footer, className) }, props),
    state: { slot: 'drawer-footer' }
  });
