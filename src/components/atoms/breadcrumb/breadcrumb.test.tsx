import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';

import { testConformance } from '../../../../tests/describe-conformance';
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from './breadcrumb';

import styles from './breadcrumb.module.css';

const BREADCRUMB_TEST_ID = 'breadcrumb';
const BREADCRUMB_PAGE_TEST_ID = 'breadcrumb-page';
const BREADCRUMB_SEPARATOR_TEST_ID = 'breadcrumb-separator';
const BREADCRUMB_ELLIPSIS_TEST_ID = 'breadcrumb-ellipsis';

describe('Breadcrumb', () => {
  testConformance(
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbPage>Current</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>,
    {
      tag: 'NAV',
      slot: 'breadcrumb',
      rootClass: styles.breadcrumb
    }
  );

  it('Should render as default', () => {
    render(<Breadcrumb data-testid={BREADCRUMB_TEST_ID} />);
    expect(screen.getByTestId(BREADCRUMB_TEST_ID)).toHaveAttribute('aria-label', 'breadcrumb');
  });
});

describe('BreadcrumbList', () => {
  testConformance(
    <BreadcrumbList>
      <BreadcrumbItem>Home</BreadcrumbItem>
    </BreadcrumbList>,
    {
      tag: 'OL',
      slot: 'breadcrumb-list',
      rootClass: styles.breadcrumb_list
    }
  );
});

describe('BreadcrumbItem', () => {
  testConformance(<BreadcrumbItem>Home</BreadcrumbItem>, {
    tag: 'LI',
    slot: 'breadcrumb-item',
    rootClass: styles.breadcrumb_item,
    wrapper: (node) => <ol>{node}</ol>
  });
});

describe('BreadcrumbLink', () => {
  testConformance(<BreadcrumbLink href='/home'>Home</BreadcrumbLink>, {
    tag: 'A',
    slot: 'breadcrumb-link',
    rootClass: styles.breadcrumb_link
  });
});

describe('BreadcrumbPage', () => {
  testConformance(<BreadcrumbPage>Current</BreadcrumbPage>, {
    tag: 'SPAN',
    slot: 'breadcrumb-page',
    rootClass: styles.breadcrumb_page
  });

  it('Should mark the current page for assistive tech', () => {
    render(<BreadcrumbPage data-testid={BREADCRUMB_PAGE_TEST_ID}>Current</BreadcrumbPage>);
    const page = screen.getByTestId(BREADCRUMB_PAGE_TEST_ID);
    expect(page).toHaveAttribute('aria-current', 'page');
    expect(page).toHaveAttribute('aria-disabled', 'true');
    expect(page).toHaveAttribute('role', 'link');
  });
});

describe('BreadcrumbSeparator', () => {
  testConformance(<BreadcrumbSeparator />, {
    tag: 'LI',
    slot: 'breadcrumb-separator',
    rootClass: styles.breadcrumb_separator,
    wrapper: (node) => <ol>{node}</ol>
  });

  it('Should render as default', () => {
    render(<BreadcrumbSeparator data-testid={BREADCRUMB_SEPARATOR_TEST_ID} />);

    const separator = screen.getByTestId(BREADCRUMB_SEPARATOR_TEST_ID);

    expect(separator).toHaveAttribute('data-direction', 'right');
    expect(separator).toHaveAttribute('aria-hidden', 'true');
    expect(separator).toHaveAttribute('role', 'presentation');
    expect(separator.querySelector('svg')).toHaveClass('lucide-chevron-right');
  });

  it('Should apply left direction', () => {
    render(<BreadcrumbSeparator data-testid={BREADCRUMB_SEPARATOR_TEST_ID} direction='left' />);
    const separator = screen.getByTestId(BREADCRUMB_SEPARATOR_TEST_ID);
    expect(separator).toHaveAttribute('data-direction', 'left');
    expect(separator.querySelector('svg')).toHaveClass('lucide-chevron-left');
  });

  it('Should render custom children instead of the default icon', () => {
    render(<BreadcrumbSeparator data-testid={BREADCRUMB_SEPARATOR_TEST_ID}>/</BreadcrumbSeparator>);
    const separator = screen.getByTestId(BREADCRUMB_SEPARATOR_TEST_ID);
    expect(separator).toHaveTextContent('/');
    expect(separator.querySelector('svg')).toBeNull();
  });
});

describe('BreadcrumbEllipsis', () => {
  testConformance(<BreadcrumbEllipsis />, {
    tag: 'SPAN',
    slot: 'breadcrumb-ellipsis',
    rootClass: styles.breadcrumb_ellipsis
  });

  it('Should render as default', () => {
    render(<BreadcrumbEllipsis data-testid={BREADCRUMB_ELLIPSIS_TEST_ID} />);
    const ellipsis = screen.getByTestId(BREADCRUMB_ELLIPSIS_TEST_ID);
    expect(ellipsis).not.toHaveAttribute('aria-hidden');
    expect(ellipsis.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });
});

describe('Breadcrumb a11y', () => {
  it('Should have no accessibility violations', async () => {
    const { container } = render(
      <Breadcrumb aria-label='Path'>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href='/'>Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbEllipsis />
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Profile</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    );

    const navigation = screen.getByRole('navigation', { name: 'Path' });
    expect(navigation).toContainElement(screen.getByRole('list'));
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
    expect(screen.getByRole('link', { current: 'page' })).toHaveAccessibleName('Profile');
    expect(await axe(container)).toHaveNoViolations();
  });
});
