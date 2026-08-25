import { useState } from 'react';

import preview from '../../../../.storybook/preview';
import { Button } from '../../atoms/button/button';
import { Input } from '../../atoms/input/input';
import { Field, FieldLabel } from '../field/field';
import { GiantButton } from '../giant-button/giant-button';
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
  DrawerTrigger
} from './drawer';

const meta = preview.meta({
  component: DrawerRoot,
  tags: ['autodocs'],
  args: {
    direction: 'bottom',
    modal: true,
    dismissible: true,
    handleOnly: false
  },
  argTypes: {
    direction: {
      control: 'radio',
      options: ['top', 'right', 'bottom', 'left']
    },
    modal: {
      control: 'boolean'
    },
    dismissible: {
      control: 'boolean'
    },
    handleOnly: {
      control: 'boolean'
    },
    snapToSequentialPoint: {
      control: 'boolean'
    }
  }
});

export const Playground = meta.story({
  render: (args) => (
    <DrawerRoot {...args}>
      <DrawerTrigger asChild>
        <Button>Открыть drawer</Button>
      </DrawerTrigger>
      <DrawerPortal>
        <DrawerOverlay />
        <DrawerContent>
          <DrawerHandle />
          <DrawerHeader>
            <DrawerTitle>Заголовок</DrawerTitle>
            <DrawerClose asChild aria-label='Закрыть'>
              <Button size='sm' variant='ghost'>
                ✕
              </Button>
            </DrawerClose>
          </DrawerHeader>
          <DrawerBody>
            <DrawerDescription>
              Это выезжающая панель. Закрыть можно крестиком, кликом по фону или клавишей Escape.
            </DrawerDescription>
          </DrawerBody>
          <DrawerFooter>
            <DrawerClose asChild>
              <GiantButton>Понятно</GiantButton>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </DrawerPortal>
    </DrawerRoot>
  )
});

export const EditProfile = meta.story({
  name: 'Форма: редактирование данных',
  render: (args) => (
    <DrawerRoot {...args} direction='bottom'>
      <DrawerTrigger asChild>
        <Button>Редактировать профиль</Button>
      </DrawerTrigger>
      <DrawerPortal>
        <DrawerOverlay />
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Редактирование данных</DrawerTitle>
            <DrawerClose asChild aria-label='Закрыть'>
              <Button size='sm' variant='ghost'>
                ✕
              </Button>
            </DrawerClose>
          </DrawerHeader>
          <DrawerBody>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <Field>
                <FieldLabel htmlFor='drawer-last-name'>Фамилия</FieldLabel>
                <Input defaultValue='Иванов' id='drawer-last-name' />
              </Field>
              <Field>
                <FieldLabel htmlFor='drawer-first-name'>Имя</FieldLabel>
                <Input defaultValue='Иван' id='drawer-first-name' />
              </Field>
              <Field>
                <FieldLabel htmlFor='drawer-middle-name'>Отчество</FieldLabel>
                <Input defaultValue='Иванович' id='drawer-middle-name' />
              </Field>
              <Field>
                <FieldLabel htmlFor='drawer-phone'>Телефон</FieldLabel>
                <Input defaultValue='+7 913 123 45 67' id='drawer-phone' />
              </Field>
              <Field>
                <FieldLabel htmlFor='drawer-email'>Email</FieldLabel>
                <Input defaultValue='juniorsbootcamp@mail.ru' id='drawer-email' type='email' />
              </Field>
            </div>
          </DrawerBody>
          <DrawerFooter>
            <DrawerClose asChild>
              <GiantButton>Обновить данные</GiantButton>
            </DrawerClose>
            <DrawerClose asChild>
              <Button variant='ghost'>Отменить</Button>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </DrawerPortal>
    </DrawerRoot>
  )
});

export const LogoutConfirm = meta.story({
  name: 'Подтверждение: выход из профиля',
  render: (args) => (
    <DrawerRoot {...args} direction='bottom'>
      <DrawerTrigger asChild>
        <Button>Выйти</Button>
      </DrawerTrigger>
      <DrawerPortal>
        <DrawerOverlay />
        <DrawerContent>
          <DrawerBody>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 16,
                textAlign: 'center',
                paddingTop: 24
              }}
            >
              <div
                aria-hidden
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 56,
                  height: 56,
                  borderRadius: '50%',
                  background: 'var(--foreground)',
                  color: 'var(--background)',
                  fontSize: 28,
                  fontWeight: 700
                }}
              >
                ?
              </div>
              <DrawerTitle>Вы уверены, что хотите выйти из профиля?</DrawerTitle>
            </div>
          </DrawerBody>
          <DrawerFooter>
            <DrawerClose asChild>
              <Button variant='ghost'>Отменить</Button>
            </DrawerClose>
            <DrawerClose asChild>
              <GiantButton>Выйти</GiantButton>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </DrawerPortal>
    </DrawerRoot>
  )
});

