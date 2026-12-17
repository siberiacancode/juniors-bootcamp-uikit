import preview from '../../../../.storybook/preview';
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage
} from './avatar';

const AVATAR_SRC = `${import.meta.env.BASE_URL}brand/apple-touch-icon.png`;
const BROKEN_AVATAR_SRC = 'data:image/png;base64,AAAA';

const SIZES = ['sm', 'md', 'lg', 'xl'] as const;

const meta = preview.meta({
  component: Avatar,
  tags: ['autodocs'],
  args: { size: 'md' },
  argTypes: { size: { control: 'radio', options: SIZES } },
  parameters: { layout: 'centered' }
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Avatar {...args}>
      <AvatarImage alt='Juniors Bootcamp' src={AVATAR_SRC} />
      <AvatarFallback>DB</AvatarFallback>
    </Avatar>
  )
});

const GROUPS = [{ label: 'Default' }, { label: 'With count', count: '+5' }];

export const Matrix = meta.story({
  parameters: { layout: 'padded' },
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      {SIZES.map((size) => (
        <div
          key={size}
          style={{ display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}
        >
          <small>{size}</small>
          {['Image', 'Broken image', 'Fallback', 'Delayed fallback', 'Online', 'Busy'].map(
            (state) => (
              <div
                key={state}
                style={{ display: 'grid', gap: 8, justifyItems: 'center', minWidth: 112 }}
              >
                <small>{state}</small>
                <Avatar size={size}>
                  {(state === 'Image' || state === 'Online') && (
                    <AvatarImage alt='Juniors Bootcamp' src={AVATAR_SRC} />
                  )}
                  {(state === 'Broken image' || state === 'Delayed fallback') && (
                    <AvatarImage alt='Битая ссылка' src={BROKEN_AVATAR_SRC} />
                  )}
                  <AvatarFallback delay={state === 'Delayed fallback' ? 600 : undefined}>
                    DB
                  </AvatarFallback>
                  {state === 'Online' && <AvatarBadge aria-label='В сети' role='img' />}
                  {state === 'Busy' && (
                    <AvatarBadge
                      aria-label='Не беспокоить'
                      role='img'
                      style={{ background: 'var(--color-red-500)' }}
                    />
                  )}
                </Avatar>
              </div>
            )
          )}
        </div>
      ))}
      <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
        {GROUPS.map((group) => (
          <div key={group.label} style={{ display: 'grid', gap: 8 }}>
            <small>{group.label}</small>
            <AvatarGroup>
              <Avatar>
                <AvatarImage alt='Juniors Bootcamp' src={AVATAR_SRC} />
                <AvatarFallback>DB</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarFallback>AP</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarFallback>MC</AvatarFallback>
              </Avatar>
              {group.count && <AvatarGroupCount>{group.count}</AvatarGroupCount>}
            </AvatarGroup>
          </div>
        ))}
      </div>
    </div>
  )
});
