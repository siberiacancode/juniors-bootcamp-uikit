import { Combobox as ComboboxPrimitive } from '@base-ui/react/combobox';
import { cn } from '@siberiacancode/reactuse';
import { CheckIcon, ChevronDownIcon, XIcon } from 'lucide-react';
import { useRef } from 'react';

import type { InputSize } from '../input/input';

import { Button } from '../button/button';
import { Input } from '../input/input';

import styles from './combobox.module.css';

export const Combobox = ComboboxPrimitive.Root;

export type ComboboxValueProps = ComboboxPrimitive.Value.Props;

export const ComboboxValue = (props: ComboboxValueProps) => (
  <ComboboxPrimitive.Value data-slot='combobox-value' {...props} />
);

export type ComboboxTriggerProps = ComboboxPrimitive.Trigger.Props;

export const ComboboxTrigger = ({ children, className, ...props }: ComboboxTriggerProps) => (
  <ComboboxPrimitive.Trigger
    className={cn(styles.trigger, className)}
    data-slot='combobox-trigger'
    {...props}
  >
    {children}
    <ChevronDownIcon aria-hidden='true' size={16} />
  </ComboboxPrimitive.Trigger>
);

export type ComboboxClearProps = ComboboxPrimitive.Clear.Props;

export const ComboboxClear = ({ className, ...props }: ComboboxClearProps) => (
  <ComboboxPrimitive.Clear
    aria-label='Очистить'
    className={cn(styles.clear, className)}
    data-slot='combobox-clear'
    {...props}
  >
    <XIcon aria-hidden='true' size={16} />
  </ComboboxPrimitive.Clear>
);

export type ComboboxInputProps = Omit<ComboboxPrimitive.Input.Props, 'size'> & {
  size?: InputSize;
  showTrigger?: boolean;
  showClear?: boolean;
};

export const ComboboxInput = ({
  children,
  className,
  disabled = false,
  showClear = false,
  showTrigger = true,
  size = 'md',
  ...props
}: ComboboxInputProps) => (
  <ComboboxPrimitive.InputGroup
    className={cn(styles.input_group, className)}
    data-size={size}
    data-slot='combobox-input-group'
  >
    <ComboboxPrimitive.Input
      className={styles.input}
      data-slot='combobox-input'
      disabled={disabled}
      render={<Input size={size} />}
      {...props}
    />
    {(showTrigger || showClear) && (
      <div className={styles.input_actions}>
        {showTrigger && <ComboboxTrigger aria-label='Открыть список' disabled={disabled} />}
        {showClear && <ComboboxClear disabled={disabled} />}
      </div>
    )}
    {children}
  </ComboboxPrimitive.InputGroup>
);

export type ComboboxContentProps = ComboboxPrimitive.Popup.Props &
  Pick<
    ComboboxPrimitive.Positioner.Props,
    'align' | 'alignOffset' | 'anchor' | 'side' | 'sideOffset'
  >;

export const ComboboxContent = ({
  align = 'start',
  alignOffset = 0,
  anchor,
  className,
  side = 'bottom',
  sideOffset = 8,
  ...props
}: ComboboxContentProps) => (
  <ComboboxPrimitive.Portal>
    <ComboboxPrimitive.Positioner
      align={align}
      alignOffset={alignOffset}
      anchor={anchor}
      className={styles.positioner}
      side={side}
      sideOffset={sideOffset}
    >
      <ComboboxPrimitive.Popup
        className={cn(styles.popup, className)}
        data-chips={Boolean(anchor)}
        data-slot='combobox-content'
        {...props}
      />
    </ComboboxPrimitive.Positioner>
  </ComboboxPrimitive.Portal>
);

export type ComboboxListProps = ComboboxPrimitive.List.Props;

export const ComboboxList = ({ className, ...props }: ComboboxListProps) => (
  <ComboboxPrimitive.List
    className={cn(styles.list, className)}
    data-slot='combobox-list'
    {...props}
  />
);

