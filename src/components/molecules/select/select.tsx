'use client';

import type { ComponentProps } from 'react';

import { Select as SelectPrimitive } from '@base-ui/react/select';
import { cn } from '@siberiacancode/reactuse';
import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from 'lucide-react';

import type { InputSize } from '../../atoms/input/input';

import styles from './select.module.css';

export type SelectSize = InputSize;

export const Select = SelectPrimitive.Root;

export type SelectGroupProps = SelectPrimitive.Group.Props;

export const SelectGroup = ({ className, ...props }: SelectGroupProps) => (
  <SelectPrimitive.Group
    className={cn(styles.group, className)}
    data-slot='select-group'
    {...props}
  />
);

export type SelectValueProps = SelectPrimitive.Value.Props;

export const SelectValue = ({ className, ...props }: SelectValueProps) => (
  <SelectPrimitive.Value
    className={cn(styles.value, className)}
    data-slot='select-value'
    {...props}
  />
);

export interface SelectTriggerProps extends SelectPrimitive.Trigger.Props {
  size?: SelectSize;
}

export const SelectTrigger = ({
  className,
  size = 'md',
  children,
  ...props
}: SelectTriggerProps) => (
  <SelectPrimitive.Trigger
    className={cn(styles.trigger, styles[size], className)}
    data-size={size}
    data-slot='select-trigger'
    {...props}
  >
    {children}
    <SelectPrimitive.Icon className={styles.icon} render={<ChevronDownIcon />} />
  </SelectPrimitive.Trigger>
);

export type SelectScrollUpButtonProps = ComponentProps<typeof SelectPrimitive.ScrollUpArrow>;

export type SelectScrollButtonProps = SelectScrollUpButtonProps;

export const SelectScrollUpButton = ({ className, ...props }: SelectScrollUpButtonProps) => (
  <SelectPrimitive.ScrollUpArrow
    className={cn(styles.scroll_button, styles.scroll_up, className)}
    data-slot='select-scroll-up-button'
    {...props}
  >
    <ChevronUpIcon />
  </SelectPrimitive.ScrollUpArrow>
);

export type SelectScrollDownButtonProps = ComponentProps<typeof SelectPrimitive.ScrollDownArrow>;

export const SelectScrollDownButton = ({ className, ...props }: SelectScrollDownButtonProps) => (
  <SelectPrimitive.ScrollDownArrow
    className={cn(styles.scroll_button, styles.scroll_down, className)}
    data-slot='select-scroll-down-button'
    {...props}
  >
    <ChevronDownIcon />
  </SelectPrimitive.ScrollDownArrow>
);

export type SelectContentProps = SelectPrimitive.Popup.Props &
  Pick<
    SelectPrimitive.Positioner.Props,
    'align' | 'alignItemWithTrigger' | 'alignOffset' | 'side' | 'sideOffset'
  >;

export const SelectContent = ({
  className,
  children,
  side = 'bottom',
  sideOffset = 8,
  align = 'start',
  alignOffset = 0,
  alignItemWithTrigger = false,
  ...props
}: SelectContentProps) => (
  <SelectPrimitive.Portal>
    <SelectPrimitive.Positioner
      align={align}
      alignItemWithTrigger={alignItemWithTrigger}
      alignOffset={alignOffset}
      className={styles.positioner}
      side={side}
      sideOffset={sideOffset}
    >
      <SelectPrimitive.Popup
        className={cn(styles.content, className)}
        data-align-trigger={alignItemWithTrigger}
        data-slot='select-content'
        {...props}
      >
        <SelectScrollUpButton />
        <SelectPrimitive.List className={styles.list}>{children}</SelectPrimitive.List>
        <SelectScrollDownButton />
      </SelectPrimitive.Popup>
    </SelectPrimitive.Positioner>
  </SelectPrimitive.Portal>
);

export type SelectLabelProps = SelectPrimitive.GroupLabel.Props;

export const SelectLabel = ({ className, ...props }: SelectLabelProps) => (
  <SelectPrimitive.GroupLabel
    className={cn(styles.label, className)}
    data-slot='select-label'
    {...props}
  />
);

export type SelectItemProps = SelectPrimitive.Item.Props;

export const SelectItem = ({ className, children, ...props }: SelectItemProps) => (
  <SelectPrimitive.Item className={cn(styles.item, className)} data-slot='select-item' {...props}>
    <SelectPrimitive.ItemText className={styles.item_text}>{children}</SelectPrimitive.ItemText>
    <SelectPrimitive.ItemIndicator className={styles.item_indicator} render={<CheckIcon />} />
  </SelectPrimitive.Item>
);

export type SelectSeparatorProps = SelectPrimitive.Separator.Props;

export const SelectSeparator = ({ className, ...props }: SelectSeparatorProps) => (
  <SelectPrimitive.Separator
    className={cn(styles.separator, className)}
    data-slot='select-separator'
    {...props}
  />
);
