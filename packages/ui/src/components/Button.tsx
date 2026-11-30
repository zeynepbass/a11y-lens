import type { ButtonHTMLAttributes, MouseEvent } from 'react';
import { classNames } from './class-names';

export type ButtonVariant = 'secondary' | 'primary' | 'quiet';

export const buttonClass = (variant: ButtonVariant = 'secondary'): string =>
  classNames('al-button', variant !== 'secondary' && `al-button--${variant}`);

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  unavailable?: boolean;
};

export const Button = ({
  variant = 'secondary',
  unavailable = false,
  className,
  onClick,
  type = 'button',
  ...rest
}: ButtonProps) => {
  const handleClick = (event: MouseEvent<HTMLButtonElement>): void => {
    if (unavailable) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  return (
    <button
      {...rest}
      type={type}
      className={classNames(buttonClass(variant), className)}
      onClick={handleClick}
      {...(unavailable ? { 'aria-disabled': true } : {})}
    />
  );
};
