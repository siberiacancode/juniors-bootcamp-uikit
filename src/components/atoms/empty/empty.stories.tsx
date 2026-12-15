import preview from '../../../../.storybook/preview';
import { Button } from '../button/button';
import { Empty, EmptyDescription, EmptyTitle } from './empty';

const meta = preview.meta({
  component: Empty,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded'
  }
});

export const Playground = meta.story({
  render: () => (
    <Empty>
      <EmptyTitle>Title</EmptyTitle>
      <EmptyDescription>Description text</EmptyDescription>
    </Empty>
  )
});

export const Matrix = meta.story({
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,300px),1fr))',
        gap: 24
      }}
    >
      <Empty>
        <EmptyTitle>Title</EmptyTitle>
      </Empty>
      <Empty>
        <EmptyTitle>Title</EmptyTitle>
        <EmptyDescription>Description text</EmptyDescription>
      </Empty>
      <Empty>
        <EmptyTitle>Title</EmptyTitle>
        <EmptyDescription>Description text</EmptyDescription>
        <Button>Action</Button>
      </Empty>
    </div>
  )
});
