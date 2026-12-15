import preview from '../../../../.storybook/preview';
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage
} from './avatar';

const GITHUB_AVATAR_SRC = 'https://github.com/debabin.png';
const BROKEN_AVATAR_SRC = 'https://broken.example/avatar.png';

const meta = preview.meta({
  component: Avatar,
  tags: ['autodocs']
});

export const Playground = meta.story({
  render: () => (
    <Avatar>
      <AvatarImage alt='debabin' src={GITHUB_AVATAR_SRC} />
      <AvatarFallback>DB</AvatarFallback>
    </Avatar>
  )
});

const SIZES = [24, 32, 48];
const GROUPS = [
  { label: 'Default' },
  { label: 'With count', count: '+5' },
  { label: 'Spacing −4', spacing: -4 },
  { label: 'Spacing −16', spacing: -16 }
];

export const Matrix = meta.story({
  parameters: { layout: 'padded' },
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      {SIZES.map((size) => (
        <div
          key={size}
          style={{ display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}
        >
          <small>{size}px</small>
          {['Image', 'Broken image', 'Fallback', 'Delayed fallback', 'Online', 'Busy'].map(
            (state) => (
              <div
                key={state}
                style={{ display: 'grid', gap: 8, justifyItems: 'center', width: 112 }}
              >
                <small>{state}</small>
                <Avatar style={{ width: size, height: size, fontSize: size * 0.4 }}>
                  {(state === 'Image' || state === 'Online') && (
                    <AvatarImage alt='debabin' src={GITHUB_AVATAR_SRC} />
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
                      placement='top-right'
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
            <AvatarGroup spacing={group.spacing}>
              <Avatar>
                <AvatarImage alt='debabin' src={GITHUB_AVATAR_SRC} />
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