export const Directions = meta.story({
  parameters: {
    layout: 'padded'
  },
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
      {(['top', 'right', 'bottom', 'left'] as const).map((direction) => (
        <DrawerRoot key={direction} direction={direction}>
          <DrawerTrigger asChild>
            <Button variant='outline'>{direction}</Button>
          </DrawerTrigger>
          <DrawerPortal>
            <DrawerOverlay />
            <DrawerContent>
              <DrawerHandle />
              <DrawerHeader>
                <DrawerTitle>Direction: {direction}</DrawerTitle>
                <DrawerClose asChild aria-label='Закрыть'>
                  <Button size='sm' variant='ghost'>
                    ✕
                  </Button>
                </DrawerClose>
              </DrawerHeader>
              <DrawerBody>
                <DrawerDescription>
                  Панель выезжает с края «{direction}». Направление задаётся пропом direction на
                  Root.
                </DrawerDescription>
              </DrawerBody>
            </DrawerContent>
          </DrawerPortal>
        </DrawerRoot>
      ))}
    </div>
  )
});

const ControlledDemo = (args: Parameters<typeof DrawerRoot>[0]) => {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start' }}>
      <div style={{ fontSize: 14 }}>Состояние: {open ? 'открыт' : 'закрыт'}</div>
      <Button onClick={() => setOpen(true)}>Открыть извне</Button>

      <DrawerRoot {...args} open={open} onOpenChange={setOpen}>
        <DrawerPortal>
          <DrawerOverlay />
          <DrawerContent>
            <DrawerHandle />
            <DrawerHeader>
              <DrawerTitle>Управляемый drawer</DrawerTitle>
            </DrawerHeader>
            <DrawerBody>
              <DrawerDescription>
                Открытие/закрытие контролируется снаружи через open и onOpenChange.
              </DrawerDescription>
            </DrawerBody>
            <DrawerFooter>
              <Button onClick={() => setOpen(false)}>Закрыть</Button>
            </DrawerFooter>
          </DrawerContent>
        </DrawerPortal>
      </DrawerRoot>
    </div>
  );
};

export const Controlled = meta.story({
  render: (args) => <ControlledDemo {...args} />
});

export const NonModal = meta.story({
  name: 'Non-modal (фон активен)',
  args: {
    modal: false
  },
  render: (args) => (
    <DrawerRoot {...args} direction='right'>
      <DrawerTrigger asChild>
        <Button>Открыть non-modal</Button>
      </DrawerTrigger>
      <DrawerPortal>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Non-modal drawer</DrawerTitle>
            <DrawerClose asChild aria-label='Закрыть'>
              <Button size='sm' variant='ghost'>
                ✕
              </Button>
            </DrawerClose>
          </DrawerHeader>
          <DrawerBody>
            <DrawerDescription>
              Фокус не заперт, фон не заблокирован, overlay нет. Со страницей можно
              взаимодействовать.
            </DrawerDescription>
          </DrawerBody>
        </DrawerContent>
      </DrawerPortal>
    </DrawerRoot>
  )
});

export const HandleOnly = meta.story({
  name: 'Drag только за ручку',
  args: {
    handleOnly: true
  },
  render: (args) => (
    <DrawerRoot {...args} direction='bottom'>
      <DrawerTrigger asChild>
        <Button>Открыть (тянуть за ручку)</Button>
      </DrawerTrigger>
      <DrawerPortal>
        <DrawerOverlay />
        <DrawerContent>
          <DrawerHandle />
          <DrawerHeader>
            <DrawerTitle>Только ручка</DrawerTitle>
            <DrawerClose asChild aria-label='Закрыть'>
              <Button size='sm' variant='ghost'>
                ✕
              </Button>
            </DrawerClose>
          </DrawerHeader>
          <DrawerBody>
            <DrawerDescription>
              Свайпом закрыть можно только потянув за ручку сверху. За тело панель не
              перетаскивается — удобно, когда внутри есть скроллящийся контент.
            </DrawerDescription>
          </DrawerBody>
        </DrawerContent>
      </DrawerPortal>
    </DrawerRoot>
  )
});

export const SnapPoints = meta.story({
  name: 'Snap points',
  args: {
    snapPoints: [0.4, 0.7, 1]
  },
  render: (args) => (
    <DrawerRoot {...args} direction='bottom'>
      <DrawerTrigger asChild>
        <Button>Открыть со snap-точками</Button>
      </DrawerTrigger>
      <DrawerPortal>
        <DrawerOverlay />
        <DrawerContent>
          <DrawerHandle />
          <DrawerHeader>
            <DrawerTitle>Snap points</DrawerTitle>
            <DrawerClose asChild aria-label='Закрыть'>
              <Button size='sm' variant='ghost'>
                ✕
              </Button>
            </DrawerClose>
          </DrawerHeader>
          <DrawerBody>
            <DrawerDescription>
              Тяните за ручку, чтобы зафиксировать шторку на 40%, 70% или 100% высоты. Свайп ниже
              нижней точки закрывает панель.
            </DrawerDescription>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 16 }}>
              {Array.from({ length: 12 }, (_, index) => (
                <div
                  key={index}
                  style={{
                    height: 48,
                    borderRadius: 12,
                    background: 'var(--muted)'
                  }}
                />
              ))}
            </div>
          </DrawerBody>
        </DrawerContent>
      </DrawerPortal>
    </DrawerRoot>
  )
});
