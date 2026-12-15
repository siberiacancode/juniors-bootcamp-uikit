import preview from '../../../../.storybook/preview';
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor
} from './combobox';

const TASKS = ['Game store', 'Pizzeria', 'Car sharing', 'Cinema', 'Food delivery'];

const meta = preview.meta({
  component: ComboboxInput,
  tags: ['autodocs']
});

const SingleCombobox = () => (
  <div style={{ maxWidth: 360 }}>
    <Combobox items={TASKS}>
      <ComboboxInput showClear aria-label='Search tasks' placeholder='Search tasks' />
      <ComboboxContent>
        <ComboboxEmpty>No tasks found</ComboboxEmpty>
        <ComboboxList>
          {(item) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  </div>
);

const MultipleCombobox = () => {
  const anchorRef = useComboboxAnchor();

  return (
    <div style={{ maxWidth: 360 }}>
      <Combobox multiple defaultValue={['Pizzeria']} items={TASKS}>
        <ComboboxValue>
          {(value: string[]) => (
            <ComboboxChips ref={anchorRef} aria-label='Selected tasks'>
              {value.map((item) => (
                <ComboboxChip key={item} aria-label={item}>
                  {item}
                </ComboboxChip>
              ))}
              <ComboboxChipsInput aria-label='Search tasks' placeholder='Search tasks' />
            </ComboboxChips>
          )}
        </ComboboxValue>
        <ComboboxContent anchor={anchorRef}>
          <ComboboxEmpty>No tasks found</ComboboxEmpty>
          <ComboboxList>
            {(item) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  );
};

export const Playground = meta.story({ render: () => <SingleCombobox /> });

export const Matrix = meta.story({
  render: () => (
    <div style={{ display: 'grid', gap: 16 }}>
      <small>Single</small>
      <SingleCombobox />
      <small>Multiple</small>
      <MultipleCombobox />
    </div>
  )
});
