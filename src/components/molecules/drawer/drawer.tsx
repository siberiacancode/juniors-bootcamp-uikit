import type { ComponentProps, CSSProperties, ReactNode, RefObject } from 'react';

import {
  cn,
  target,
  useControllableState,
  useEventListener,
  useFocusTrap,
  useKeyPress,
  useLockScroll,
  useMergedRef,
  usePreferredReducedMotion,
  useSwipe
} from '@siberiacancode/reactuse';
import { Slot } from 'radix-ui';
import { createContext, use, useRef } from 'react';
import { createPortal } from 'react-dom';

import { usePresence } from '../../../hooks';

import styles from './drawer.module.css';

export type SnapPoint = number | string;

export const getAxis = (direction: DrawerDirection): 'x' | 'y' =>
  direction === 'left' || direction === 'right' ? 'x' : 'y';

export const getSign = (direction: DrawerDirection): -1 | 1 =>
  direction === 'bottom' || direction === 'right' ? 1 : -1;

export const getPanelSize = (direction: DrawerDirection, element: HTMLElement | null): number => {
  if (!element) return 0;
  return getAxis(direction) === 'x' ? element.offsetWidth : element.offsetHeight;
};

export const getCloseOffset = (
  direction: DrawerDirection,
  lengthX: number,
  lengthY: number
): number => {
  switch (direction) {
    case 'bottom':
      return -lengthY;
    case 'top':
      return lengthY;
    case 'right':
      return -lengthX;
    case 'left':
      return lengthX;
  }
};

export const resolveSnapPoint = (point: SnapPoint, panelSize: number): number => {
  if (typeof point === 'number') {
    return point <= 1 ? point * panelSize : point;
  }

  const trimmed = point.trim();
  if (trimmed.endsWith('px')) return Number.parseFloat(trimmed);
  if (trimmed.endsWith('rem')) {
    const rootSize =
      /* v8 ignore next 3 */
      typeof window !== 'undefined'
        ? Number.parseFloat(getComputedStyle(document.documentElement).fontSize) || 16
        : 16;
    return Number.parseFloat(trimmed) * rootSize;
  }

  const numeric = Number.parseFloat(trimmed);
  return Number.isNaN(numeric) ? 0 : numeric <= 1 ? numeric * panelSize : numeric;
};

export const getSnapPointOffset = (point: SnapPoint, panelSize: number): number => {
  const visible = resolveSnapPoint(point, panelSize);
  return Math.max(0, panelSize - visible);
};

export const getClosestSnapIndex = ({
  points,
  panelSize,
  currentOffset,
  velocity,
  velocityThreshold,
  snapToSequentialPoint,
  activeIndex
}: {
  points: SnapPoint[];
  panelSize: number;
  currentOffset: number;
  velocity: number;
  velocityThreshold: number;
  snapToSequentialPoint: boolean;
  activeIndex: number;
}): number => {
  const offsets = points.map((point) => getSnapPointOffset(point, panelSize));

  if (!snapToSequentialPoint && Math.abs(velocity) >= velocityThreshold) {
    const step = velocity > 0 ? -1 : 1;
    return Math.min(points.length - 1, Math.max(0, activeIndex + step));
  }

  let closest = 0;
  let smallestDistance = Infinity;
  offsets.forEach((offset, index) => {
    const distance = Math.abs(offset - currentOffset);
    if (distance < smallestDistance) {
      smallestDistance = distance;
      closest = index;
    }
  });

  return closest;
};

export const getOverlayProgress = ({
  points,
  panelSize,
  currentOffset,
  fadeFromIndex
}: {
  points: SnapPoint[];
  panelSize: number;
  currentOffset: number;
  fadeFromIndex: number;
}): number => {
  if (points.length === 0 || panelSize === 0) return 1;

  const fadeIndex = Math.min(Math.max(0, fadeFromIndex), points.length - 1);
  const fadeOffset = getSnapPointOffset(points[fadeIndex], panelSize);
  const fullOffset = getSnapPointOffset(points[points.length - 1], panelSize);

  if (currentOffset >= fadeOffset) return 0;
  const range = fadeOffset - fullOffset;
  if (range <= 0) return 1;
  return Math.min(1, Math.max(0, (fadeOffset - currentOffset) / range));
};

export type DrawerDirection = 'bottom' | 'left' | 'right' | 'top';

