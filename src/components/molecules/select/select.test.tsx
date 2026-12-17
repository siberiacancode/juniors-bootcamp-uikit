import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';

import type { SelectSize } from './select';

import { testConformance } from '../../../../tests/describe-conformance';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue
} from './select';

import styles from './select.module.css';

const SIZES: SelectSize[] = ['sm', 'md', 'lg'];

const TRIGGER_TEST_ID = 'select-trigger';
const VALUE_TEST_ID = 'select-value';
const CONTENT_TEST_ID = 'select-content';
const SCROLL_UP_TEST_ID = 'select-scroll-up';
const SCROLL_DOWN_TEST_ID = 'select-scroll-down';
const GROUP_TEST_ID = 'select-group';

describe('SelectTrigger', () => {
  testConformance(
    <SelectTrigger aria-label='Framework'>
      <SelectValue placeholder='Choose a framework' />
    </SelectTrigger>,
    {
      tag: 'BUTTON',
      slot: 'select-trigger',
      rootClass: styles.trigger,
      wrapper: (node) => <Select>{node}</Select>
    }
  );

  it('Should render as default', () => {
    render(
      <Select>
        <SelectTrigger data-testid={TRIGGER_TEST_ID}>
          <SelectValue />
        </SelectTrigger>
      </Select>
    );
    const trigger = screen.getByTestId(TRIGGER_TEST_ID);
    expect(trigger).toHaveAttribute('data-size', 'md');
    expect(trigger).toHaveClass(styles.md);
  });

  SIZES.forEach((size) => {
    it(`Should apply "${size}" size`, () => {
      render(
        <Select>
          <SelectTrigger data-testid={TRIGGER_TEST_ID} size={size}>
            <SelectValue />
          </SelectTrigger>
        </Select>
      );
      const trigger = screen.getByTestId(TRIGGER_TEST_ID);
      expect(trigger).toHaveAttribute('data-size', size);
      expect(trigger).toHaveClass(styles[size]);
    });
  });
});

describe('SelectValue', () => {
  testConformance(<SelectValue placeholder='Choose a framework' />, {
    tag: 'SPAN',
    slot: 'select-value',
    rootClass: styles.value,
    wrapper: (node) => (
      <Select>
        <SelectTrigger aria-label='Framework'>{node}</SelectTrigger>
      </Select>
    )
  });

  it('Should render the placeholder when no value is selected', () => {
    render(
      <Select>
        <SelectTrigger aria-label='Framework'>
          <SelectValue data-testid={VALUE_TEST_ID} placeholder='Choose a framework' />
        </SelectTrigger>
      </Select>
    );
    const value = screen.getByTestId(VALUE_TEST_ID);
    expect(value).toHaveTextContent('Choose a framework');
  });
});

describe('SelectContent', () => {
  testConformance(
    <SelectContent>
      <SelectItem value='vue'>Vue</SelectItem>
    </SelectContent>,
    {
      tag: 'DIV',
      slot: 'select-content',
      rootClass: styles.content,
      wrapper: (node) => (
        <Select defaultOpen>
          <SelectTrigger aria-label='Framework' />
          {node}
        </Select>
      )
    }
  );

  it('Should render as default', async () => {
    render(
      <Select defaultOpen>
        <SelectTrigger aria-label='Tech stack' />
        <SelectContent data-testid={CONTENT_TEST_ID}>
          <SelectItem value='vue'>Vue</SelectItem>
        </SelectContent>
      </Select>
    );
    const content = await screen.findByTestId(CONTENT_TEST_ID);
    expect(content).toHaveAttribute('data-align-trigger', 'false');
    expect(content).toHaveAttribute('data-side', 'bottom');
    expect(content).toHaveAttribute('data-align', 'start');
  });

  it('Should align the selected item with the trigger', async () => {
    render(
      <Select defaultOpen>
        <SelectTrigger aria-label='Framework' />
        <SelectContent alignItemWithTrigger data-testid={CONTENT_TEST_ID}>
          <SelectItem value='vue'>Vue</SelectItem>
        </SelectContent>
      </Select>
    );
    const content = await screen.findByTestId(CONTENT_TEST_ID);
    expect(content).toHaveAttribute('data-align-trigger', 'true');
  });
});

