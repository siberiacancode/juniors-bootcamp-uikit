import preview from '../../../../.storybook/preview';
import { NewPaymentCard } from './new-payment-card';

const meta = preview.meta({
  component: NewPaymentCard,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded'
  },
  args: {
    children: 'Новая карта'
  }
});

export const Playground = meta.story({});

export const Matrix = meta.story({
  render: (args) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
      {['default', 'selected', 'disabled'].map((state) => (
        <div key={state} style={{ display: 'grid', gap: 8 }}>
          <small>{state}</small>
          <NewPaymentCard
            {...args}
            disabled={state === 'disabled'}
            selected={state === 'selected'}
          />
        </div>
      ))}
    </div>
  )
});
