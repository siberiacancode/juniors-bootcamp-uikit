import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';

import { testConformance } from '../../../../tests/describe-conformance';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './accordion';

import styles from './accordion.module.css';

const CONTENT_TEST_ID = 'accordion-content';

const accordionItems = (
  <>
    <AccordionItem value='schedule'>
      <AccordionTrigger>Schedule</AccordionTrigger>
      <AccordionContent>Every Tuesday</AccordionContent>
    </AccordionItem>
    <AccordionItem value='location'>
      <AccordionTrigger>Location</AccordionTrigger>
      <AccordionContent>Room 12</AccordionContent>
    </AccordionItem>
  </>
);

describe('Accordion', () => {
  testConformance(<Accordion>{accordionItems}</Accordion>, {
    tag: 'DIV',
    slot: 'accordion',
    rootClass: styles.accordion
  });

  it('Should toggle the associated panel', () => {
    render(<Accordion>{accordionItems}</Accordion>);
    const trigger = screen.getByRole('button', { name: 'Schedule' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(trigger);
    const panel = screen.getByRole('region', { name: 'Schedule' });
    expect(trigger).toHaveAttribute('aria-controls', panel.id);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(panel).toHaveTextContent('Every Tuesday');

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });
});

describe('AccordionItem', () => {
  testConformance(
    <AccordionItem>
      <AccordionTrigger>First</AccordionTrigger>
    </AccordionItem>,
    {
      tag: 'DIV',
      slot: 'accordion-item',
      rootClass: styles.accordion_item,
      wrapper: (node) => <Accordion>{node}</Accordion>
    }
  );
});

describe('AccordionTrigger', () => {
  testConformance(<AccordionTrigger>First</AccordionTrigger>, {
    tag: 'BUTTON',
    slot: 'accordion-trigger',
    rootClass: styles.accordion_trigger,
    wrapper: (node) => (
      <Accordion>
        <AccordionItem>{node}</AccordionItem>
      </Accordion>
    )
  });

  it('Should hide the chevron from assistive technology', () => {
    render(<Accordion>{accordionItems}</Accordion>);
    const trigger = screen.getByRole('button', { name: 'Schedule' });
    const icon = trigger.querySelector('[data-slot="accordion-trigger-icon"]');
    expect(icon).toHaveAttribute('aria-hidden', 'true');
  });
});

describe('AccordionContent', () => {
  it('Should apply the custom class to the inner content only', () => {
    render(
      <Accordion defaultValue={['schedule']}>
        <AccordionItem value='schedule'>
          <AccordionTrigger>Schedule</AccordionTrigger>
          <AccordionContent className='custom' data-testid={CONTENT_TEST_ID}>
            Every Tuesday
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    );

    const panel = screen.getByTestId(CONTENT_TEST_ID);
    expect(panel).toHaveClass(styles.accordion_content);
    expect(panel).toHaveAttribute('data-slot', 'accordion-content');
    expect(panel).not.toHaveClass('custom');
    expect(screen.getByText('Every Tuesday')).toHaveClass(styles.accordion_content_inner, 'custom');
  });
});

describe('Accordion a11y', () => {
  it('Should have no accessibility violations', async () => {
    const { container } = render(
      <Accordion defaultValue={['schedule']}>{accordionItems}</Accordion>
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
