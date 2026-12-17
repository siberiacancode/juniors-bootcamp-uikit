import { useState } from 'react';

import preview from '../../../../.storybook/preview';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './accordion';

const meta = preview.meta({
  component: Accordion,
  tags: ['autodocs'],
  args: { multiple: false, disabled: false },
  argTypes: { multiple: { control: 'boolean' }, disabled: { control: 'boolean' } },
  parameters: { layout: 'padded' }
});

export default meta;

const Questions = () => (
  <>
    <AccordionItem value='schedule'>
      <AccordionTrigger>When are the workshops?</AccordionTrigger>
      <AccordionContent>We meet every Tuesday and Thursday at 6 pm.</AccordionContent>
    </AccordionItem>
    <AccordionItem value='setup'>
      <AccordionTrigger>What should I install before the first workshop?</AccordionTrigger>
      <AccordionContent>
        Install <a href='https://nodejs.org/'>Node.js</a> and bring your favorite code editor.
      </AccordionContent>
    </AccordionItem>
  </>
);

export const Playground = meta.story({
  render: (args) => (
    <Accordion {...args}>
      <Questions />
    </Accordion>
  )
});

const ControlledDemo = () => {
  const [value, setValue] = useState<string[]>(['schedule']);
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <div>Controlled · {value.length} open</div>
      <Accordion multiple value={value} onValueChange={setValue}>
        <Questions />
      </Accordion>
    </div>
  );
};

export const Matrix = meta.story({
  render: () => (
    <div style={{ display: 'grid', gap: 32, maxWidth: 760 }}>
      <Accordion defaultValue={['schedule']}>
        <Questions />
        <AccordionItem disabled value='recordings'>
          <AccordionTrigger>Recordings (coming soon)</AccordionTrigger>
          <AccordionContent>Recordings will appear here.</AccordionContent>
        </AccordionItem>
      </Accordion>
      <Accordion multiple defaultValue={['schedule', 'setup']}>
        <Questions />
      </Accordion>
      <Accordion disabled>
        <Questions />
      </Accordion>
      <ControlledDemo />
    </div>
  )
});
