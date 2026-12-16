import { ArrowRightIcon, BookOpenIcon, LayersIcon } from 'lucide-react';

import preview from '../../../../.storybook/preview';
import {
  NavigationMenu,
  NavigationMenuAction,
  NavigationMenuCard,
  NavigationMenuCardDescription,
  NavigationMenuCardIcon,
  NavigationMenuCardTitle,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger
} from './navigation-menu';

const ALIGNMENTS = ['start', 'center', 'end'] as const;
const MATRIX_STATES = ['cards', 'links', 'disabled'] as const;
const RESOURCES = [
  {
    title: 'Components',
    description: 'Buttons, forms, and navigation',
    href: '#components',
    Icon: LayersIcon
  },
  {
    title: 'Documentation',
    description: 'Installation and setup',
    href: '#docs',
    Icon: BookOpenIcon
  }
];

const meta = preview.meta({
  component: NavigationMenu,
  tags: ['autodocs'],
  args: { align: 'start' },
  argTypes: { align: { control: 'radio', options: ALIGNMENTS } },
  parameters: { layout: 'centered' }
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <NavigationMenu {...args} aria-label='Main menu'>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
          <NavigationMenuContent>
            {RESOURCES.map(({ title, href }) => (
              <NavigationMenuLink key={href} href={href}>
                {title}
              </NavigationMenuLink>
            ))}
            <NavigationMenuLink href='#all'>
              <NavigationMenuAction style={{ width: '100%' }}>
                All resources <ArrowRightIcon size={16} />
              </NavigationMenuAction>
            </NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href='#projects'>Projects</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
});

export const Matrix = meta.story({
  parameters: { layout: 'padded' },
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
        gap: 32,
        maxWidth: 1100
      }}
    >
      {ALIGNMENTS.map((align) => (
        <div key={align} style={{ display: 'grid', alignContent: 'start', gap: 20 }}>
          <div style={{ fontSize: 12, opacity: 0.5 }}>{align.toUpperCase()}</div>
          {MATRIX_STATES.map((state) => (
            <div key={state}>
              <div style={{ fontSize: 12, opacity: 0.5 }}>{state}</div>
              <NavigationMenu align={align} aria-label={`Menu ${align} ${state}`}>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger disabled={state === 'disabled'}>
                      Resources
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      {RESOURCES.map(({ title, description, href, Icon }) => (
                        <NavigationMenuLink
                          key={href}
                          active={state === 'links' && href === '#components'}
                          href={href}
                        >
                          {state === 'cards' ? (
                            <NavigationMenuCard>
                              <NavigationMenuCardIcon>
                                <Icon aria-hidden='true' size={20} />
                              </NavigationMenuCardIcon>
                              <span style={{ display: 'grid' }}>
                                <NavigationMenuCardTitle>{title}</NavigationMenuCardTitle>
                                <NavigationMenuCardDescription>
                                  {description}
                                </NavigationMenuCardDescription>
                              </span>
                            </NavigationMenuCard>
                          ) : (
                            title
                          )}
                        </NavigationMenuLink>
                      ))}
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
});
