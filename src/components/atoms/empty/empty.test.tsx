import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';

import { testConformance } from '../../../../tests/describe-conformance';
import { EmptyFolderIcon } from '../../../icons';
import { Empty, EmptyDescription, EmptyTitle } from './empty';

import styles from './empty.module.css';

const EMPTY_TEST_ID = 'empty';

describe('Empty', () => {
  testConformance(<Empty>Content</Empty>, {
    tag: 'DIV',
    slot: 'empty',
    rootClass: styles.empty
  });

  it('Should render the empty state content', () => {
    render(
      <Empty data-testid={EMPTY_TEST_ID}>
        <EmptyTitle>No results</EmptyTitle>
        <EmptyDescription>Try a different search.</EmptyDescription>
      </Empty>
    );

    const empty = within(screen.getByTestId(EMPTY_TEST_ID));
    expect(empty.getByText('No results')).toBeVisible();
    expect(empty.getByText('Try a different search.')).toBeVisible();
  });
});

describe('EmptyTitle', () => {
  testConformance(<EmptyTitle>No results</EmptyTitle>, {
    tag: 'DIV',
    slot: 'empty-title',
    rootClass: styles.empty_title
  });
});

describe('EmptyDescription', () => {
  testConformance(<EmptyDescription>Try again</EmptyDescription>, {
    tag: 'P',
    slot: 'empty-description',
    rootClass: styles.empty_description
  });
});

describe('Empty a11y', () => {
  it('Should have no accessibility violations', async () => {
    const { container } = render(
      <Empty>
        <EmptyFolderIcon />
        <EmptyTitle>No results</EmptyTitle>
        <EmptyDescription>Try a different search.</EmptyDescription>
      </Empty>
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
