import { useState } from 'react';

import preview from '../../../../.storybook/preview';
import { Field, FieldDescription, FieldError, FieldLabel } from '../field/field';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue
} from './select';

const AGENTS = [
  { label: 'Claude Code', value: 'claude' },
  { label: 'Codex', value: 'codex' },
  { label: 'Cursor', value: 'cursor' },
  { label: 'Gemini CLI', value: 'gemini' }
];

const TASKS = [
  { value: 'games', label: '🎮 Game store' },
  { value: 'pizza', label: '🍕 Pizzeria' },
  { value: 'carsharing', label: '🛵 Car sharing' },
  { value: 'cinema', label: '🍿 Cinema' },
  { value: 'delivery', label: '📦 Food delivery', disabled: true }
];
const SIZES = ['lg', 'md', 'sm'] as const;
const MATRIX_STATES = ['placeholder', 'selected', 'invalid', 'disabled'] as const;

const TaskOptions = () =>
  TASKS.map((task) => (
    <SelectItem key={task.value} disabled={task.disabled} value={task.value}>
      {task.label}
    </SelectItem>
  ));

const meta = preview.meta({
  component: SelectTrigger,
  tags: ['autodocs'],
  args: {
    size: 'md',
    disabled: false
  },
  argTypes: {
    size: {
      control: 'radio',
      options: ['lg', 'md', 'sm']
    },
    disabled: {
      control: 'boolean'
    }
  },
  parameters: {
    layout: 'centered'
  }
});

export default meta;

export const Playground = meta.story({
  render: ({ size, disabled }) => (
    <div style={{ width: 280 }}>
      <Select disabled={disabled} items={AGENTS}>
        <SelectTrigger aria-label='Agent' size={size}>
          <SelectValue placeholder='Choose an agent' />
        </SelectTrigger>
        <SelectContent>
          {AGENTS.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
});

const ControlledRender = () => {
  const [value, setValue] = useState<string | null>('claude');
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <Select items={AGENTS} value={value} onValueChange={setValue}>
        <SelectTrigger aria-label='Agent'>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {AGENTS.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <span style={{ fontFamily: 'var(--font-sans)', color: 'var(--muted-foreground)' }}>
        value: {value ?? 'null'}
      </span>
    </div>
  );
};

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
      {SIZES.map((size) => (
        <div key={size} style={{ display: 'grid', alignContent: 'start', gap: 20 }}>
          <div style={{ fontSize: 12, opacity: 0.5 }}>{size.toUpperCase()}</div>
          {MATRIX_STATES.map((state) => (
            <Field key={state} invalid={state === 'invalid'}>
              <div style={{ fontSize: 12, opacity: 0.5 }}>{state}</div>
              <Select
                defaultValue={state === 'selected' || state === 'disabled' ? 'pizza' : undefined}
                disabled={state === 'disabled'}
                items={TASKS}
              >
                <SelectTrigger
                  aria-invalid={state === 'invalid' || undefined}
                  aria-label={`${size} ${state}`}
                  size={size}
                >
                  <SelectValue placeholder='Choose a task' />
                </SelectTrigger>
                <SelectContent>
                  <TaskOptions />
                </SelectContent>
              </Select>
              {state === 'invalid' && <FieldError error='Please choose a task' />}
            </Field>
          ))}
        </div>
      ))}

      <div style={{ display: 'grid', gap: 12, alignContent: 'start' }}>
        <strong>Groups</strong>
        <Select
          items={[
            ...AGENTS,
            { label: 'VS Code', value: 'vscode' },
            { label: 'JetBrains', value: 'jetbrains' }
          ]}
        >
          <SelectTrigger aria-label='Install to'>
            <SelectValue placeholder='Install to' />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Agents</SelectLabel>
              {AGENTS.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
            <SelectSeparator />
            <SelectGroup>
              <SelectLabel>Editors</SelectLabel>
              <SelectItem value='vscode'>VS Code</SelectItem>
              <SelectItem disabled value='jetbrains'>
                JetBrains
              </SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
      <div style={{ display: 'grid', gap: 12, alignContent: 'start' }}>
        <strong>Controlled</strong>
        <ControlledRender />
      </div>
      <Field style={{ maxWidth: 360 }}>
        <FieldLabel htmlFor='task-select'>Task</FieldLabel>
        <Select items={TASKS}>
          <SelectTrigger id='task-select'>
            <SelectValue placeholder='Choose a task' />
          </SelectTrigger>
          <SelectContent>
            <TaskOptions />
          </SelectContent>
        </Select>
        <FieldDescription>You can change this later.</FieldDescription>
      </Field>
    </div>
  )
});
