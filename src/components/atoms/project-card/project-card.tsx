import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { cn } from '@siberiacancode/reactuse';

import { typographyVariants } from '../typography/typography';

import styles from './project-card.module.css';

export type ProjectCardProps = useRender.ComponentProps<'article'>;

export const ProjectCard = ({ className, render, ...props }: ProjectCardProps) =>
  useRender({
    defaultTagName: 'article',
    render,
    props: mergeProps<'article'>({ className: cn(styles.card, className as string) }, props),
    state: { slot: 'project-card' }
  });

export type ProjectCardImageProps = useRender.ComponentProps<'img'>;

export const ProjectCardImage = ({ className, render, ...props }: ProjectCardImageProps) =>
  useRender({
    defaultTagName: 'img',
    render,
    props: mergeProps<'img'>({ className: cn(styles.image, className as string) }, props),
    state: { slot: 'project-card-image' }
  });

export type ProjectCardContentProps = useRender.ComponentProps<'div'>;

export const ProjectCardContent = ({ className, render, ...props }: ProjectCardContentProps) =>
  useRender({
    defaultTagName: 'div',
    render,
    props: mergeProps<'div'>({ className: cn(styles.content, className as string) }, props),
    state: { slot: 'project-card-content' }
  });

export type ProjectCardAuthorProps = useRender.ComponentProps<'p'>;

export const ProjectCardAuthor = ({ className, render, ...props }: ProjectCardAuthorProps) =>
  useRender({
    defaultTagName: 'p',
    render,
    props: mergeProps<'p'>(
      {
        className: cn(
          typographyVariants({ variant: 'body-sm' }),
          styles.author,
          className as string
        )
      },
      props
    ),
    state: { slot: 'project-card-author' }
  });

export type ProjectCardTitleProps = useRender.ComponentProps<'h2'>;

export const ProjectCardTitle = ({ className, render, ...props }: ProjectCardTitleProps) =>
  useRender({
    defaultTagName: 'h2',
    render,
    props: mergeProps<'h2'>(
      {
        className: cn(
          typographyVariants({ variant: 'title-md' }),
          styles.title,
          className as string
        )
      },
      props
    ),
    state: { slot: 'project-card-title' }
  });

export type ProjectCardActionsProps = useRender.ComponentProps<'div'>;

export const ProjectCardActions = ({ className, render, ...props }: ProjectCardActionsProps) =>
  useRender({
    defaultTagName: 'div',
    render,
    props: mergeProps<'div'>({ className: cn(styles.actions, className as string) }, props),
    state: { slot: 'project-card-actions' }
  });

export type ProjectCardCodeLinkProps = useRender.ComponentProps<'a'>;

export const ProjectCardCodeLink = ({ className, render, ...props }: ProjectCardCodeLinkProps) =>
  useRender({
    defaultTagName: 'a',
    render,
    props: mergeProps<'a'>({ className: cn(styles.code_link, className as string) }, props),
    state: { slot: 'project-card-code-link' }
  });

export type ProjectCardFrameworkProps = useRender.ComponentProps<'span'>;

export const ProjectCardFramework = ({ className, render, ...props }: ProjectCardFrameworkProps) =>
  useRender({
    defaultTagName: 'span',
    render,
    props: mergeProps<'span'>({ className: cn(styles.framework, className as string) }, props),
    state: { slot: 'project-card-framework' }
  });