type TransitionStatus = 'ending' | 'idle' | 'starting' | undefined;

interface DrawerContextValue {
  activeSnapIndex: number;

  closeThreshold: number;

  contentRef: RefObject<HTMLDivElement | null>;
  direction: DrawerDirection;

  dismissible: boolean;
  draggable: boolean;
  fadeFromIndex: number;
  handleOnly: boolean;
  handleRef: RefObject<HTMLDivElement | null>;
  modal: boolean;
  mounted: boolean;
  open: boolean;
  snapPoints: SnapPoint[];
  snapToSequentialPoint: boolean;

  status: TransitionStatus;
  velocityThreshold: number;

  setActiveSnapIndex: (index: number) => void;
  setOpen: (open: boolean) => void;
}

const DrawerContext = createContext<DrawerContextValue | null>(null);

const useDrawerContext = () => {
  const context = use(DrawerContext);
  if (!context) throw new Error('Drawer components must be used within Drawer.Root');
  return context;
};

export interface DrawerRootProps {
  activeSnapPoint?: SnapPoint | null;
  children?: ReactNode;
  closeThreshold?: number;
  defaultActiveSnapPoint?: SnapPoint | null;
  defaultOpen?: boolean;
  direction?: DrawerDirection;
  dismissible?: boolean;
  draggable?: boolean;
  fadeFromIndex?: number;
  handleOnly?: boolean;
  modal?: boolean;
  open?: boolean;
  snapPoints?: SnapPoint[];
  snapToSequentialPoint?: boolean;
  velocityThreshold?: number;
  onActiveSnapPointChange?: (point: SnapPoint | null) => void;
  onOpenChange?: (open: boolean) => void;
}

export const DrawerRoot = ({
  children,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  direction = 'bottom',
  modal = true,
  dismissible = true,
  draggable = true,
  handleOnly = false,
  closeThreshold = 0.25,
  velocityThreshold = 0.4,
  snapPoints = [],
  activeSnapPoint: activeSnapPointProp,
  defaultActiveSnapPoint,
  onActiveSnapPointChange,
  fadeFromIndex = 0,
  snapToSequentialPoint = false
}: DrawerRootProps) => {
  const [open, setOpen] = useControllableState({
    value: openProp,
    initialValue: defaultOpen,
    onChange: onOpenChange
  });

  const fallbackPoint = snapPoints[0] ?? null;
  const [activeSnapPoint, setActiveSnapPoint] = useControllableState<SnapPoint | null>({
    value: activeSnapPointProp,
    initialValue: defaultActiveSnapPoint ?? fallbackPoint,
    onChange: onActiveSnapPointChange
  });

  const activeSnapIndex = Math.max(0, snapPoints.indexOf(activeSnapPoint as SnapPoint));
  const setActiveSnapIndex = (index: number) => setActiveSnapPoint(snapPoints[index] ?? null);

  const contentRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);

  const { status, mounted } = usePresence(open, contentRef);

  return (
    <DrawerContext
      value={{
        activeSnapIndex,
        mounted,
        open,
        status,
        closeThreshold,
        direction,
        dismissible,
        draggable,
        fadeFromIndex,
        handleOnly,
        modal,
        snapPoints,
        snapToSequentialPoint,
        velocityThreshold,
        contentRef,
        handleRef,
        setActiveSnapIndex,
        setOpen
      }}
    >
      {children}
    </DrawerContext>
  );
};

export interface DrawerTriggerProps extends ComponentProps<'button'> {
  asChild?: boolean;
}

export const DrawerTrigger = ({ asChild = false, onClick, type, ...props }: DrawerTriggerProps) => {
  const { open, setOpen } = useDrawerContext();
  const Comp = asChild ? Slot.Root : 'button';

  return (
    <Comp
      aria-expanded={open}
      aria-haspopup='dialog'
      data-slot='drawer-trigger'
      data-state={open ? 'open' : 'closed'}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) setOpen(true);
      }}
      {...(!asChild && { type: type ?? 'button' })}
      {...props}
    />
  );
};

export interface DrawerPortalProps {
  children?: ReactNode;
  container?: HTMLElement | null;
}

export const DrawerPortal = ({ children, container }: DrawerPortalProps) => {
  const { mounted } = useDrawerContext();
  if (!mounted || typeof document === 'undefined') return null;
  return createPortal(children, container ?? document.body);
};

export type DrawerOverlayProps = ComponentProps<'div'>;

