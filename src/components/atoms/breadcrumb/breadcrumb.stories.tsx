import preview from '../../../../.storybook/preview';
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from './breadcrumb';

const meta = preview.meta({
  component: Breadcrumb,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered'
  }
});

export default meta;

const SEPARATORS = ['right', 'left', 'slash'] as const;
const MATRIX_STATES = ['default', 'collapsed', 'button', 'long title'] as const;

export const Playground = meta.story({
  render: (args) => (
    <Breadcrumb {...args}>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href='#home'>Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href='#components'>Components</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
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
      {SEPARATORS.map((separator) => {
        const divider =
          separator === 'slash' ? (
            <BreadcrumbSeparator>/</BreadcrumbSeparator>
          ) : (
            <BreadcrumbSeparator direction={separator} />
          );
        return (
          <div
            key={separator}
            style={{ display: 'grid', alignContent: 'start', gap: 20, minWidth: 0 }}
          >
            <div style={{ fontSize: 12, opacity: 0.5 }}>{separator.toUpperCase()}</div>
            {MATRIX_STATES.map((state) => (
              <div key={state} style={{ minWidth: 0 }}>
                <div style={{ fontSize: 12, opacity: 0.5 }}>{state}</div>
                <Breadcrumb aria-label={`Breadcrumb ${separator} ${state}`}>
                  <BreadcrumbList>
                    <BreadcrumbItem>
                      <BreadcrumbLink href='#home'>Home</BreadcrumbLink>
                    </BreadcrumbItem>
                    {divider}
                    {state === 'collapsed' && (
                      <>
                        <BreadcrumbItem>
                          <BreadcrumbEllipsis />
                        </BreadcrumbItem>
                        {divider}
                      </>
                    )}
                    {state === 'button' && (
                      <>
                        <BreadcrumbItem>
                          <BreadcrumbLink render={<button type='button' />}>
                            Components
                          </BreadcrumbLink>
                        </BreadcrumbItem>
                        {divider}
                      </>
                    )}
                    <BreadcrumbItem>
                      <BreadcrumbPage>
                        {state === 'long title'
                          ? 'Setting up breadcrumb navigation for nested project pages'
                          : 'Breadcrumb'}
                      </BreadcrumbPage>
                    </BreadcrumbItem>
                  </BreadcrumbList>
                </Breadcrumb>
              </div>
            ))}
          </div>
        );
      })}
    </div>
  )
});
