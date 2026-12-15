import preview from '../../../../.storybook/preview';
import { ChipGroup, ChipGroupItem } from './chip-group';

const meta = preview.meta({
  component: ChipGroup,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded'
  }
});

const ITEMS = ['React', 'TypeScript', 'CSS'];
const SIZES = ['md', 'sm'] as const;

export const Playground = meta.story({
  args: { type: 'single', disabled: false, orientation: 'horizontal' },
  render: ({ disabled, orientation, type }) => (
    <ChipGroup
      disabled={disabled}
      orientation={orientation}
      {...(type === 'multiple'
        ? { type, defaultValue: ['Новое'] }
        : { type, defaultValue: 'Новое' })}
    >
      {['Все', 'Новое', 'Скидки'].map((item) => (
        <ChipGroupItem key={item} value={item} variant='accent'>
          {item}
        </ChipGroupItem>
      ))}
    </ChipGroup>
  )
});

export const Matrix = meta.story({
  render: () => (
    <div
      style={{
        display: 'grid',
        gap: 32,
        gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,420px),1fr))'
      }}
    >
      {SIZES.map((size) => (
        <div key={size} style={{ display: 'grid', gap: 16 }}>
          <small>{size} · single</small>
          <ChipGroup defaultValue='React' type='single'>
            {ITEMS.map((item) => (
              <ChipGroupItem key={item} size={size} value={item} variant='accent'>
                {item}
              </ChipGroupItem>
            ))}
          </ChipGroup>
          <small>vertical</small>
          <ChipGroup defaultValue='React' orientation='vertical' type='single'>
            {ITEMS.map((item) => (
              <ChipGroupItem key={item} size={size} value={item} variant='primary'>
                {item}
              </ChipGroupItem>
            ))}
          </ChipGroup>
          {[false, true].map((disabled) => (
            <div key={String(disabled)} style={{ display: 'grid', gap: 16 }}>
              <small>{disabled ? 'disabled' : 'multiple'}</small>
              <ChipGroup defaultValue={['React', 'TypeScript']} disabled={disabled} type='multiple'>
                {ITEMS.map((item) => (
                  <ChipGroupItem key={item} size={size} value={item} variant='primary'>
                    {item}
                  </ChipGroupItem>
                ))}
              </ChipGroup>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
});