export type ComboboxItemProps = ComboboxPrimitive.Item.Props;

export const ComboboxItem = ({ children, className, ...props }: ComboboxItemProps) => (
  <ComboboxPrimitive.Item
    className={cn(styles.item, className)}
    data-slot='combobox-item'
    {...props}
  >
    <span className={styles.item_text}>{children}</span>
    <ComboboxPrimitive.ItemIndicator className={styles.indicator}>
      <CheckIcon aria-hidden='true' size={16} />
    </ComboboxPrimitive.ItemIndicator>
  </ComboboxPrimitive.Item>
);

export type ComboboxGroupProps = ComboboxPrimitive.Group.Props;

export const ComboboxGroup = ({ className, ...props }: ComboboxGroupProps) => (
  <ComboboxPrimitive.Group
    className={cn(styles.group, className)}
    data-slot='combobox-group'
    {...props}
  />
);

export type ComboboxLabelProps = ComboboxPrimitive.GroupLabel.Props;

export const ComboboxLabel = ({ className, ...props }: ComboboxLabelProps) => (
  <ComboboxPrimitive.GroupLabel
    className={cn(styles.group_label, className)}
    data-slot='combobox-label'
    {...props}
  />
);

export type ComboboxGroupLabelProps = ComboboxLabelProps;

export const ComboboxGroupLabel = ComboboxLabel;

export type ComboboxCollectionProps = ComboboxPrimitive.Collection.Props;

export const ComboboxCollection = (props: ComboboxCollectionProps) => (
  <ComboboxPrimitive.Collection data-slot='combobox-collection' {...props} />
);

export type ComboboxEmptyProps = ComboboxPrimitive.Empty.Props;

export const ComboboxEmpty = ({ className, ...props }: ComboboxEmptyProps) => (
  <ComboboxPrimitive.Empty
    className={cn(styles.empty, className)}
    data-slot='combobox-empty'
    {...props}
  />
);

export type ComboboxSeparatorProps = ComboboxPrimitive.Separator.Props;

export const ComboboxSeparator = ({ className, ...props }: ComboboxSeparatorProps) => (
  <ComboboxPrimitive.Separator
    className={cn(styles.separator, className)}
    data-slot='combobox-separator'
    {...props}
  />
);

export type ComboboxChipsProps = ComboboxPrimitive.Chips.Props;

export const ComboboxChips = ({ className, ...props }: ComboboxChipsProps) => (
  <ComboboxPrimitive.Chips
    className={cn(styles.chips, className)}
    data-slot='combobox-chips'
    {...props}
  />
);

export type ComboboxChipProps = ComboboxPrimitive.Chip.Props & { showRemove?: boolean };

export const ComboboxChip = ({
  children,
  className,
  showRemove = true,
  ...props
}: ComboboxChipProps) => (
  <ComboboxPrimitive.Chip
    className={cn(styles.chip, className)}
    data-slot='combobox-chip'
    {...props}
  >
    {children}
    {showRemove && (
      <ComboboxPrimitive.ChipRemove
        aria-label='Удалить'
        className={styles.chip_remove}
        data-slot='combobox-chip-remove'
        render={<Button size='sm' variant='ghost' />}
      >
        <XIcon aria-hidden='true' size={12} />
      </ComboboxPrimitive.ChipRemove>
    )}
  </ComboboxPrimitive.Chip>
);

export type ComboboxChipsInputProps = ComboboxPrimitive.Input.Props;

export const ComboboxChipsInput = ({ className, ...props }: ComboboxChipsInputProps) => (
  <ComboboxPrimitive.Input
    className={cn(styles.chips_input, className)}
    data-slot='combobox-chips-input'
    {...props}
  />
);

export function useComboboxAnchor() {
  const anchorRef = useRef<HTMLDivElement | null>(null);
  return anchorRef;
}
