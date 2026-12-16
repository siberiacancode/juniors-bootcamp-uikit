import { AtomIcon, CodeXmlIcon } from 'lucide-react';

import preview from '../../../../.storybook/preview';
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

const REPOSITORY = 'https://github.com/siberiacancode/juniors-bootcamp-uikit';
const MATRIX_STATES = ['default', 'long title', 'without image'] as const;

const meta = preview.meta({
  component: ProjectCard,
  tags: ['autodocs'],
  parameters: { layout: 'centered' }
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <div style={{ width: 'min(360px, calc(100vw - 32px))' }}>
      <ProjectCard {...args}>
        <ProjectCardImage
          alt=''
          src='./favicon.svg'
          style={{ height: 160, padding: 32, boxSizing: 'border-box' }}
        />
        <ProjectCardContent>
          <ProjectCardAuthor>@siberiacancode</ProjectCardAuthor>
          <ProjectCardTitle>Juniors Bootcamp UI Kit</ProjectCardTitle>
          <ProjectCardActions>
            <ProjectCardCodeLink aria-label='Source code' href={REPOSITORY}>
              <CodeXmlIcon />
            </ProjectCardCodeLink>
            <ProjectCardFramework aria-label='React' role='img'>
              <AtomIcon />
            </ProjectCardFramework>
          </ProjectCardActions>
        </ProjectCardContent>
      </ProjectCard>
    </div>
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
      {MATRIX_STATES.map((state) => (
        <div key={state} style={{ display: 'grid', alignContent: 'start', gap: 20, minWidth: 0 }}>
          <div style={{ fontSize: 12, opacity: 0.5 }}>{state.toUpperCase()}</div>
          <ProjectCard>
            {state !== 'without image' && (
              <ProjectCardImage
                alt=''
                src='./favicon.svg'
                style={{ height: 160, padding: 32, boxSizing: 'border-box' }}
              />
            )}
            <ProjectCardContent>
              <ProjectCardAuthor>@siberiacancode</ProjectCardAuthor>
              <ProjectCardTitle>
                {state === 'long title'
                  ? 'Component library for Juniors Bootcamp projects'
                  : 'Juniors Bootcamp UI Kit'}
              </ProjectCardTitle>
              <ProjectCardActions>
                <ProjectCardCodeLink aria-label='Source code' href={REPOSITORY}>
                  <CodeXmlIcon />
                </ProjectCardCodeLink>
                <ProjectCardFramework aria-label='React' role='img'>
                  <AtomIcon />
                </ProjectCardFramework>
              </ProjectCardActions>
            </ProjectCardContent>
          </ProjectCard>
        </div>
      ))}
    </div>
  )
});
