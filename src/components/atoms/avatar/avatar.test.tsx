import { act, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';

import { testConformance } from '../../../../tests/describe-conformance';
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage
} from './avatar';

import styles from './avatar.module.css';

const AVATAR_TEST_ID = 'avatar';

const IMAGE_SRC = 'https://siberiacancode.github.io/reactuse/logo.svg';

class MockImage extends EventTarget {
  static instance: MockImage;
  static complete = false;
  static naturalWidth = 0;

  complete = MockImage.complete;
  naturalWidth = MockImage.naturalWidth;

  onload: ((event: Event) => void) | null = null;
  onerror: ((event: Event) => void) | null = null;

  constructor() {
    super();
    MockImage.instance = this;
    this.addEventListener('load', (event) => this.onload?.(event));
    this.addEventListener('error', (event) => this.onerror?.(event));
  }
}

const stubLoadedImage = () => {
  MockImage.complete = true;
  MockImage.naturalWidth = 100;
};

const loadImage = () => {
  const mockImage = MockImage.instance;
  act(() => {
    mockImage.complete = true;
    mockImage.naturalWidth = 100;
    mockImage.dispatchEvent(new Event('load'));
  });
};

beforeEach(() => {
  MockImage.complete = false;
  MockImage.naturalWidth = 0;
  vi.stubGlobal('Image', MockImage);
});

afterEach(() => vi.unstubAllGlobals());

describe('Avatar', () => {
  testConformance(<Avatar />, {
    tag: 'SPAN',
    slot: 'avatar',
    rootClass: styles.avatar
  });

  it('Should use the md size by default', () => {
    render(<Avatar data-testid={AVATAR_TEST_ID} />);
    expect(screen.getByTestId(AVATAR_TEST_ID)).toHaveAttribute('data-size', 'md');
  });

  (['sm', 'md', 'lg', 'xl'] as const).forEach((size) => {
    it(`Should apply size ${size}`, () => {
      render(<Avatar data-testid={AVATAR_TEST_ID} size={size} />);
      expect(screen.getByTestId(AVATAR_TEST_ID)).toHaveAttribute('data-size', size);
    });
  });
});

describe('AvatarImage', () => {
  it('Should replace initials with the loaded image', () => {
    render(
      <Avatar>
        <AvatarImage
          alt='Alex Brown'
          className='custom'
          crossOrigin='anonymous'
          src={IMAGE_SRC}
          srcSet={`${IMAGE_SRC} 1x`}
        />
        <AvatarFallback>AB</AvatarFallback>
      </Avatar>
    );

    expect(screen.getByText('AB')).toBeVisible();
    expect(screen.queryByRole('img')).not.toBeInTheDocument();

    loadImage();

    const image = screen.getByRole('img', { name: 'Alex Brown' });
    expect(image).toHaveClass(styles.avatar_image, 'custom');
    expect(image).toHaveAttribute('data-slot', 'avatar-image');
    expect(image).toHaveAttribute('src', IMAGE_SRC);
    expect(image).toHaveAttribute('crossorigin', 'anonymous');
    expect(image).toHaveAttribute('srcset', `${IMAGE_SRC} 1x`);
    expect(screen.queryByText('AB')).not.toBeInTheDocument();
  });
});

describe('AvatarFallback', () => {
  testConformance(<AvatarFallback>AB</AvatarFallback>, {
    tag: 'SPAN',
    slot: 'avatar-fallback',
    rootClass: styles.avatar_fallback,
    wrapper: (node) => <Avatar>{node}</Avatar>
  });

  it('Should show initials when the image fails to load', () => {
    render(
      <Avatar>
        <AvatarImage alt='Alex Brown' src={IMAGE_SRC} />
        <AvatarFallback>AB</AvatarFallback>
      </Avatar>
    );

    act(() => {
      MockImage.instance.dispatchEvent(new Event('error'));
    });

    expect(screen.getByText('AB')).toBeVisible();
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });
});

describe('AvatarBadge', () => {
  testConformance(<AvatarBadge />, {
    tag: 'SPAN',
    slot: 'avatar-badge',
    rootClass: styles.avatar_badge
  });
});

describe('AvatarGroup', () => {
  testConformance(<AvatarGroup />, {
    tag: 'DIV',
    slot: 'avatar-group',
    rootClass: styles.avatar_group
  });

  it('Should render the avatar group content', () => {
    render(
      <AvatarGroup>
        <Avatar>
          <AvatarFallback>AB</AvatarFallback>
          <AvatarBadge aria-label='Online' role='img' />
        </Avatar>
        <Avatar>
          <AvatarFallback>CD</AvatarFallback>
        </Avatar>
        <AvatarGroupCount>+3</AvatarGroupCount>
      </AvatarGroup>
    );

    const group = within(screen.getByRole('group'));
    expect(group.getByText('AB')).toBeVisible();
    expect(group.getByText('CD')).toBeVisible();
    expect(group.getByRole('img', { name: 'Online' })).toBeVisible();
    expect(group.getByText('+3')).toHaveClass(styles.avatar);
  });
});

describe('AvatarGroupCount', () => {
  testConformance(<AvatarGroupCount>+3</AvatarGroupCount>, {
    tag: 'DIV',
    slot: 'avatar-group-count',
    rootClass: styles.avatar_group_count
  });
});

describe('Avatar a11y', () => {
  it('Should have no accessibility violations', async () => {
    stubLoadedImage();

    const { container } = render(
      <AvatarGroup>
        <Avatar>
          <AvatarImage alt='Alex Brown' src={IMAGE_SRC} />
          <AvatarFallback>AB</AvatarFallback>
          <AvatarBadge aria-label='Online' role='img' />
        </Avatar>
        <Avatar>
          <AvatarFallback>CD</AvatarFallback>
        </Avatar>
        <AvatarGroupCount>+3</AvatarGroupCount>
      </AvatarGroup>
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