export const DrawerOverlay = ({ className, ...props }: DrawerOverlayProps) => {
  const { open, modal, status } = useDrawerContext();

  if (!modal) return null;

  return (
    <div
      aria-hidden
      className={cn(styles.drawer_overlay, className)}
      data-ending-style={status === 'ending' ? '' : undefined}
      data-slot='drawer-overlay'
      data-starting-style={status === 'starting' ? '' : undefined}
      data-state={open ? 'open' : 'closed'}
      {...props}
    />
  );
};

export interface DrawerContentProps extends ComponentProps<'div'> {
  onEscapeKeyDown?: (event: KeyboardEvent) => void;
  onPointerDownOutside?: (event: Event) => void;
}

export const DrawerContent = ({
  className,
  children,
  ref,
  style,
  onEscapeKeyDown,
  onPointerDownOutside,
  ...props
}: DrawerContentProps) => {
  const context = useDrawerContext();

  const reducedMotion = usePreferredReducedMotion();

  const dragOffsetRef = useRef(0);
  const dragStartTimeRef = useRef(0);

  const mergedRef = useMergedRef(context.contentRef, ref ?? null);

  const hasSnapPoints = context.snapPoints.length > 0;
  const dragEnabled = context.open && context.draggable && reducedMotion !== 'reduce';

  const panelSize = getPanelSize(context.direction, context.contentRef.current);
  const axis = getAxis(context.direction);
  const sign = getSign(context.direction);

  const snapOffset = hasSnapPoints
    ? getSnapPointOffset(context.snapPoints[context.activeSnapIndex], panelSize)
    : 0;

  const expanded = hasSnapPoints && context.activeSnapIndex === context.snapPoints.length - 1;

  const updateDragOffset = (offset: number) => {
    dragOffsetRef.current = offset;

    const node = context.contentRef.current;
    if (!node) return;

    const currentOffset = snapOffset + offset;
    const progress = panelSize ? Math.min(1, Math.max(0, currentOffset / panelSize)) : 0;

    node.style.setProperty(
      '--drawer-swipe-movement-x',
      axis === 'x' ? `${sign * offset}px` : '0px'
    );

    node.style.setProperty(
      '--drawer-swipe-movement-y',
      axis === 'y' ? `${sign * offset}px` : '0px'
    );

    node.style.setProperty('--drawer-swipe-progress', String(1 - progress));
  };

  const setDragging = (dragging: boolean) => {
    const node = context.contentRef.current;
    if (!node) return;
    if (dragging) {
      node.dataset.swiping = 'true';
      return;
    }
    delete node.dataset.swiping;
  };

  useFocusTrap(context.contentRef, context.open && context.modal);

  useLockScroll(context.contentRef, {
    enabled: context.open && context.modal
  });

  useKeyPress('Escape', (pressed, event) => {
    if (!pressed || !context.open) return;

    onEscapeKeyDown?.(event);

    if (!event.defaultPrevented && context.dismissible) {
      context.setOpen(false);
    }
  });

  useEventListener(
    target(document),
    'pointerdown',
    (event) => {
      if (!context.open) return;

      const node = context.contentRef.current;
      if (!node || node.contains(event.target as Node)) return;

      onPointerDownOutside?.(event);

      if (!event.defaultPrevented && context.dismissible) {
        context.setOpen(false);
      }
    },
    { enabled: context.open }
  );

  useSwipe(context.handleOnly ? context.handleRef : context.contentRef, {
    onStart: () => {
      if (!dragEnabled) return;

      dragStartTimeRef.current = Date.now();

      setDragging(true);
    },

    onMove: (value) => {
      if (!dragEnabled) return;

      const delta = getCloseOffset(context.direction, value.lengthX, value.lengthY);

      if (!hasSnapPoints) {
        updateDragOffset(Math.max(0, delta));
        return;
      }

      updateDragOffset(Math.max(0, snapOffset + delta) - snapOffset);
    },

    onEnd: (value) => {
      if (!dragEnabled) return;

      const delta = getCloseOffset(context.direction, value.lengthX, value.lengthY);

      const elapsed = Math.max(1, Date.now() - dragStartTimeRef.current);

      const velocity = delta / elapsed;

      const size = getPanelSize(context.direction, context.contentRef.current);

      setDragging(false);

      if (!hasSnapPoints) {
        const released = Math.max(0, delta);

        const shouldClose =
          context.dismissible &&
          (released >= size * context.closeThreshold || velocity >= context.velocityThreshold);

        if (shouldClose) {
          context.setOpen(false);
          return;
        }

        updateDragOffset(0);
        return;
      }

      const currentOffset = Math.max(0, snapOffset + delta);

      const targetIndex = getClosestSnapIndex({
        points: context.snapPoints,
        panelSize: size,
        currentOffset,
        velocity,
        velocityThreshold: context.velocityThreshold,
        snapToSequentialPoint: context.snapToSequentialPoint,
        activeIndex: context.activeSnapIndex
      });

      const smallestVisible = resolveSnapPoint(context.snapPoints[0], size);

      const collapsedOffset = getSnapPointOffset(context.snapPoints[0], size);

      const shouldClose =
        context.dismissible &&
        targetIndex === 0 &&
        currentOffset - collapsedOffset >= smallestVisible * context.closeThreshold;

      if (shouldClose) {
        context.setOpen(false);
        return;
      }

      updateDragOffset(0);

      if (targetIndex !== context.activeSnapIndex) {
        context.setActiveSnapIndex(targetIndex);
      }
    }
  });

  const dragStyle = {
    '--drawer-snap-point-offset': axis === 'y' ? `${sign * snapOffset}px` : '0px',
    '--drawer-snap-point-offset-x': axis === 'x' ? `${sign * snapOffset}px` : '0px'
  } as CSSProperties;

  return (
    <div
      ref={mergedRef}
      aria-modal={context.modal}
      className={cn(styles.drawer_content, className)}
      data-direction={context.direction}
      data-slot='drawer-content'
      data-state={context.open ? 'open' : 'closed'}
      role='dialog'
      style={{ ...dragStyle, ...style }}
      {...(context.status === 'ending' && {
        'data-ending-style': ''
      })}
      {...(context.status === 'starting' && {
        'data-starting-style': ''
      })}
      {...(expanded && {
        'data-expanded': 'true'
      })}
      {...(hasSnapPoints && {
        'data-snap-points': 'true'
      })}
      {...props}
    >
      {children}
    </div>
  );
};

