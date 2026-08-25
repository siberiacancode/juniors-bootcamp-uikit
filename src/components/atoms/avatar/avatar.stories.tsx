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

export const WithImage = meta.story({
  render: () => (
    <Avatar>
      <AvatarImage alt='debabin' src={GITHUB_AVATAR_SRC} />
      <AvatarFallback>DB</AvatarFallback>
    </Avatar>
  )
});

export const WithFallback = meta.story({
  render: () => (
    <Avatar>
      <AvatarImage alt='Битая ссылка' src={BROKEN_AVATAR_SRC} />
      <AvatarFallback>DB</AvatarFallback>
    </Avatar>
  )
});

export const FallbackOnly = meta.story({
  render: () => (
    <Avatar>
      <AvatarFallback>DB</AvatarFallback>
    </Avatar>
  )
});

export const DelayedFallback = meta.story({
  render: () => (
    <Avatar>
      <AvatarImage alt='Битая ссылка' src={BROKEN_AVATAR_SRC} />
      <AvatarFallback delay={600}>DB</AvatarFallback>
    </Avatar>
  )
});

export const WithBadge = meta.story({
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <Avatar>
        <AvatarImage alt='debabin' src={GITHUB_AVATAR_SRC} />
        <AvatarFallback>DB</AvatarFallback>
        <AvatarBadge aria-label='В сети' role='img' />
      </Avatar>
      <Avatar>
        <AvatarFallback>AP</AvatarFallback>
        <AvatarBadge
          aria-label='Не беспокоить'
          placement='top-right'
          role='img'
          style={{ background: 'var(--color-red-500)' }}
        />
      </Avatar>
    </div>
  )
});

export const Sizes = meta.story({
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <Avatar style={{ width: 24, height: 24 }}>
        <AvatarImage alt='debabin' src={GITHUB_AVATAR_SRC} />
        <AvatarFallback style={{ fontSize: 11 }}>DB</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage alt='debabin' src={GITHUB_AVATAR_SRC} />
        <AvatarFallback>DB</AvatarFallback>
      </Avatar>
      <Avatar style={{ width: 48, height: 48 }}>
        <AvatarImage alt='debabin' src={GITHUB_AVATAR_SRC} />
        <AvatarFallback style={{ fontSize: 18 }}>DB</AvatarFallback>
      </Avatar>
    </div>
  )
});

export const Group = meta.story({
  render: () => (
    <AvatarGroup>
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
    </AvatarGroup>
  )
});

export const GroupWithCount = meta.story({
  render: () => (
    <AvatarGroup>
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
      <AvatarGroupCount>+5</AvatarGroupCount>
    </AvatarGroup>
  )
});

export const GroupSpacing = meta.story({
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <AvatarGroup spacing={-4}>
        <Avatar>
          <AvatarFallback>DB</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>AP</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>MC</AvatarFallback>
        </Avatar>
      </AvatarGroup>
      <AvatarGroup spacing={-16}>
        <Avatar>
          <AvatarFallback>DB</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>AP</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>MC</AvatarFallback>
        </Avatar>
      </AvatarGroup>
    </div>
  )
});
