import { Input as InputPrimitive } from '@base-ui/react/input';
import { cn } from '@siberiacancode/reactuse';

import styles from './input.module.css';

export type InputSize = 'lg' | 'md' | 'sm';

export type InputProps = Omit<InputPrimitive.Props, 'size'> & { size?: InputSize };

export const Input = ({ className, size = 'md', ...props }: InputProps) => (
  <InputPrimitive
    className={cn(styles.input, styles[size], className)}
    data-size={size}
    data-slot='input'
    {...props}
  />
);