export type DrawerHandleProps = ComponentProps<'div'>;

export const DrawerHandle = ({ className, ref, ...props }: DrawerHandleProps) => {
  const { direction, handleRef } = useDrawerContext();
  const mergedRef = useMergedRef(handleRef, ref ?? null);

  return (
    <div
      aria-hidden
      ref={mergedRef}
      className={cn(styles.drawer_handle, className)}
      data-direction={direction}
      data-slot='drawer-handle'
      {...props}
    />
  );
};

export type DrawerTitleProps = ComponentProps<'h2'>;

export const DrawerTitle = ({ className, ...props }: DrawerTitleProps) => (
  <h2 className={cn(styles.drawer_title, className)} data-slot='drawer-title' {...props} />
);

export type DrawerDescriptionProps = ComponentProps<'p'>;

export const DrawerDescription = ({ className, ...props }: DrawerDescriptionProps) => (
  <p
    className={cn(styles.drawer_description, className)}
    data-slot='drawer-description'
    {...props}
  />
);

export interface DrawerCloseProps extends ComponentProps<'button'> {
  asChild?: boolean;
}

export const DrawerClose = ({ asChild = false, onClick, type, ...props }: DrawerCloseProps) => {
  const { setOpen } = useDrawerContext();
  const Comp = asChild ? Slot.Root : 'button';

  return (
    <Comp
      data-slot='drawer-close'
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) setOpen(false);
      }}
      {...(!asChild && { type: type ?? 'button' })}
      {...props}
    />
  );
};

export type DrawerHeaderProps = ComponentProps<'div'>;

export const DrawerHeader = ({ className, ...props }: DrawerHeaderProps) => (
  <div className={cn(styles.drawer_header, className)} data-slot='drawer-header' {...props} />
);

export type DrawerBodyProps = ComponentProps<'div'>;

export const DrawerBody = ({ className, ...props }: DrawerBodyProps) => (
  <div className={cn(styles.drawer_body, className)} data-slot='drawer-body' {...props} />
);

export type DrawerFooterProps = ComponentProps<'div'>;

export const DrawerFooter = ({ className, ...props }: DrawerFooterProps) => (
  <div className={cn(styles.drawer_footer, className)} data-slot='drawer-footer' {...props} />
);
