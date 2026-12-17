import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';

import type { DrawerProps } from './drawer';

import { testConformance } from '../../../../tests/describe-conformance';
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerSwipeHandle,
  DrawerTitle,
  DrawerTrigger
} from './drawer';

import styles from './drawer.module.css';

const getSlot = (slot: string) =>
  document.querySelector<HTMLElement>(`[data-slot="drawer-${slot}"]`);

const Example = (props: DrawerProps) => (
  <Drawer {...props}>
    <DrawerTrigger>Open</DrawerTrigger>
    <DrawerContent className='custom' data-testid='popup'>
      <DrawerHeader>
        <DrawerTitle>Profile</DrawerTitle>
        <DrawerClose>Close</DrawerClose>
      </DrawerHeader>
      <DrawerBody>
        <DrawerDescription>Edit your profile</DrawerDescription>
      </DrawerBody>
      <DrawerFooter>Actions</DrawerFooter>
    </DrawerContent>
  </Drawer>
);

describe('Drawer', () => {
  it('Should assign the drawer action slots', async () => {
    render(<Example defaultOpen />);
    expect(screen.getByText('Open')).toHaveAttribute('data-slot', 'drawer-trigger');
    expect(await screen.findByText('Close')).toHaveAttribute('data-slot', 'drawer-close');
  });
});

describe('DrawerContent', () => {
  it('Should update the handle when showSwipeHandle changes while open', async () => {
    const { rerender } = render(<Example defaultOpen />);
    const popup = await screen.findByRole('dialog');
    expect(popup).toContainElement(getSlot('swipe-handle'));
    rerender(<Example defaultOpen showSwipeHandle={false} />);
    expect(popup).toBeInTheDocument();
    expect(getSlot('swipe-handle')).toBeNull();
  });

  it('Should require Drawer context', () => {
    expect(() => render(<DrawerContent />)).toThrow(
      'Drawer components must be used within <Drawer>'
    );
  });

  it('Should render a modal bottom drawer in a portal by default', async () => {
    render(<Example defaultOpen />);
    const popup = await screen.findByRole('dialog');
    expect(getSlot('portal')).toContainElement(popup);
    expect(getSlot('viewport')).toHaveClass(styles.viewport);
    expect(getSlot('viewport')).toHaveAttribute('data-modal', 'true');
    expect(getSlot('overlay')).toHaveClass(styles.overlay);
    expect(getSlot('overlay')).not.toHaveAttribute('data-snap-points');
    expect(popup).toHaveClass(styles.popup, 'custom');
    expect(popup).toHaveAttribute('data-slot', 'drawer-popup');
    expect(popup).toHaveAttribute('data-testid', 'popup');
    expect(popup).toHaveAttribute('data-swipe-direction', 'down');
    expect(popup).toHaveAttribute('data-swipe-axis', 'y');
    expect(popup).not.toHaveAttribute('data-snap-points');
    expect(getSlot('swipe-handle')).toHaveAttribute('aria-hidden', 'true');
    expect(getSlot('content')).toHaveClass(styles.content);
    expect(getSlot('content')).toHaveTextContent('Actions');
  });

  (['left', 'right'] as const).forEach((direction) => {
    it(`Should hide the handle for ${direction} panels`, async () => {
      render(<Example defaultOpen swipeDirection={direction} />);
      const popup = await screen.findByRole('dialog');
      expect(popup).toHaveAttribute('data-swipe-direction', direction);
      expect(popup).toHaveAttribute('data-swipe-axis', 'x');
      expect(getSlot('swipe-handle')).toBeNull();
    });
  });

  it('Should allow hiding the handle on vertical drawers', async () => {
    render(<Example defaultOpen showSwipeHandle={false} swipeDirection='up' />);
    const popup = await screen.findByRole('dialog');
    expect(popup).toHaveAttribute('data-swipe-direction', 'up');
    expect(popup).toHaveAttribute('data-swipe-axis', 'y');
    expect(getSlot('swipe-handle')).toBeNull();
  });

  ([false, 'trap-focus'] as const).forEach((modal) => {
    it(`Should omit the overlay for modal=${modal}`, async () => {
      render(<Example defaultOpen modal={modal} />);
      await screen.findByRole('dialog');
      expect(getSlot('viewport')).toHaveAttribute('data-modal', String(modal));
      expect(getSlot('overlay')).toBeNull();
    });
  });

  it('Should mark the drawer layers with snap points', async () => {
    render(<Example defaultOpen snapPoints={[0.5, 1]} />);
    const popup = await screen.findByRole('dialog');
    expect(popup).toHaveAttribute('data-snap-points', '');
    expect(getSlot('overlay')).toHaveAttribute('data-snap-points', '');
  });
});

describe('DrawerSwipeHandle', () => {
  testConformance(<DrawerSwipeHandle />, {
    tag: 'DIV',
    slot: 'drawer-swipe-handle',
    rootClass: styles.handle
  });
});

describe('DrawerHeader', () => {
  testConformance(<DrawerHeader>Text</DrawerHeader>, {
    tag: 'DIV',
    slot: 'drawer-header',
    rootClass: styles.header
  });
});

describe('DrawerTitle', () => {
  testConformance(<DrawerTitle>Text</DrawerTitle>, {
    tag: 'H2',
    slot: 'drawer-title',
    rootClass: styles.title,
    wrapper: (node) => <Drawer>{node}</Drawer>
  });
});

describe('DrawerDescription', () => {
  testConformance(<DrawerDescription>Text</DrawerDescription>, {
    tag: 'P',
    slot: 'drawer-description',
    rootClass: styles.description,
    wrapper: (node) => <Drawer>{node}</Drawer>
  });
});

describe('DrawerBody', () => {
  testConformance(<DrawerBody>Text</DrawerBody>, {
    tag: 'DIV',
    slot: 'drawer-body',
    rootClass: styles.body
  });
});

describe('DrawerFooter', () => {
  testConformance(<DrawerFooter>Text</DrawerFooter>, {
    tag: 'DIV',
    slot: 'drawer-footer',
    rootClass: styles.footer
  });
});

describe('Drawer a11y', () => {
  it('Should have no accessibility violations', async () => {
    const { baseElement } = render(<Example defaultOpen />);
    await screen.findByRole('dialog');
    expect(await axe(baseElement)).toHaveNoViolations();
  });
});
