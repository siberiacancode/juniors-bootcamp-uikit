import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';

import { testConformance } from '../../../../tests/describe-conformance';
import { typographyVariants } from '../typography/typography';
import {
  ProjectCard,
  ProjectCardActions,
  ProjectCardAuthor,
  ProjectCardCodeLink,
  ProjectCardContent,
  ProjectCardFramework,
  ProjectCardImage,
  ProjectCardTitle
} from './project-card';

import styles from './project-card.module.css';

const AUTHOR_TEST_ID = 'project-card-author';
const TITLE_TEST_ID = 'project-card-title';

describe('ProjectCard', () => {
  testConformance(<ProjectCard>Game store</ProjectCard>, {
    tag: 'ARTICLE',
    slot: 'project-card',
    rootClass: styles.card
  });
});

describe('ProjectCardImage', () => {
  testConformance(<ProjectCardImage alt='Game store preview' src='/preview.png' />, {
    tag: 'IMG',
    slot: 'project-card-image',
    rootClass: styles.image
  });
});

describe('ProjectCardContent', () => {
  testConformance(<ProjectCardContent>Game store</ProjectCardContent>, {
    tag: 'DIV',
    slot: 'project-card-content',
    rootClass: styles.content
  });
});

describe('ProjectCardAuthor', () => {
  testConformance(<ProjectCardAuthor>Alex</ProjectCardAuthor>, {
    tag: 'P',
    slot: 'project-card-author',
    rootClass: styles.author
  });

  it('Should apply body-sm typography', () => {
    render(<ProjectCardAuthor data-testid={AUTHOR_TEST_ID}>Alex</ProjectCardAuthor>);
    const author = screen.getByTestId(AUTHOR_TEST_ID);
    expect(author).toHaveClass(typographyVariants({ variant: 'body-sm' }));
  });
});

describe('ProjectCardTitle', () => {
  testConformance(<ProjectCardTitle>Game store</ProjectCardTitle>, {
    tag: 'H2',
    slot: 'project-card-title',
    rootClass: styles.title
  });

  it('Should apply title-md typography', () => {
    render(<ProjectCardTitle data-testid={TITLE_TEST_ID}>Game store</ProjectCardTitle>);
    const title = screen.getByTestId(TITLE_TEST_ID);
    expect(title).toHaveClass(typographyVariants({ variant: 'title-md' }));
  });
});

describe('ProjectCardActions', () => {
  testConformance(<ProjectCardActions>Actions</ProjectCardActions>, {
    tag: 'DIV',
    slot: 'project-card-actions',
    rootClass: styles.actions
  });
});

describe('ProjectCardCodeLink', () => {
  testConformance(<ProjectCardCodeLink href='/code'>Source code</ProjectCardCodeLink>, {
    tag: 'A',
    slot: 'project-card-code-link',
    rootClass: styles.code_link
  });
});

describe('ProjectCardFramework', () => {
  testConformance(<ProjectCardFramework>React</ProjectCardFramework>, {
    tag: 'SPAN',
    slot: 'project-card-framework',
    rootClass: styles.framework
  });
});

describe('ProjectCard a11y', () => {
  it('Should have no accessibility violations', async () => {
    const { container } = render(
      <ProjectCard>
        <ProjectCardImage alt='Game store preview' src='/preview.png' />
        <ProjectCardContent>
          <ProjectCardAuthor>Alex</ProjectCardAuthor>
          <ProjectCardTitle>Game store</ProjectCardTitle>
          <ProjectCardActions>
            <ProjectCardCodeLink href='/code'>Source code</ProjectCardCodeLink>
            <ProjectCardFramework>React</ProjectCardFramework>
          </ProjectCardActions>
        </ProjectCardContent>
      </ProjectCard>
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
