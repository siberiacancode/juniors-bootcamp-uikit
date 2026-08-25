import { render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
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
const AVATAR_IMAGE_TEST_ID = 'avatar-image';
const AVATAR_FALLBACK_TEST_ID = 'avatar-fallback';
const AVATAR_BADGE_TEST_ID = 'avatar-badge';
const AVATAR_GROUP_TEST_ID = 'avatar-group';
const AVATAR_GROUP_COUNT_TEST_ID = 'avatar-group-count';

const IMAGE_SRC = 'https://siberiacancode.github.io/reactuse/logo.svg';

let mockImage = {} as MockImage;
class MockImage extends EventTarget {
  static complete = false;
  static naturalWidth = 0;

  alt = '';
  className = '';
  complete = MockImage.complete;
  crossOrigin: string | null = null;
  loading: HTMLImageElement['loading'] = 'eager';
  naturalWidth = MockImage.naturalWidth;
  referrerPolicy: HTMLImageElement['referrerPolicy'] = '';
  sizes = '';
  src = '';
  srcset = '';

  constructor() {
    super();
    mockImage = this as MockImage;
  }
}

const stubLoadedImage = () => {
  MockImage.complete = true;
  MockImage.naturalWidth = 100;
};

const stubFailedImage = () => {
  MockImage.complete = true;
  MockImage.naturalWidth = 0;
};

beforeEach(() => {
  mockImage = {} as MockImage;
  MockImage.complete = false;
  MockImage.naturalWidth = 0;
  Object.defineProperty(window, 'Image', {
    value: MockImage,
    writable: true,
    configurable: true
  });
});

describe('Avatar', () => {
  testConformance(<Avatar />, {
    tag: 'SPAN',
    slot: 'avatar',
    rootClass: styles.avatar
  });

  it('Should render as default', () => {
    render(<Avatar data-testid={AVATAR_TEST_ID} />);
    expect(screen.getByTestId(AVATAR_TEST_ID).tagName).toBe('SPAN');
  });

  it('Should throw when AvatarImage is used outside Avatar', () => {
    expect(() => render(<AvatarImage src={IMAGE_SRC} />)).toThrow(
      'Avatar parts must be used within Avatar'
    );
  });

  it('Should throw when AvatarFallback is used outside Avatar', () => {
    expect(() => render(<AvatarFallback>AB</AvatarFallback>)).toThrow(
      'Avatar parts must be used within Avatar'
    );
  });

  it('Should hide fallback after the image has loaded successfully', async () => {
    render(
      <Avatar>
        <AvatarImage data-testid={AVATAR_IMAGE_TEST_ID} src={IMAGE_SRC} />
        <AvatarFallback data-testid={AVATAR_FALLBACK_TEST_ID}>AB</AvatarFallback>
      </Avatar>
    );

    expect(screen.getByTestId(AVATAR_FALLBACK_TEST_ID)).toBeTruthy();
    expect(screen.queryByTestId(AVATAR_IMAGE_TEST_ID)).toBeNull();

    mockImage.complete = true;
    mockImage.naturalWidth = 100;
    mockImage.dispatchEvent(new Event('load'));

    await waitFor(() => {
      expect(screen.getByTestId(AVATAR_IMAGE_TEST_ID)).toBeTruthy();
      expect(screen.queryByTestId(AVATAR_FALLBACK_TEST_ID)).toBeNull();
    });
  });
});

describe('AvatarImage', () => {
  it('Should not render while the image is loading', () => {
    render(
      <Avatar>
        <AvatarImage data-testid={AVATAR_IMAGE_TEST_ID} src={IMAGE_SRC} />
      </Avatar>
    );

    expect(screen.queryByTestId(AVATAR_IMAGE_TEST_ID)).toBeNull();
  });

  it('Should render once the image has loaded successfully', () => {
    stubLoadedImage();

    render(
      <Avatar>
        <AvatarImage data-testid={AVATAR_IMAGE_TEST_ID} src={IMAGE_SRC} />
      </Avatar>
    );

    const image = screen.getByTestId(AVATAR_IMAGE_TEST_ID);
    expect(image.tagName).toBe('IMG');
    expect(image.getAttribute('src')).toBe(IMAGE_SRC);
    expect(image.getAttribute('data-slot')).toBe('avatar-image');
    expect(image.classList.contains(styles.avatar_image)).toBeTruthy();
  });

  it('Should render after the image fires the load event', async () => {
    render(
      <Avatar>
        <AvatarImage data-testid={AVATAR_IMAGE_TEST_ID} src={IMAGE_SRC} />
      </Avatar>
    );

    mockImage.complete = true;
    mockImage.naturalWidth = 100;
    mockImage.dispatchEvent(new Event('load'));

    await waitFor(() => expect(screen.getByTestId(AVATAR_IMAGE_TEST_ID)).toBeTruthy());
  });

  it('Should not render when the image fails to load', () => {
    stubFailedImage();

    render(
      <Avatar>
        <AvatarImage data-testid={AVATAR_IMAGE_TEST_ID} src={IMAGE_SRC} />
      </Avatar>
    );

    expect(screen.queryByTestId(AVATAR_IMAGE_TEST_ID)).toBeNull();
  });

  it('Should merge custom className', () => {
    stubLoadedImage();

    render(
      <Avatar>
        <AvatarImage className='custom' data-testid={AVATAR_IMAGE_TEST_ID} src={IMAGE_SRC} />
      </Avatar>
    );

    const image = screen.getByTestId(AVATAR_IMAGE_TEST_ID);
    expect(image.classList.contains('custom')).toBeTruthy();
    expect(image.classList.contains(styles.avatar_image)).toBeTruthy();
  });

  it('Should forward crossOrigin and srcSet to the rendered img', () => {
    stubLoadedImage();

    render(
      <Avatar>
        <AvatarImage
          crossOrigin='anonymous'
          data-testid={AVATAR_IMAGE_TEST_ID}
          src={IMAGE_SRC}
          srcSet={`${IMAGE_SRC} 1x`}
        />
      </Avatar>
    );

    const image = screen.getByTestId(AVATAR_IMAGE_TEST_ID);
    expect(image.getAttribute('crossorigin')).toBe('anonymous');
    expect(image.getAttribute('srcset')).toBe(`${IMAGE_SRC} 1x`);
  });
});

describe('AvatarFallback', () => {
  testConformance(<AvatarFallback>AB</AvatarFallback>, {
    tag: 'SPAN',
    slot: 'avatar-fallback',
    rootClass: styles.avatar_fallback,
    wrapper: (node) => <Avatar>{node}</Avatar>
  });

  it('Should render immediately without a delay', () => {
    render(
      <Avatar>
        <AvatarFallback data-testid={AVATAR_FALLBACK_TEST_ID}>AB</AvatarFallback>
      </Avatar>
    );

    expect(screen.getByTestId(AVATAR_FALLBACK_TEST_ID).textContent).toBe('AB');
  });

  it('Should not render before the delay has elapsed', () => {
    render(
      <Avatar>
        <AvatarFallback data-testid={AVATAR_FALLBACK_TEST_ID} delay={100}>
          AB
        </AvatarFallback>
      </Avatar>
    );

    expect(screen.queryByTestId(AVATAR_FALLBACK_TEST_ID)).toBeNull();
  });

  it('Should render after the delay has elapsed', async () => {
    render(
      <Avatar>
        <AvatarFallback data-testid={AVATAR_FALLBACK_TEST_ID} delay={20}>
          AB
        </AvatarFallback>
      </Avatar>
    );

    await waitFor(() => expect(screen.getByTestId(AVATAR_FALLBACK_TEST_ID)).toBeTruthy());
  });

  it('Should not render when the image has loaded successfully', () => {
    stubLoadedImage();

    render(
      <Avatar>
        <AvatarImage data-testid={AVATAR_IMAGE_TEST_ID} src={IMAGE_SRC} />
        <AvatarFallback data-testid={AVATAR_FALLBACK_TEST_ID}>AB</AvatarFallback>
      </Avatar>
    );

    expect(screen.getByTestId(AVATAR_IMAGE_TEST_ID)).toBeTruthy();
    expect(screen.queryByTestId(AVATAR_FALLBACK_TEST_ID)).toBeNull();
  });

  it('Should render when the image fails to load', () => {
    stubFailedImage();

    render(
      <Avatar>
        <AvatarImage data-testid={AVATAR_IMAGE_TEST_ID} src={IMAGE_SRC} />
        <AvatarFallback data-testid={AVATAR_FALLBACK_TEST_ID}>AB</AvatarFallback>
      </Avatar>
    );

    expect(screen.queryByTestId(AVATAR_IMAGE_TEST_ID)).toBeNull();
    expect(screen.getByTestId(AVATAR_FALLBACK_TEST_ID).textContent).toBe('AB');
  });
});

describe('AvatarBadge', () => {
  testConformance(<AvatarBadge />, {
    tag: 'SPAN',
    slot: 'avatar-badge',
    rootClass: styles.avatar_badge
  });

  it('Should apply the default placement', () => {
    render(<AvatarBadge data-testid={AVATAR_BADGE_TEST_ID} />);
    expect(screen.getByTestId(AVATAR_BADGE_TEST_ID).getAttribute('data-placement')).toBe(
      'bottom-right'
    );
  });

  it('Should apply a custom placement', () => {
    render(<AvatarBadge data-testid={AVATAR_BADGE_TEST_ID} placement='top-left' />);
    expect(screen.getByTestId(AVATAR_BADGE_TEST_ID).getAttribute('data-placement')).toBe(
      'top-left'
    );
  });

  it('Should render inside an Avatar', () => {
    render(
      <Avatar>
        <AvatarFallback>AB</AvatarFallback>
        <AvatarBadge data-testid={AVATAR_BADGE_TEST_ID} />
      </Avatar>
    );
    expect(screen.getByTestId(AVATAR_BADGE_TEST_ID)).toBeTruthy();
  });
});

describe('AvatarGroup', () => {
  testConformance(<AvatarGroup />, {
    tag: 'DIV',
    slot: 'avatar-group',
    rootClass: styles.avatar_group
  });

  it('Should expose the group role', () => {
    render(<AvatarGroup data-testid={AVATAR_GROUP_TEST_ID} />);
    expect(screen.getByTestId(AVATAR_GROUP_TEST_ID).getAttribute('role')).toBe('group');
  });

  it('Should not set the spacing custom property by default', () => {
    render(<AvatarGroup data-testid={AVATAR_GROUP_TEST_ID} />);
    expect(
      screen.getByTestId(AVATAR_GROUP_TEST_ID).style.getPropertyValue('--avatar-group-spacing')
    ).toBe('');
  });

  it('Should set the spacing custom property from the spacing prop', () => {
    render(<AvatarGroup data-testid={AVATAR_GROUP_TEST_ID} spacing={-12} />);
    expect(
      screen.getByTestId(AVATAR_GROUP_TEST_ID).style.getPropertyValue('--avatar-group-spacing')
    ).toBe('-12px');
  });

  it('Should render its avatar children', () => {
    render(
      <AvatarGroup data-testid={AVATAR_GROUP_TEST_ID}>
        <Avatar>
          <AvatarFallback>AB</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>CD</AvatarFallback>
        </Avatar>
      </AvatarGroup>
    );
    expect(
      screen.getByTestId(AVATAR_GROUP_TEST_ID).querySelectorAll('[data-slot="avatar"]')
    ).toHaveLength(2);
  });
});

describe('AvatarGroupCount', () => {
  testConformance(<AvatarGroupCount>+3</AvatarGroupCount>, {
    tag: 'SPAN',
    slot: 'avatar-group-count',
    rootClass: styles.avatar_group_count
  });

  it('Should render its content', () => {
    render(<AvatarGroupCount data-testid={AVATAR_GROUP_COUNT_TEST_ID}>+5</AvatarGroupCount>);
    expect(screen.getByTestId(AVATAR_GROUP_COUNT_TEST_ID).textContent).toBe('+5');
  });

  it('Should reuse the base avatar class', () => {
    render(<AvatarGroupCount data-testid={AVATAR_GROUP_COUNT_TEST_ID}>+5</AvatarGroupCount>);
    expect(
      screen.getByTestId(AVATAR_GROUP_COUNT_TEST_ID).classList.contains(styles.avatar)
    ).toBeTruthy();
  });
});

describe('Avatar a11y', () => {
  it('Should have no accessibility violations', async () => {
    stubLoadedImage();

    const { container } = render(
      <Avatar>
        <AvatarImage alt='User avatar' src={IMAGE_SRC} />
        <AvatarFallback>AB</AvatarFallback>
      </Avatar>
    );

    expect(await axe(container)).toHaveNoViolations();
  });

  it('Should have no accessibility violations when falling back to initials', async () => {
    stubFailedImage();

    const { container } = render(
      <Avatar>
        <AvatarImage alt='User avatar' src={IMAGE_SRC} />
        <AvatarFallback>AB</AvatarFallback>
      </Avatar>
    );

    expect(await axe(container)).toHaveNoViolations();
  });

  it('Should have no accessibility violations for a group with a badge', async () => {
    const { container } = render(
      <AvatarGroup>
        <Avatar>
          <AvatarFallback>AB</AvatarFallback>
          <AvatarBadge aria-label='online' role='img' />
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
