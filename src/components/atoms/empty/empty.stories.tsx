import preview from '../../../../.storybook/preview';
import { EmptyFolderIcon, PackageIcon } from '../../../icons';
import { Button } from '../button/button';
import { Empty, EmptyDescription, EmptyTitle } from './empty';

const meta = preview.meta({
  component: Empty,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded'
  }
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Empty {...args}>
      <EmptyFolderIcon height={80} width={80} />
      <EmptyTitle>Folder is empty</EmptyTitle>
      <EmptyDescription>Add files to see them here.</EmptyDescription>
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
        <EmptyTitle>No results</EmptyTitle>
      </Empty>
      <Empty>
        <EmptyTitle>No favorites yet</EmptyTitle>
        <EmptyDescription>Save an item to find it here.</EmptyDescription>
      </Empty>
      <Empty>
        <PackageIcon height={64} width={64} />
        <EmptyTitle>No orders yet</EmptyTitle>
        <EmptyDescription>Your orders will appear here.</EmptyDescription>
        <Button>Browse products</Button>
      </Empty>
    </div>
  )
});
