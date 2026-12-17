'use client';

import { Accordion as AccordionPrimitive } from '@base-ui/react/accordion';
import { cn } from '@siberiacancode/reactuse';
import { ChevronDownIcon } from 'lucide-react';

import styles from './accordion.module.css';

export type AccordionProps = AccordionPrimitive.Root.Props;

export const Accordion = ({ className, ...props }: AccordionProps) => (
  <AccordionPrimitive.Root
    className={cn(styles.accordion, className)}
    data-slot='accordion'
    {...props}
  />
);

export type AccordionItemProps = AccordionPrimitive.Item.Props;

export const AccordionItem = ({ className, ...props }: AccordionItemProps) => (
  <AccordionPrimitive.Item
    className={cn(styles.accordion_item, className)}
    data-slot='accordion-item'
    {...props}
  />
);

export type AccordionTriggerProps = AccordionPrimitive.Trigger.Props;

export const AccordionTrigger = ({ className, children, ...props }: AccordionTriggerProps) => (
  <AccordionPrimitive.Header className={styles.accordion_header}>
    <AccordionPrimitive.Trigger
      className={cn(styles.accordion_trigger, className)}
      data-slot='accordion-trigger'
      {...props}
    >
      {children}
      <ChevronDownIcon
        aria-hidden='true'
        className={styles.accordion_trigger_icon}
        data-slot='accordion-trigger-icon'
      />
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
);

export type AccordionContentProps = AccordionPrimitive.Panel.Props;

export const AccordionContent = ({ className, children, ...props }: AccordionContentProps) => (
  <AccordionPrimitive.Panel
    className={styles.accordion_content}
    data-slot='accordion-content'
    {...props}
  >
    <div className={cn(styles.accordion_content_inner, className)}>{children}</div>
  </AccordionPrimitive.Panel>
);
