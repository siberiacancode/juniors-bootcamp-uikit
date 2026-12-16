import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';

import { testConformance } from '../../../../tests/describe-conformance';
import {
  NavigationMenu,
  NavigationMenuAction,
  NavigationMenuCard,
  NavigationMenuCardDescription,
  NavigationMenuCardIcon,
  NavigationMenuCardTitle,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger
} from './navigation-menu';

import styles from './navigation-menu.module.css';

const TRIGGER_TEST_ID = 'navigation-menu-trigger';
const CONTENT_TEST_ID = 'navigation-menu-content';

describe('NavigationMenu', () => {
  testConformance(<NavigationMenu aria-label='Main' />, {
    tag: 'NAV',
    slot: 'navigation-menu',
    rootClass: styles.root
  });
});

describe('NavigationMenuList', () => {
  testConformance(
    <NavigationMenuList>
      <NavigationMenuItem>Item</NavigationMenuItem>
    </NavigationMenuList>,
    {
      tag: 'UL',
      slot: 'navigation-menu-list',
      rootClass: styles.list,
      wrapper: (node) => <NavigationMenu>{node}</NavigationMenu>
    }
  );
});

describe('NavigationMenuItem', () => {
  testConformance(<NavigationMenuItem>Item</NavigationMenuItem>, {
    tag: 'LI',
    slot: 'navigation-menu-item',
    rootClass: styles.item,
    wrapper: (node) => (
      <NavigationMenu>
        <NavigationMenuList>{node}</NavigationMenuList>
      </NavigationMenu>
    )
  });
});

describe('NavigationMenuTrigger', () => {
  testConformance(<NavigationMenuTrigger>Item</NavigationMenuTrigger>, {
    tag: 'BUTTON',
    slot: 'navigation-menu-trigger',
    rootClass: styles.trigger,
    wrapper: (node) => (
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>{node}</NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    )
  });
  it('Should render a decorative chevron', () => {
    render(
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger data-testid={TRIGGER_TEST_ID}>Projects</NavigationMenuTrigger>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    );
    const icon = screen.getByTestId(TRIGGER_TEST_ID).querySelector('svg');
    expect(icon).toHaveClass(styles.trigger_icon);
    expect(icon).toHaveAttribute('aria-hidden', 'true');
  });
});

describe('NavigationMenuContent', () => {
  testConformance(<NavigationMenuContent>All projects</NavigationMenuContent>, {
    tag: 'DIV',
    slot: 'navigation-menu-content',
    rootClass: styles.content,
    wrapper: (node) => (
      <NavigationMenu defaultValue='projects'>
        <NavigationMenuList>
          <NavigationMenuItem value='projects'>
            <NavigationMenuTrigger>Projects</NavigationMenuTrigger>
            {node}
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    )
  });
});

describe('NavigationMenuPositioner', () => {
  it('Should render as default', async () => {
    render(
      <NavigationMenu defaultValue='projects'>
        <NavigationMenuList>
          <NavigationMenuItem value='projects'>
            <NavigationMenuTrigger>Projects</NavigationMenuTrigger>
            <NavigationMenuContent data-testid={CONTENT_TEST_ID}>
              All projects
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    );
    const content = await screen.findByTestId(CONTENT_TEST_ID);
    expect(content.closest(`.${styles.viewport}`)).toBeInTheDocument();
    expect(content.closest(`.${styles.popup}`)).toBeInTheDocument();
    const positioner = content.closest(`.${styles.positioner}`);
    expect(positioner).toHaveAttribute('data-side', 'bottom');
    expect(positioner).toHaveAttribute('data-align', 'start');
  });

  it('Should apply the alignment from NavigationMenu', async () => {
    render(
      <NavigationMenu align='end' defaultValue='projects'>
        <NavigationMenuList>
          <NavigationMenuItem value='projects'>
            <NavigationMenuTrigger>Projects</NavigationMenuTrigger>
            <NavigationMenuContent data-testid={CONTENT_TEST_ID}>
              All projects
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    );
    const content = await screen.findByTestId(CONTENT_TEST_ID);
    expect(content.closest(`.${styles.positioner}`)).toHaveAttribute('data-align', 'end');
  });
});

describe('NavigationMenuLink', () => {
  testConformance(<NavigationMenuLink href='/home'>Item</NavigationMenuLink>, {
    tag: 'A',
    slot: 'navigation-menu-link',
    rootClass: styles.link,
    wrapper: (node) => (
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>{node}</NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    )
  });
});

describe('NavigationMenuIndicator', () => {
  testConformance(<NavigationMenuIndicator>Item</NavigationMenuIndicator>, {
    tag: 'SPAN',
    slot: 'navigation-menu-indicator',
    rootClass: styles.indicator,
    wrapper: (node) => (
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>{node}</NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    )
  });
});

describe('NavigationMenuCard', () => {
  testConformance(<NavigationMenuCard>Item</NavigationMenuCard>, {
    tag: 'DIV',
    slot: 'navigation-menu-card',
    rootClass: styles.card
  });
});

describe('NavigationMenuCardIcon', () => {
  testConformance(<NavigationMenuCardIcon>Item</NavigationMenuCardIcon>, {
    tag: 'SPAN',
    slot: 'navigation-menu-card-icon',
    rootClass: styles.card_icon
  });
});

describe('NavigationMenuCardTitle', () => {
  testConformance(<NavigationMenuCardTitle>Item</NavigationMenuCardTitle>, {
    tag: 'STRONG',
    slot: 'navigation-menu-card-title',
    rootClass: styles.card_title
  });
});

describe('NavigationMenuCardDescription', () => {
  testConformance(<NavigationMenuCardDescription>Item</NavigationMenuCardDescription>, {
    tag: 'SMALL',
    slot: 'navigation-menu-card-description',
    rootClass: styles.card_description
  });
});

describe('NavigationMenuAction', () => {
  testConformance(<NavigationMenuAction>Item</NavigationMenuAction>, {
    tag: 'DIV',
    slot: 'navigation-menu-action',
    rootClass: styles.action
  });
});

describe('NavigationMenu a11y', () => {
  it('Should have no accessibility violations', async () => {
    const { baseElement } = render(
      <NavigationMenu aria-label='Main' defaultValue='projects'>
        <NavigationMenuList>
          <NavigationMenuItem value='projects'>
            <NavigationMenuTrigger>Projects</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink href='/projects'>
                <NavigationMenuCard>
                  <NavigationMenuCardTitle>Projects</NavigationMenuCardTitle>
                  <NavigationMenuCardDescription>Browse all projects</NavigationMenuCardDescription>
                </NavigationMenuCard>
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    );
    await screen.findByRole('link');
    expect(await axe(baseElement)).toHaveNoViolations();
  });
});
