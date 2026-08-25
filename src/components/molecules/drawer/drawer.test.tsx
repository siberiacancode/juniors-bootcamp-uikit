import type { ComponentProps } from 'react';

import { fireEvent, render, screen } from '@testing-library/react';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';

import { testConformance } from '../../../../tests/describe-conformance';
import {
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHandle,
  DrawerHeader,
  DrawerOverlay,
  DrawerPortal,
  DrawerRoot,
  DrawerTitle,
  DrawerTrigger,
  getCloseOffset,
  getClosestSnapIndex,
  getOverlayProgress,
  resolveSnapPoint
} from './drawer';

import styles from './drawer.module.css';

const TRIGGER_TEST_ID = 'drawer-trigger';
const OVERLAY_TEST_ID = 'drawer-overlay';
const CONTENT_TEST_ID = 'drawer-content';
const HANDLE_TEST_ID = 'drawer-handle';
const CLOSE_TEST_ID = 'drawer-close';

beforeAll(() => {
  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    writable: true,
    value: (query: string): MediaQueryList => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false
    })
  });
});

const setPanelSize = (
  element: HTMLElement,
  { width = 400, height = 400 }: { width?: number; height?: number } = {}
) => {
  Object.defineProperties(element, {
    offsetWidth: { configurable: true, value: width },
    offsetHeight: { configurable: true, value: height }
  });
};

const swipe = (
  element: HTMLElement,
  {
    startX = 0,
    startY = 0,
    endX = 0,
    endY = 0
  }: { startX?: number; startY?: number; endX?: number; endY?: number }
) => {
  fireEvent.pointerDown(element, {
    clientX: startX,
    clientY: startY,
    isPrimary: true,
    pointerId: 1
  });
  fireEvent.pointerMove(element, { clientX: endX, clientY: endY, isPrimary: true, pointerId: 1 });
  fireEvent.pointerUp(element, { clientX: endX, clientY: endY, isPrimary: true, pointerId: 1 });
};

const renderDrawer = ({
  defaultOpen = false,
  ...props
}: Partial<ComponentProps<typeof DrawerRoot>> = {}) =>
  render(
    <DrawerRoot defaultOpen={defaultOpen} {...props}>
      <DrawerTrigger data-testid={TRIGGER_TEST_ID}>Open</DrawerTrigger>
      <DrawerPortal>
        <DrawerOverlay data-testid={OVERLAY_TEST_ID} />
        <DrawerContent aria-label='Drawer' data-testid={CONTENT_TEST_ID}>
          <DrawerHandle data-testid={HANDLE_TEST_ID} />
          <DrawerHeader>
            <DrawerTitle>Title</DrawerTitle>
            <DrawerDescription>Description</DrawerDescription>
          </DrawerHeader>
          <DrawerBody>Body</DrawerBody>
          <DrawerFooter>
            <DrawerClose data-testid={CLOSE_TEST_ID}>Close</DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </DrawerPortal>
    </DrawerRoot>
  );

