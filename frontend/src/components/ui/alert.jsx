import * as React from 'react';
import { cn } from '../../lib/utils';
import { Button } from './button';
import { cva } from 'class-variance-authority';
import { X } from 'lucide-react';

const alertVariants = cva(
  'flex items-stretch w-full gap-2 font-body group-[.toaster]:w-(--width)',
  {
    variants: {
      variant: {
        secondary: '',
        primary: '',
        destructive: '',
        success: '',
        info: '',
        mono: '',
        warning: '',
      },
      icon: {
        primary: '',
        destructive: '',
        success: '',
        info: '',
        warning: '',
      },
      appearance: {
        solid: '',
        outline: '',
        light: '',
        stroke: 'text-brand-dark',
      },
      size: {
        lg: 'rounded-lg p-4 gap-3 text-base [&>[data-slot=alert-icon]>svg]:size-6 *:data-slot=alert-icon:mt-0 *:data-slot=alert-close:mt-0.5 *:data-slot=alert-close:-me-0.5',
        md: 'rounded-lg p-3.5 gap-2.5 text-sm [&>[data-slot=alert-icon]>svg]:size-5 *:data-slot=alert-icon:mt-0 *:data-slot=alert-close:-me-0.5',
        sm: 'rounded-md px-3 py-2.5 gap-2 text-xs [&>[data-slot=alert-icon]>svg]:size-4 *:data-alert-icon:mt-0.5 *:data-slot=alert-close:-me-0.5 [&>[data-slot=alert-close]>svg]:size-3.5!',
      },
    },
    compoundVariants: [
      {
        variant: 'secondary',
        appearance: 'solid',
        className:
          'bg-brand-secondary/10 text-brand-dark *:data-alert-close:text-brand-dark',
      },
      {
        variant: 'primary',
        appearance: 'solid',
        className:
          'bg-brand-primary text-brand-dark *:data-alert-close:text-brand-dark',
      },
      {
        variant: 'destructive',
        appearance: 'solid',
        className:
          'bg-red-500 text-white *:data-alert-close:text-white',
      },
      {
        variant: 'success',
        appearance: 'solid',
        className: 'bg-green-500 text-white *:data-alert-close:text-white',
      },
      {
        variant: 'info',
        appearance: 'solid',
        className: 'bg-blue-500 text-white *:data-alert-close:text-white',
      },
      {
        variant: 'warning',
        appearance: 'solid',
        className: 'bg-[#061621] text-brand-dark *:data-alert-close:text-brand-dark',
      },
      {
        variant: 'mono',
        appearance: 'solid',
        className:
          'bg-brand-dark text-brand-white *:data-alert-close:text-brand-white',
      },

      {
        variant: 'secondary',
        appearance: 'outline',
        className:
          'border border-brand-secondary/30 bg-brand-white text-brand-dark *:data-alert-close:text-brand-dark',
      },
      {
        variant: 'primary',
        appearance: 'outline',
        className:
          'border border-brand-primary/30 bg-brand-white text-brand-primary *:data-alert-close:text-brand-dark',
      },
      {
        variant: 'destructive',
        appearance: 'outline',
        className:
          'border border-red-500/30 bg-brand-white text-red-500 *:data-alert-close:text-brand-dark',
      },
      {
        variant: 'success',
        appearance: 'outline',
        className:
          'border border-green-500/30 bg-brand-white text-green-500 *:data-alert-close:text-brand-dark',
      },
      {
        variant: 'info',
        appearance: 'outline',
        className:
          'border border-blue-500/30 bg-brand-white text-blue-500 *:data-alert-close:text-brand-dark',
      },
      {
        variant: 'warning',
        appearance: 'outline',
        className:
          'border border-[#061621]/30 bg-brand-white text-[#061621] *:data-alert-close:text-brand-dark',
      },
      {
        variant: 'mono',
        appearance: 'outline',
        className:
          'border border-brand-secondary/30 bg-brand-white text-brand-dark *:data-alert-close:text-brand-dark',
      },

      {
        variant: 'secondary',
        appearance: 'stroke',
        className:
          'border border-brand-secondary/30 bg-brand-white [&>div:first-of-type>svg]:text-brand-dark',
      },
      {
        variant: 'primary',
        appearance: 'stroke',
        className:
          'border border-brand-primary/30 bg-brand-white [&>div:first-of-type>svg]:text-brand-primary',
      },
      {
        variant: 'destructive',
        appearance: 'stroke',
        className:
          'border border-red-500/30 bg-brand-white [&>div:first-of-type>svg]:text-red-500',
      },
      {
        variant: 'success',
        appearance: 'stroke',
        className:
          'border border-green-500/30 bg-brand-white [&>div:first-of-type>svg]:text-green-500',
      },
      {
        variant: 'info',
        appearance: 'stroke',
        className:
          'border border-blue-500/30 bg-brand-white [&>div:first-of-type>svg]:text-blue-500',
      },
      {
        variant: 'warning',
        appearance: 'stroke',
        className:
          'border border-[#061621]/30 bg-brand-white [&>div:first-of-type>svg]:text-[#061621]',
      },
      {
        variant: 'mono',
        appearance: 'stroke',
        className:
          'border border-brand-secondary/30 bg-brand-white [&>div:first-of-type>svg]:text-brand-dark',
      },

      {
        variant: 'secondary',
        appearance: 'light',
        className: 'bg-brand-secondary/10 border border-brand-secondary/20 text-brand-dark',
      },
      {
        variant: 'primary',
        appearance: 'light',
        className:
          'bg-brand-primary/5 border border-brand-primary/20 text-brand-dark [&>div:first-of-type>svg]:text-brand-primary',
      },
      {
        variant: 'destructive',
        appearance: 'light',
        className:
          'bg-red-50 border border-red-200 text-brand-dark [&>div:first-of-type>svg]:text-red-500',
      },
      {
        variant: 'success',
        appearance: 'light',
        className:
          'bg-green-50 border border-green-200 text-brand-dark [&>div:first-of-type>svg]:text-green-500',
      },
      {
        variant: 'info',
        appearance: 'light',
        className:
          'bg-blue-50 border border-blue-200 text-brand-dark [&>div:first-of-type>svg]:text-blue-500',
      },
      {
        variant: 'warning',
        appearance: 'light',
        className:
          'bg-[#061621]/5 border border-[#061621]/20 text-brand-dark [&>div:first-of-type>svg]:text-[#061621]',
      },

      {
        variant: 'mono',
        icon: 'primary',
        className: '[&>div:first-of-type>svg]:text-brand-primary',
      },
      {
        variant: 'mono',
        icon: 'warning',
        className: '[&>div:first-of-type>svg]:text-[#061621]',
      },
      {
        variant: 'mono',
        icon: 'success',
        className: '[&>div:first-of-type>svg]:text-green-500',
      },
      {
        variant: 'mono',
        icon: 'destructive',
        className: '[&>div:first-of-type>svg]:text-red-500',
      },
      {
        variant: 'mono',
        icon: 'info',
        className: '[&>div:first-of-type>svg]:text-blue-500',
      },
    ],
    defaultVariants: {
      variant: 'secondary',
      appearance: 'light',
      size: 'md',
    },
  },
);

