import preview from '../../../../.storybook/preview';
import { Separator } from './separator';

const meta = preview.meta({
  component: Separator,
  tags: ['autodocs'],
  args: {
    orientation: 'horizontal',
    decorative: true
  },
  argTypes: {
    orientation: {
      control: 'radio',
      options: ['horizontal', 'vertical']
    },
    decorative: {
      control: 'boolean'
    }
  }
});

export const Playground = meta.story({});

export const Matrix = meta.story({
  parameters: { layout: 'padded' },
  render: () => (
    <div style={{ display: 'grid', gap: 32, justifyItems: 'start' }}>
      <div style={{ width: 240 }}>
        <Separator orientation='horizontal' />
      </div>
      <div style={{ height: 80 }}>
        <Separator orientation='vertical' />
      </div>
    </div>
  )
});
