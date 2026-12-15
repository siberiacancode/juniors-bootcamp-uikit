import preview from '../../../../.storybook/preview';
import { SavedPaymentCard } from './saved-payment-card';

const meta = preview.meta({
  component: SavedPaymentCard,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded'
  },
  args: {
    panSuffix: '0000'
  },
  argTypes: {
    panSuffix: {
      control: 'text'
    }
  }
});

export const Playground = meta.story({});

export const Matrix = meta.story({
  render: (args) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
      {['default', 'selected', 'disabled'].map((state) => (
        <div key={state} style={{ display: 'grid', gap: 8 }}>
          <small>{state}</small>
          <SavedPaymentCard
            {...args}
            disabled={state === 'disabled'}
            selected={state === 'selected'}
          />
        </div>
      ))}
    </div>
  )
});
