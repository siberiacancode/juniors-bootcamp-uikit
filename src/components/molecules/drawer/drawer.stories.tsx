import { useDisclosure } from '@siberiacancode/reactuse';
import { XIcon } from 'lucide-react';

import preview from '../../../../.storybook/preview';
import { Button } from '../../atoms/button/button';
import { IconButton } from '../../atoms/icon-button/icon-button';
import { Input } from '../../atoms/input/input';
import { Field, FieldLabel } from '../field/field';
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger
} from './drawer';

const DIRECTIONS = ['down', 'up', 'left', 'right'] as const;
const MATRIX_STATES = ['modal', 'non-modal', 'trap-focus'] as const;

const meta = preview.meta({
  component: Drawer,
  tags: ['autodocs'],
  args: { swipeDirection: 'down', modal: true, showSwipeHandle: true },
  argTypes: {
    swipeDirection: { control: 'radio', options: DIRECTIONS },
    modal: { control: 'radio', options: [true, false, 'trap-focus'] },
    showSwipeHandle: { control: 'boolean' }
  },
  parameters: { layout: 'centered' }
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Drawer {...args}>
      <DrawerTrigger render={<Button />}>Open drawer</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Drawer</DrawerTitle>
          <DrawerClose aria-label='Close' render={<IconButton shape='round' variant='secondary' />}>
            <XIcon aria-hidden='true' size={20} />
          </DrawerClose>
        </DrawerHeader>
        <DrawerBody>
          <DrawerDescription>
            Use the close button, swipe, or press Escape to close the drawer.
          </DrawerDescription>
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose render={<Button />}>Done</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
});

const ControlledDemo = () => {
  const drawer = useDisclosure();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start' }}>
      <div style={{ fontSize: 14 }}>State: {drawer.opened ? 'open' : 'closed'}</div>
      <Button onClick={drawer.open}>Open controlled drawer</Button>

      <Drawer open={drawer.opened} onOpenChange={drawer.toggle}>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Controlled drawer</DrawerTitle>
          </DrawerHeader>
          <DrawerBody>
            <DrawerDescription>
              The parent controls this drawer through open and onOpenChange.
            </DrawerDescription>
          </DrawerBody>
          <DrawerFooter>
            <Button onClick={drawer.close}>Close</Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  );
};

export const Matrix = meta.story({
  parameters: { layout: 'padded' },
  render: () => (
    <div style={{ display: 'grid', gap: 32, maxWidth: 1100 }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
          gap: 32
        }}
      >
        {DIRECTIONS.map((direction) => (
          <div
            key={direction}
            style={{ display: 'grid', alignContent: 'start', justifyItems: 'start', gap: 20 }}
          >
            <div style={{ fontSize: 12, opacity: 0.5 }}>{direction.toUpperCase()}</div>
            {MATRIX_STATES.map((state) => (
              <Drawer
                key={state}
                modal={state === 'trap-focus' ? state : state === 'modal'}
                swipeDirection={direction}
              >
                <DrawerTrigger render={<Button />}>{state}</DrawerTrigger>
                <DrawerContent>
                  <DrawerHeader>
                    <DrawerTitle>{direction} drawer</DrawerTitle>
                  </DrawerHeader>
                  <DrawerBody>
                    <DrawerDescription>{state}</DrawerDescription>
                  </DrawerBody>
                  <DrawerFooter>
                    <DrawerClose render={<Button />}>Close</DrawerClose>
                  </DrawerFooter>
                </DrawerContent>
              </Drawer>
            ))}
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
        <Drawer showSwipeHandle={false}>
          <DrawerTrigger render={<Button />}>Sign out (no handle)</DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Are you sure you want to sign out?</DrawerTitle>
            </DrawerHeader>
            <DrawerFooter>
              <DrawerClose render={<Button variant='ghost' />}>Cancel</DrawerClose>
              <DrawerClose render={<Button />}>Sign out</DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
        <Drawer snapPoints={[0.4, 0.7, 1]}>
          <DrawerTrigger render={<Button />}>Snap points</DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Snap points</DrawerTitle>
              <DrawerClose
                aria-label='Close'
                render={<IconButton shape='round' variant='secondary' />}
              >
                <XIcon aria-hidden='true' size={20} />
              </DrawerClose>
            </DrawerHeader>
            <DrawerBody>
              <DrawerDescription>Drag the handle to snap to 40%, 70%, or 100%.</DrawerDescription>
            </DrawerBody>
          </DrawerContent>
        </Drawer>
        <Drawer>
          <DrawerTrigger render={<Button />}>Edit profile</DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Edit profile</DrawerTitle>
            </DrawerHeader>
            <DrawerBody>
              <Field>
                <FieldLabel>Name</FieldLabel>
                <Input defaultValue='Alex Smith' />
              </Field>
            </DrawerBody>
            <DrawerFooter>
              <DrawerClose render={<Button />}>Save changes</DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </div>
      <ControlledDemo />
    </div>
  )
});