describe('DrawerTrigger', () => {
  it('Should render', () => {
    render(
      <DrawerRoot>
        <DrawerTrigger data-testid={TRIGGER_TEST_ID}>Open</DrawerTrigger>
      </DrawerRoot>
    );
    const trigger = screen.getByTestId(TRIGGER_TEST_ID);
    expect(trigger.tagName).toBe('BUTTON');
    expect(trigger.getAttribute('data-slot')).toBe('drawer-trigger');
  });

  it('Should merge custom className', () => {
    render(
      <DrawerRoot>
        <DrawerTrigger className='custom' data-testid={TRIGGER_TEST_ID}>
          Open
        </DrawerTrigger>
      </DrawerRoot>
    );
    expect(screen.getByTestId(TRIGGER_TEST_ID).classList.contains('custom')).toBeTruthy();
  });

  it('Should forward native attributes', () => {
    render(
      <DrawerRoot>
        <DrawerTrigger aria-label='Open drawer' data-testid={TRIGGER_TEST_ID}>
          Open
        </DrawerTrigger>
      </DrawerRoot>
    );
    expect(screen.getByTestId(TRIGGER_TEST_ID).getAttribute('aria-label')).toBe('Open drawer');
  });

  it('Should render as child when asChild', () => {
    render(
      <DrawerRoot>
        <DrawerTrigger asChild>
          <a data-testid={TRIGGER_TEST_ID} href='/'>
            Open
          </a>
        </DrawerTrigger>
      </DrawerRoot>
    );
    const trigger = screen.getByTestId(TRIGGER_TEST_ID);
    expect(trigger.tagName).toBe('A');
    expect(trigger.getAttribute('data-slot')).toBe('drawer-trigger');
  });

  it('Should render as default', () => {
    render(
      <DrawerRoot>
        <DrawerTrigger data-testid={TRIGGER_TEST_ID}>Open</DrawerTrigger>
      </DrawerRoot>
    );
    const trigger = screen.getByTestId(TRIGGER_TEST_ID);
    expect(trigger.getAttribute('type')).toBe('button');
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(trigger.getAttribute('aria-haspopup')).toBe('dialog');
    expect(trigger.getAttribute('data-state')).toBe('closed');
  });

  it('Should open drawer', () => {
    renderDrawer();
    fireEvent.click(screen.getByTestId(TRIGGER_TEST_ID));
    expect(screen.getByTestId(CONTENT_TEST_ID)).toBeTruthy();
    expect(screen.getByTestId(TRIGGER_TEST_ID).getAttribute('aria-expanded')).toBe('true');
    expect(screen.getByTestId(TRIGGER_TEST_ID).getAttribute('data-state')).toBe('open');
  });

  it('Should call a custom onClick', () => {
    const onClick = vi.fn();
    render(
      <DrawerRoot>
        <DrawerTrigger data-testid={TRIGGER_TEST_ID} onClick={onClick}>
          Open
        </DrawerTrigger>
      </DrawerRoot>
    );
    fireEvent.click(screen.getByTestId(TRIGGER_TEST_ID));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('Should not open when onClick prevents default', () => {
    render(
      <DrawerRoot>
        <DrawerTrigger data-testid={TRIGGER_TEST_ID} onClick={(event) => event.preventDefault()}>
          Open
        </DrawerTrigger>
        <DrawerPortal>
          <DrawerContent aria-label='Drawer' data-testid={CONTENT_TEST_ID} />
        </DrawerPortal>
      </DrawerRoot>
    );
    fireEvent.click(screen.getByTestId(TRIGGER_TEST_ID));
    expect(screen.queryByTestId(CONTENT_TEST_ID)).toBeNull();
  });

  it('Should preserve a custom type', () => {
    render(
      <DrawerRoot>
        <DrawerTrigger data-testid={TRIGGER_TEST_ID} type='submit'>
          Open
        </DrawerTrigger>
      </DrawerRoot>
    );
    expect(screen.getByTestId(TRIGGER_TEST_ID).getAttribute('type')).toBe('submit');
  });

  it('Should have no accessibility violations', async () => {
    const { container } = render(
      <DrawerRoot>
        <DrawerTrigger>Open drawer</DrawerTrigger>
      </DrawerRoot>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('DrawerPortal', () => {
  it('Should not render content when closed', () => {
    renderDrawer();
    expect(screen.queryByTestId(CONTENT_TEST_ID)).toBeNull();
  });

  it('Should render content when opened', () => {
    renderDrawer({ defaultOpen: true });
    expect(screen.getByTestId(CONTENT_TEST_ID)).toBeTruthy();
  });

  it('Should render inside a custom container', () => {
    const container = document.createElement('div');
    document.body.append(container);
    render(
      <DrawerRoot defaultOpen>
        <DrawerPortal container={container}>
          <DrawerContent aria-label='Drawer' data-testid={CONTENT_TEST_ID} />
        </DrawerPortal>
      </DrawerRoot>
    );
    expect(container.querySelector(`[data-testid="${CONTENT_TEST_ID}"]`)).toBeTruthy();
    container.remove();
  });
});

describe('DrawerOverlay', () => {
  testConformance(<DrawerOverlay />, {
    tag: 'DIV',
    slot: 'drawer-overlay',
    rootClass: styles.drawer_overlay,
    wrapper: (node) => <DrawerRoot defaultOpen>{node}</DrawerRoot>
  });

  it('Should render as default', () => {
    renderDrawer({ defaultOpen: true });
    const overlay = screen.getByTestId(OVERLAY_TEST_ID);
    expect(overlay.getAttribute('aria-hidden')).toBe('true');
    expect(overlay.getAttribute('data-state')).toBe('open');
  });

  it('Should not render when modal is false', () => {
    renderDrawer({ defaultOpen: true, modal: false });
    expect(screen.queryByTestId(OVERLAY_TEST_ID)).toBeNull();
  });
});

describe('DrawerContent', () => {
  testConformance(<DrawerContent aria-label='Drawer' />, {
    tag: 'DIV',
    slot: 'drawer-content',
    rootClass: styles.drawer_content,
    wrapper: (node) => <DrawerRoot defaultOpen>{node}</DrawerRoot>
  });

  it('Should render as default', () => {
    renderDrawer({ defaultOpen: true });
    const content = screen.getByTestId(CONTENT_TEST_ID);
    expect(content.getAttribute('role')).toBe('dialog');
    expect(content.getAttribute('aria-modal')).toBe('true');
    expect(content.getAttribute('data-direction')).toBe('bottom');
    expect(content.getAttribute('data-state')).toBe('open');
  });

  it.each(['bottom', 'top', 'left', 'right'] as const)('Should apply %s direction', (direction) => {
    renderDrawer({ defaultOpen: true, direction });
    expect(screen.getByTestId(CONTENT_TEST_ID).getAttribute('data-direction')).toBe(direction);
  });

  it('Should set snap points state', () => {
    renderDrawer({ defaultOpen: true, snapPoints: [0.4, 0.8, 1] });
    expect(screen.getByTestId(CONTENT_TEST_ID).getAttribute('data-snap-points')).toBe('true');
  });

  it('Should not set snap points state without snap points', () => {
    renderDrawer({ defaultOpen: true });
    expect(screen.getByTestId(CONTENT_TEST_ID).getAttribute('data-snap-points')).toBeNull();
  });

  it('Should set expanded state for the last snap point', () => {
    renderDrawer({ defaultOpen: true, snapPoints: [0.4, 0.8, 1], defaultActiveSnapPoint: 1 });
    expect(screen.getByTestId(CONTENT_TEST_ID).getAttribute('data-expanded')).toBe('true');
  });

  it('Should not set expanded state for another snap point', () => {
    renderDrawer({ defaultOpen: true, snapPoints: [0.4, 0.8, 1], defaultActiveSnapPoint: 0.4 });
    expect(screen.getByTestId(CONTENT_TEST_ID).getAttribute('data-expanded')).toBeNull();
  });
});

describe('DrawerHandle', () => {
  testConformance(<DrawerHandle />, {
    tag: 'DIV',
    slot: 'drawer-handle',
    rootClass: styles.drawer_handle,
    wrapper: (node) => <DrawerRoot>{node}</DrawerRoot>
  });

  it('Should render as default', () => {
    render(
      <DrawerRoot>
        <DrawerHandle data-testid={HANDLE_TEST_ID} />
      </DrawerRoot>
    );
    const handle = screen.getByTestId(HANDLE_TEST_ID);
    expect(handle.getAttribute('aria-hidden')).toBe('true');
    expect(handle.getAttribute('data-direction')).toBe('bottom');
  });

  it.each(['bottom', 'top', 'left', 'right'] as const)('Should apply %s direction', (direction) => {
    render(
      <DrawerRoot direction={direction}>
        <DrawerHandle data-testid={HANDLE_TEST_ID} />
      </DrawerRoot>
    );
    expect(screen.getByTestId(HANDLE_TEST_ID).getAttribute('data-direction')).toBe(direction);
  });
});

describe('DrawerTitle', () => {
  testConformance(<DrawerTitle>Title</DrawerTitle>, {
    tag: 'H2',
    slot: 'drawer-title',
    rootClass: styles.drawer_title
  });
});

describe('DrawerDescription', () => {
  testConformance(<DrawerDescription>Description</DrawerDescription>, {
    tag: 'P',
    slot: 'drawer-description',
    rootClass: styles.drawer_description
  });
});

describe('DrawerHeader', () => {
  testConformance(<DrawerHeader />, {
    tag: 'DIV',
    slot: 'drawer-header',
    rootClass: styles.drawer_header
  });
});

describe('DrawerBody', () => {
  testConformance(<DrawerBody />, {
    tag: 'DIV',
    slot: 'drawer-body',
    rootClass: styles.drawer_body
  });
});

describe('DrawerFooter', () => {
  testConformance(<DrawerFooter />, {
    tag: 'DIV',
    slot: 'drawer-footer',
    rootClass: styles.drawer_footer
  });
});

describe('DrawerClose', () => {
  it('Should render', () => {
    render(
      <DrawerRoot>
        <DrawerClose data-testid={CLOSE_TEST_ID}>Close</DrawerClose>
      </DrawerRoot>
    );
    const close = screen.getByTestId(CLOSE_TEST_ID);
    expect(close.tagName).toBe('BUTTON');
    expect(close.getAttribute('data-slot')).toBe('drawer-close');
  });

  it('Should merge custom className', () => {
    render(
      <DrawerRoot>
        <DrawerClose className='custom' data-testid={CLOSE_TEST_ID}>
          Close
        </DrawerClose>
      </DrawerRoot>
    );
    expect(screen.getByTestId(CLOSE_TEST_ID).classList.contains('custom')).toBeTruthy();
  });

  it('Should forward native attributes', () => {
    render(
      <DrawerRoot>
        <DrawerClose aria-label='Close drawer' data-testid={CLOSE_TEST_ID}>
          Close
        </DrawerClose>
      </DrawerRoot>
    );
    expect(screen.getByTestId(CLOSE_TEST_ID).getAttribute('aria-label')).toBe('Close drawer');
  });

  it('Should render as child when asChild', () => {
    render(
      <DrawerRoot>
        <DrawerClose asChild>
          <a data-testid={CLOSE_TEST_ID} href='/'>
            Close
          </a>
        </DrawerClose>
      </DrawerRoot>
    );
    const close = screen.getByTestId(CLOSE_TEST_ID);
    expect(close.tagName).toBe('A');
    expect(close.getAttribute('data-slot')).toBe('drawer-close');
  });

  it('Should render as default', () => {
    render(
      <DrawerRoot>
        <DrawerClose data-testid={CLOSE_TEST_ID}>Close</DrawerClose>
      </DrawerRoot>
    );
    expect(screen.getByTestId(CLOSE_TEST_ID).getAttribute('type')).toBe('button');
  });

  it('Should close drawer', () => {
    renderDrawer({ defaultOpen: true });
    fireEvent.click(screen.getByTestId(CLOSE_TEST_ID));
    expect(screen.queryByTestId(CONTENT_TEST_ID)).toBeNull();
  });

  it('Should call a custom onClick', () => {
    const onClick = vi.fn();
    render(
      <DrawerRoot>
        <DrawerClose data-testid={CLOSE_TEST_ID} onClick={onClick}>
          Close
        </DrawerClose>
      </DrawerRoot>
    );
    fireEvent.click(screen.getByTestId(CLOSE_TEST_ID));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('Should not close when onClick prevents default', () => {
    render(
      <DrawerRoot defaultOpen>
        <DrawerPortal>
          <DrawerContent aria-label='Drawer' data-testid={CONTENT_TEST_ID}>
            <DrawerClose data-testid={CLOSE_TEST_ID} onClick={(event) => event.preventDefault()}>
              Close
            </DrawerClose>
          </DrawerContent>
        </DrawerPortal>
      </DrawerRoot>
    );
    fireEvent.click(screen.getByTestId(CLOSE_TEST_ID));
    expect(screen.getByTestId(CONTENT_TEST_ID)).toBeTruthy();
  });

  it('Should preserve a custom type', () => {
    render(
      <DrawerRoot>
        <DrawerClose data-testid={CLOSE_TEST_ID} type='submit'>
          Close
        </DrawerClose>
      </DrawerRoot>
    );
    expect(screen.getByTestId(CLOSE_TEST_ID).getAttribute('type')).toBe('submit');
  });

  it('Should have no accessibility violations', async () => {
    const { container } = render(
      <DrawerRoot>
        <DrawerClose>Close drawer</DrawerClose>
      </DrawerRoot>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('Drawer state', () => {
  it('Should apply default open state', () => {
    renderDrawer({ defaultOpen: true });
    expect(screen.getByTestId(CONTENT_TEST_ID)).toBeTruthy();
    expect(screen.getByTestId(TRIGGER_TEST_ID).getAttribute('aria-expanded')).toBe('true');
  });

  it('Should call onOpenChange when opened', () => {
    const onOpenChange = vi.fn();
    renderDrawer({ onOpenChange });
    fireEvent.click(screen.getByTestId(TRIGGER_TEST_ID));
    expect(onOpenChange).toHaveBeenCalledTimes(1);
    expect(onOpenChange).toHaveBeenCalledWith(true);
  });

  it('Should call onOpenChange when closed', () => {
    const onOpenChange = vi.fn();
    renderDrawer({ defaultOpen: true, onOpenChange });
    fireEvent.click(screen.getByTestId(CLOSE_TEST_ID));
    expect(onOpenChange).toHaveBeenCalledTimes(1);
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('Should support controlled open state', () => {
    const { rerender } = render(
      <DrawerRoot open={false}>
        <DrawerPortal>
          <DrawerContent aria-label='Drawer' data-testid={CONTENT_TEST_ID} />
        </DrawerPortal>
      </DrawerRoot>
    );
    expect(screen.queryByTestId(CONTENT_TEST_ID)).toBeNull();
    rerender(
      <DrawerRoot open>
        <DrawerPortal>
          <DrawerContent aria-label='Drawer' data-testid={CONTENT_TEST_ID} />
        </DrawerPortal>
      </DrawerRoot>
    );
    expect(screen.getByTestId(CONTENT_TEST_ID)).toBeTruthy();
  });

  it('Should support controlled active snap point', () => {
    const { rerender } = render(
      <DrawerRoot defaultOpen activeSnapPoint={0.4} snapPoints={[0.4, 1]}>
        <DrawerPortal>
          <DrawerContent aria-label='Drawer' data-testid={CONTENT_TEST_ID} />
        </DrawerPortal>
      </DrawerRoot>
    );
    expect(screen.getByTestId(CONTENT_TEST_ID).getAttribute('data-expanded')).toBeNull();
    rerender(
      <DrawerRoot defaultOpen activeSnapPoint={1} snapPoints={[0.4, 1]}>
        <DrawerPortal>
          <DrawerContent aria-label='Drawer' data-testid={CONTENT_TEST_ID} />
        </DrawerPortal>
      </DrawerRoot>
    );
    expect(screen.getByTestId(CONTENT_TEST_ID).getAttribute('data-expanded')).toBe('true');
  });
});

describe('Drawer dismiss', () => {
  it('Should close on Escape', () => {
    renderDrawer({ defaultOpen: true });
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByTestId(CONTENT_TEST_ID)).toBeNull();
  });

  it('Should not close on Escape when not dismissible', () => {
    renderDrawer({ defaultOpen: true, dismissible: false });
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.getByTestId(CONTENT_TEST_ID)).toBeTruthy();
  });

  it('Should call onEscapeKeyDown', () => {
    const onEscapeKeyDown = vi.fn();
    render(
      <DrawerRoot defaultOpen>
        <DrawerPortal>
          <DrawerContent
            aria-label='Drawer'
            data-testid={CONTENT_TEST_ID}
            onEscapeKeyDown={onEscapeKeyDown}
          />
        </DrawerPortal>
      </DrawerRoot>
    );
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onEscapeKeyDown).toHaveBeenCalledTimes(1);
  });

  it('Should not close when onEscapeKeyDown prevents default', () => {
    render(
      <DrawerRoot defaultOpen>
        <DrawerPortal>
          <DrawerContent
            aria-label='Drawer'
            data-testid={CONTENT_TEST_ID}
            onEscapeKeyDown={(event) => event.preventDefault()}
          />
        </DrawerPortal>
      </DrawerRoot>
    );
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.getByTestId(CONTENT_TEST_ID)).toBeTruthy();
  });

  it('Should close on pointer down outside', () => {
    renderDrawer({ defaultOpen: true });
    fireEvent.pointerDown(document.body);
    expect(screen.queryByTestId(CONTENT_TEST_ID)).toBeNull();
  });

  it('Should not close on pointer down inside', () => {
    renderDrawer({ defaultOpen: true });
    fireEvent.pointerDown(screen.getByTestId(CONTENT_TEST_ID));
    expect(screen.getByTestId(CONTENT_TEST_ID)).toBeTruthy();
  });

  it('Should not close on pointer down outside when not dismissible', () => {
    renderDrawer({ defaultOpen: true, dismissible: false });
    fireEvent.pointerDown(document.body);
    expect(screen.getByTestId(CONTENT_TEST_ID)).toBeTruthy();
  });

  it('Should call onPointerDownOutside', () => {
    const onPointerDownOutside = vi.fn();
    render(
      <DrawerRoot defaultOpen>
        <DrawerPortal>
          <DrawerContent
            aria-label='Drawer'
            data-testid={CONTENT_TEST_ID}
            onPointerDownOutside={onPointerDownOutside}
          />
        </DrawerPortal>
      </DrawerRoot>
    );
    fireEvent.pointerDown(document.body);
    expect(onPointerDownOutside).toHaveBeenCalledTimes(1);
  });

  it('Should not close when onPointerDownOutside prevents default', () => {
    render(
      <DrawerRoot defaultOpen>
        <DrawerPortal>
          <DrawerContent
            aria-label='Drawer'
            data-testid={CONTENT_TEST_ID}
            onPointerDownOutside={(event) => event.preventDefault()}
          />
        </DrawerPortal>
      </DrawerRoot>
    );
    fireEvent.pointerDown(document.body);
    expect(screen.getByTestId(CONTENT_TEST_ID)).toBeTruthy();
  });
});

describe('Drawer modal', () => {
  it('Should be modal by default', () => {
    renderDrawer({ defaultOpen: true });
    expect(screen.getByTestId(OVERLAY_TEST_ID)).toBeTruthy();
    expect(screen.getByTestId(CONTENT_TEST_ID).getAttribute('aria-modal')).toBe('true');
  });

  it('Should apply non-modal state', () => {
    renderDrawer({ defaultOpen: true, modal: false });
    expect(screen.queryByTestId(OVERLAY_TEST_ID)).toBeNull();
    expect(screen.getByTestId(CONTENT_TEST_ID).getAttribute('aria-modal')).toBe('false');
  });
});

describe('Drawer drag', () => {
  it('Should start and end dragging', () => {
    renderDrawer({
      defaultOpen: true,
      closeThreshold: 1,
      velocityThreshold: Number.POSITIVE_INFINITY
    });
    const content = screen.getByTestId(CONTENT_TEST_ID);
    setPanelSize(content);
    fireEvent.pointerDown(content, { clientX: 0, clientY: 0, isPrimary: true, pointerId: 1 });
    expect(content.getAttribute('data-swiping')).toBe('true');
    fireEvent.pointerUp(content, { clientX: 0, clientY: 0, isPrimary: true, pointerId: 1 });
    expect(content.getAttribute('data-swiping')).toBeNull();
  });

  it('Should update vertical swipe movement', () => {
    renderDrawer({
      defaultOpen: true,
      closeThreshold: 1,
      velocityThreshold: Number.POSITIVE_INFINITY
    });
    const content = screen.getByTestId(CONTENT_TEST_ID);
    setPanelSize(content);
    fireEvent.pointerDown(content, { clientX: 0, clientY: 100, isPrimary: true, pointerId: 1 });
    fireEvent.pointerMove(content, { clientX: 0, clientY: 200, isPrimary: true, pointerId: 1 });
    expect(content.style.getPropertyValue('--drawer-swipe-movement-x')).toBe('0px');
    expect(content.style.getPropertyValue('--drawer-swipe-movement-y')).not.toBe('0px');
    expect(content.style.getPropertyValue('--drawer-swipe-progress')).not.toBe('');
  });

  it('Should update horizontal swipe movement', () => {
    renderDrawer({
      defaultOpen: true,
      direction: 'right',
      closeThreshold: 1,
      velocityThreshold: Number.POSITIVE_INFINITY
    });
    const content = screen.getByTestId(CONTENT_TEST_ID);
    setPanelSize(content);
    fireEvent.pointerDown(content, { clientX: 100, clientY: 0, isPrimary: true, pointerId: 1 });
    fireEvent.pointerMove(content, { clientX: 200, clientY: 0, isPrimary: true, pointerId: 1 });
    expect(content.style.getPropertyValue('--drawer-swipe-movement-x')).not.toBe('0px');
    expect(content.style.getPropertyValue('--drawer-swipe-movement-y')).toBe('0px');
  });

  it('Should close when dragged past close threshold', () => {
    const onOpenChange = vi.fn();
    renderDrawer({
      defaultOpen: true,
      closeThreshold: 0.25,
      velocityThreshold: Number.POSITIVE_INFINITY,
      onOpenChange
    });
    const content = screen.getByTestId(CONTENT_TEST_ID);
    setPanelSize(content, { height: 400 });
    swipe(content, { startY: 0, endY: 150 });
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('Should not close below close threshold', () => {
    const onOpenChange = vi.fn();
    renderDrawer({
      defaultOpen: true,
      closeThreshold: 0.5,
      velocityThreshold: Number.POSITIVE_INFINITY,
      onOpenChange
    });
    const content = screen.getByTestId(CONTENT_TEST_ID);
    setPanelSize(content, { height: 400 });
    swipe(content, { startY: 0, endY: 50 });
    expect(onOpenChange).not.toHaveBeenCalledWith(false);
  });

  it('Should not drag when draggable is false', () => {
    const onOpenChange = vi.fn();
    renderDrawer({ defaultOpen: true, draggable: false, onOpenChange });
    const content = screen.getByTestId(CONTENT_TEST_ID);
    setPanelSize(content);
    swipe(content, { startY: 0, endY: 300 });
    expect(content.getAttribute('data-swiping')).toBeNull();
    expect(content.style.getPropertyValue('--drawer-swipe-movement-y')).toBe('');
    expect(onOpenChange).not.toHaveBeenCalled();
  });

  it('Should drag but not close when dismissible is false', () => {
    const onOpenChange = vi.fn();
    renderDrawer({
      defaultOpen: true,
      dismissible: false,
      closeThreshold: 0.25,
      velocityThreshold: Number.POSITIVE_INFINITY,
      onOpenChange
    });
    const content = screen.getByTestId(CONTENT_TEST_ID);
    setPanelSize(content, { height: 400 });
    fireEvent.pointerDown(content, { clientX: 0, clientY: 0, isPrimary: true, pointerId: 1 });
    fireEvent.pointerMove(content, { clientX: 0, clientY: 200, isPrimary: true, pointerId: 1 });
    expect(content.getAttribute('data-swiping')).toBe('true');
    expect(content.style.getPropertyValue('--drawer-swipe-movement-y')).not.toBe('0px');
    fireEvent.pointerUp(content, { clientX: 0, clientY: 200, isPrimary: true, pointerId: 1 });
    expect(onOpenChange).not.toHaveBeenCalledWith(false);
    expect(screen.getByTestId(CONTENT_TEST_ID)).toBeTruthy();
  });

  it('Should only drag from handle when handleOnly is true', () => {
    const onOpenChange = vi.fn();
    renderDrawer({
      defaultOpen: true,
      handleOnly: true,
      closeThreshold: 0.25,
      velocityThreshold: Number.POSITIVE_INFINITY,
      onOpenChange
    });
    const content = screen.getByTestId(CONTENT_TEST_ID);
    const handle = screen.getByTestId(HANDLE_TEST_ID);
    setPanelSize(content, { height: 400 });
    swipe(content, { startY: 0, endY: 200 });
    expect(onOpenChange).not.toHaveBeenCalled();
    swipe(handle, { startY: 0, endY: 200 });
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
});

describe('Drawer snap points', () => {
  it('Should use first snap point by default', () => {
    renderDrawer({ defaultOpen: true, snapPoints: [0.4, 0.8, 1] });
    expect(screen.getByTestId(CONTENT_TEST_ID).getAttribute('data-expanded')).toBeNull();
  });

  it('Should apply defaultActiveSnapPoint', () => {
    renderDrawer({ defaultOpen: true, snapPoints: [0.4, 0.8, 1], defaultActiveSnapPoint: 1 });
    expect(screen.getByTestId(CONTENT_TEST_ID).getAttribute('data-expanded')).toBe('true');
  });

  it('Should change active snap point after drag', () => {
    const onActiveSnapPointChange = vi.fn();
    renderDrawer({
      defaultOpen: true,
      snapPoints: [0.4, 0.8, 1],
      defaultActiveSnapPoint: 0.4,
      dismissible: false,
      velocityThreshold: Number.POSITIVE_INFINITY,
      onActiveSnapPointChange
    });
    const content = screen.getByTestId(CONTENT_TEST_ID);
    setPanelSize(content, { height: 400 });
    swipe(content, { startY: 200, endY: 0 });
    expect(onActiveSnapPointChange).toHaveBeenCalled();
  });

  it('Should not change active snap point when released at the same point', () => {
    const onActiveSnapPointChange = vi.fn();
    renderDrawer({
      defaultOpen: true,
      snapPoints: [0.4, 0.8, 1],
      defaultActiveSnapPoint: 0.4,
      dismissible: false,
      velocityThreshold: Number.POSITIVE_INFINITY,
      onActiveSnapPointChange
    });
    const content = screen.getByTestId(CONTENT_TEST_ID);
    setPanelSize(content, { height: 400 });
    swipe(content, { startY: 0, endY: 0 });
    expect(onActiveSnapPointChange).not.toHaveBeenCalled();
  });

  it('Should close below the smallest snap point', () => {
    const onOpenChange = vi.fn();
    renderDrawer({
      defaultOpen: true,
      snapPoints: [0.4, 0.8, 1],
      defaultActiveSnapPoint: 0.4,
      closeThreshold: 0.25,
      velocityThreshold: Number.POSITIVE_INFINITY,
      onOpenChange
    });
    const content = screen.getByTestId(CONTENT_TEST_ID);
    setPanelSize(content, { height: 400 });
    swipe(content, { startY: 0, endY: 100 });
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('Should not close below the smallest snap point when not dismissible', () => {
    const onOpenChange = vi.fn();
    renderDrawer({
      defaultOpen: true,
      snapPoints: [0.4, 0.8, 1],
      defaultActiveSnapPoint: 0.4,
      dismissible: false,
      closeThreshold: 0.25,
      velocityThreshold: Number.POSITIVE_INFINITY,
      onOpenChange
    });
    const content = screen.getByTestId(CONTENT_TEST_ID);
    setPanelSize(content, { height: 400 });
    swipe(content, { startY: 0, endY: 200 });
    expect(onOpenChange).not.toHaveBeenCalledWith(false);
  });
});

describe('getCloseOffset', () => {
  it('Should resolve top direction', () => {
    expect(getCloseOffset('top', 100, 200)).toBe(200);
  });

  it('Should resolve left direction', () => {
    expect(getCloseOffset('left', 100, 200)).toBe(100);
  });
});

describe('resolveSnapPoint', () => {
  it('Should resolve px value', () => {
    expect(resolveSnapPoint('240px', 400)).toBe(240);
  });

  it('Should resolve rem value', () => {
    const previousFontSize = document.documentElement.style.fontSize;
    document.documentElement.style.fontSize = '20px';
    expect(resolveSnapPoint('10rem', 400)).toBe(200);
    document.documentElement.style.fontSize = previousFontSize;
  });

  it('Should fallback to 16px for invalid root font size', () => {
    const previousFontSize = document.documentElement.style.fontSize;
    document.documentElement.style.fontSize = 'invalid';
    expect(resolveSnapPoint('2rem', 400)).toBe(32);
    document.documentElement.style.fontSize = previousFontSize;
  });

  it('Should resolve numeric fraction string', () => {
    expect(resolveSnapPoint('0.5', 400)).toBe(200);
  });

  it('Should resolve numeric pixel string', () => {
    expect(resolveSnapPoint('200', 400)).toBe(200);
  });

  it('Should trim string values', () => {
    expect(resolveSnapPoint(' 200px ', 400)).toBe(200);
  });

  it('Should return zero for invalid value', () => {
    expect(resolveSnapPoint('invalid', 400)).toBe(0);
  });
});

describe('getClosestSnapIndex', () => {
  it('Should move to previous snap point for positive velocity', () => {
    expect(
      getClosestSnapIndex({
        points: [0.25, 0.5, 1],
        panelSize: 400,
        currentOffset: 200,
        velocity: 1,
        velocityThreshold: 0.4,
        snapToSequentialPoint: false,
        activeIndex: 1
      })
    ).toBe(0);
  });

  it('Should move to next snap point for negative velocity', () => {
    expect(
      getClosestSnapIndex({
        points: [0.25, 0.5, 1],
        panelSize: 400,
        currentOffset: 200,
        velocity: -1,
        velocityThreshold: 0.4,
        snapToSequentialPoint: false,
        activeIndex: 1
      })
    ).toBe(2);
  });

  it('Should not move before first snap point', () => {
    expect(
      getClosestSnapIndex({
        points: [0.25, 0.5, 1],
        panelSize: 400,
        currentOffset: 300,
        velocity: 1,
        velocityThreshold: 0.4,
        snapToSequentialPoint: false,
        activeIndex: 0
      })
    ).toBe(0);
  });

  it('Should not move past last snap point', () => {
    expect(
      getClosestSnapIndex({
        points: [0.25, 0.5, 1],
        panelSize: 400,
        currentOffset: 0,
        velocity: -1,
        velocityThreshold: 0.4,
        snapToSequentialPoint: false,
        activeIndex: 2
      })
    ).toBe(2);
  });

  it('Should use closest snap point when sequential snapping is enabled', () => {
    expect(
      getClosestSnapIndex({
        points: [0.25, 0.5, 1],
        panelSize: 400,
        currentOffset: 190,
        velocity: 10,
        velocityThreshold: 0.4,
        snapToSequentialPoint: true,
        activeIndex: 0
      })
    ).toBe(1);
  });
});

describe('getOverlayProgress', () => {
  it('Should return one without snap points', () => {
    expect(
      getOverlayProgress({ points: [], panelSize: 400, currentOffset: 0, fadeFromIndex: 0 })
    ).toBe(1);
  });

  it('Should return one when panel size is zero', () => {
    expect(
      getOverlayProgress({ points: [0.5, 1], panelSize: 0, currentOffset: 0, fadeFromIndex: 0 })
    ).toBe(1);
  });

  it('Should return zero at fade offset', () => {
    expect(
      getOverlayProgress({ points: [0.5, 1], panelSize: 400, currentOffset: 200, fadeFromIndex: 0 })
    ).toBe(0);
  });

  it('Should calculate progress between snap points', () => {
    expect(
      getOverlayProgress({
        points: [0.25, 0.5, 1],
        panelSize: 400,
        currentOffset: 100,
        fadeFromIndex: 1
      })
    ).toBe(0.5);
  });

  it('Should clamp negative fade index', () => {
    expect(
      getOverlayProgress({ points: [0.5, 1], panelSize: 400, currentOffset: 0, fadeFromIndex: -10 })
    ).toBe(1);
  });

  it('Should clamp fade index above points length', () => {
    expect(
      getOverlayProgress({ points: [0.5, 1], panelSize: 400, currentOffset: 0, fadeFromIndex: 10 })
    ).toBe(0);
  });

  it('Should return one when fade range is zero', () => {
    expect(
      getOverlayProgress({ points: [1], panelSize: 400, currentOffset: -1, fadeFromIndex: 0 })
    ).toBe(1);
  });
});