describe('SelectScrollUpButton', () => {
  testConformance(<SelectScrollUpButton keepMounted />, {
    tag: 'DIV',
    slot: 'select-scroll-up-button',
    rootClass: styles.scroll_button,
    wrapper: (node) => (
      <Select defaultOpen>
        <SelectTrigger aria-label='Framework' />
        <SelectContent>{node}</SelectContent>
      </Select>
    )
  });
});

describe('SelectScrollDownButton', () => {
  testConformance(<SelectScrollDownButton keepMounted />, {
    tag: 'DIV',
    slot: 'select-scroll-down-button',
    rootClass: styles.scroll_button,
    wrapper: (node) => (
      <Select defaultOpen>
        <SelectTrigger aria-label='Framework' />
        <SelectContent>{node}</SelectContent>
      </Select>
    )
  });
});

describe('SelectGroup', () => {
  testConformance(
    <SelectGroup>
      <SelectItem value='vue'>Vue</SelectItem>
    </SelectGroup>,
    {
      tag: 'DIV',
      slot: 'select-group',
      rootClass: styles.group,
      wrapper: (node) => (
        <Select defaultOpen>
          <SelectTrigger aria-label='Framework' />
          <SelectContent>{node}</SelectContent>
        </Select>
      )
    }
  );
});

describe('SelectLabel', () => {
  testConformance(<SelectLabel>Frameworks</SelectLabel>, {
    tag: 'DIV',
    slot: 'select-label',
    rootClass: styles.label,
    wrapper: (node) => (
      <Select defaultOpen>
        <SelectTrigger aria-label='Framework' />
        <SelectContent>
          <SelectGroup>
            {node}
            <SelectItem value='vue'>Vue</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    )
  });
});

describe('SelectItem', () => {
  testConformance(<SelectItem value='vue'>Vue</SelectItem>, {
    tag: 'DIV',
    slot: 'select-item',
    rootClass: styles.item,
    wrapper: (node) => (
      <Select defaultOpen>
        <SelectTrigger aria-label='Framework' />
        <SelectContent>{node}</SelectContent>
      </Select>
    )
  });
});

describe('SelectSeparator', () => {
  testConformance(<SelectSeparator />, {
    tag: 'DIV',
    slot: 'select-separator',
    rootClass: styles.separator,
    wrapper: (node) => (
      <Select defaultOpen>
        <SelectTrigger aria-label='Framework' />
        <SelectContent>{node}</SelectContent>
      </Select>
    )
  });
});

describe('Select', () => {
  it('Should apply directional styles to the scroll buttons', async () => {
    render(
      <Select defaultOpen>
        <SelectTrigger aria-label='Tech stack' />
        <SelectContent>
          <SelectScrollUpButton keepMounted data-testid={SCROLL_UP_TEST_ID} />
          <SelectItem value='vue'>Vue</SelectItem>
          <SelectScrollDownButton keepMounted data-testid={SCROLL_DOWN_TEST_ID} />
        </SelectContent>
      </Select>
    );
    expect(await screen.findByTestId(SCROLL_UP_TEST_ID)).toHaveClass(styles.scroll_up);
    expect(screen.getByTestId(SCROLL_DOWN_TEST_ID)).toHaveClass(styles.scroll_down);
  });

  it('Should use the label as the accessible name of the group', async () => {
    render(
      <Select defaultOpen>
        <SelectTrigger aria-label='Framework' />
        <SelectContent>
          <SelectGroup data-testid={GROUP_TEST_ID}>
            <SelectLabel>Frameworks</SelectLabel>
            <SelectItem value='vue'>Vue</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    );
    expect(await screen.findByTestId(GROUP_TEST_ID)).toHaveAccessibleName('Frameworks');
  });
});

describe('Select a11y', () => {
  it('Should have no accessibility violations', async () => {
    const { container } = render(
      <Select defaultOpen>
        <SelectTrigger aria-label='Framework'>
          <SelectValue placeholder='Choose a framework' />
        </SelectTrigger>
        <SelectContent data-testid={CONTENT_TEST_ID}>
          <SelectGroup>
            <SelectLabel>Frameworks</SelectLabel>
            <SelectItem value='vue'>Vue</SelectItem>
            <SelectItem value='react'>React</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    );
    const content = await screen.findByTestId(CONTENT_TEST_ID);
    expect(await axe(container)).toHaveNoViolations();
    expect(await axe(content)).toHaveNoViolations();
  });
});