function Alert({
  className,
  variant,
  size,
  icon,
  appearance,
  close = false,
  onClose,
  children,
  ...props
}) {
  return (
    <div
      data-slot="alert"
      role="alert"
      className={cn(
        alertVariants({ variant, size, icon, appearance }),
        className,
      )}
      {...props}
    >
      {children}
      {close && (
        <Button
          size="sm"
          variant="ghost"
          onClick={onClose}
          aria-label="Dismiss"
          data-alert-close="true"
          className={cn('group shrink-0 size-4 hover:bg-brand-secondary/10')}
        >
          <X className="opacity-60 group-hover:opacity-100 size-4" />
        </Button>
      )}
    </div>
  );
}

function AlertTitle({
  className,
  ...props
}) {
  return (
    <div
      data-slot="alert-title"
      className={cn('grow tracking-tight font-body font-semibold text-left', className)}
      {...props}
    />
  );
}

function AlertIcon({ children, className, ...props }) {
  return (
    <div
      data-slot="alert-icon"
      className={cn('shrink-0', className)}
      {...props}
    >
      {children}
    </div>
  );
}

function AlertToolbar({ children, className, ...props }) {
  return (
    <div data-slot="alert-toolbar" className={cn(className)} {...props}>
      {children}
    </div>
  );
}

function AlertDescription({
  className,
  ...props
}) {
  return (
    <div
      data-slot="alert-description"
      className={cn('text-sm [&_p]:leading-relaxed [&_p]:mb-2 font-body text-left', className)}
      {...props}
    />
  );
}

function AlertContent({
  className,
  ...props
}) {
  return (
    <div
      data-slot="alert-content"
      className={cn(
        'space-y-2 [&_[data-slot=alert-title]]:font-semibold font-body text-left',
        className,
      )}
      {...props}
    />
  );
}

export {
  Alert,
  AlertContent,
  AlertDescription,
  AlertIcon,
  AlertTitle,
  AlertToolbar,
};
