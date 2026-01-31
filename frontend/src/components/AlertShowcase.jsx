import React from 'react';
import {
  Alert,
  AlertIcon,
  AlertTitle,
  AlertDescription,
  AlertToolbar,
} from './ui/alert';
import { Button } from './ui/button';
import {
  CheckCircle,
  AlertCircle,
  Info,
  AlertTriangle,
  XCircle,
  Bell,
} from 'lucide-react';

export function AlertShowcase() {
  return (
    <div className="flex flex-col gap-5 p-10 w-full mx-auto max-w-[600px]">
      <h2 className="text-2xl font-bold text-brand-dark font-body mb-4">Enhanced Alert Components</h2>
      
      {/* Primary Alert */}
      <Alert variant="primary" appearance="light" close={true}>
        <AlertIcon>
          <Bell />
        </AlertIcon>
        <AlertDescription>
          <strong>Primary Alert:</strong> This is a primary alert with light appearance using Funnel Sans font.
        </AlertDescription>
        <AlertToolbar>
          <Button
            variant="ghost"
            size="sm"
            className="text-brand-primary hover:bg-brand-primary/10"
          >
            Action
          </Button>
        </AlertToolbar>
      </Alert>

      {/* Success Alert */}
      <Alert variant="success" appearance="light" close={true}>
        <AlertIcon>
          <CheckCircle />
        </AlertIcon>
        <AlertDescription>
          <strong>Success:</strong> Operation completed successfully with enhanced styling.
        </AlertDescription>
      </Alert>

      {/* Destructive Alert */}
      <Alert variant="destructive" appearance="light" close={true}>
        <AlertIcon>
          <XCircle />
        </AlertIcon>
        <AlertDescription>
          <strong>Error:</strong> Something went wrong. Please try again.
        </AlertDescription>
      </Alert>

      {/* Info Alert */}
      <Alert variant="info" appearance="light" close={true}>
        <AlertIcon>
          <Info />
        </AlertIcon>
        <AlertDescription>
          <strong>Information:</strong> Here's some important information for you to know.
        </AlertDescription>
      </Alert>

      {/* Warning Alert */}
      <Alert variant="warning" appearance="light" close={true}>
        <AlertIcon>
          <AlertTriangle />
        </AlertIcon>
        <AlertDescription>
          <strong>Warning:</strong> Please be careful with this action.
        </AlertDescription>
      </Alert>

      {/* Outline Variants */}
      <h3 className="text-lg font-semibold text-brand-dark font-body mt-6 mb-2">Outline Variants</h3>
      
      <Alert variant="primary" appearance="outline" size="sm">
        <AlertIcon>
          <Bell />
        </AlertIcon>
        <AlertDescription>
          Small outline alert with primary colors.
        </AlertDescription>
      </Alert>

      <Alert variant="success" appearance="outline" size="md">
        <AlertIcon>
          <CheckCircle />
        </AlertIcon>
        <AlertDescription>
          Medium outline success alert.
        </AlertDescription>
      </Alert>

      {/* Solid Variants */}
      <h3 className="text-lg font-semibold text-brand-dark font-body mt-6 mb-2">Solid Variants</h3>
      
      <Alert variant="primary" appearance="solid" size="lg">
        <AlertIcon>
          <Bell />
        </AlertIcon>
        <AlertDescription>
          Large solid primary alert with white text.
        </AlertDescription>
      </Alert>
    </div>
  );
}