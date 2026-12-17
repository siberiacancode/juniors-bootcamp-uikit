import preview from '../../.storybook/preview';
import * as icons from './index';

const meta = preview.meta({
  title: 'Icons',
  component: icons.EmptyFolderIcon,
  args: { width: 32 },
  argTypes: { width: { control: { type: 'range', min: 16, max: 128, step: 8 } } },
  parameters: { layout: 'padded' }
});

export default meta;

export const Gallery = meta.story({
  render: ({ width }) => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))',
        gap: 24
      }}
    >
      {Object.entries(icons).map(([name, Icon]) => (
        <div key={name} style={{ display: 'grid', justifyItems: 'center', gap: 12 }}>
          <Icon height={width} width={width} />
          <code>{name}</code>
        </div>
      ))}
    </div>
  )
});
