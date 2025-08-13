"use client";
/**
 * ErrorBoundary: Catches runtime errors and shows a friendly message.
 * Location: `src/components/ErrorBoundary.tsx`.
 */
import React from "react";

type Props = { children: React.ReactNode };

type State = { hasError: boolean; message?: string };

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: unknown): State {
    return { hasError: true, message: (error as Error)?.message };
  }

  override componentDidCatch(error: unknown) {
    console.error("ErrorBoundary caught:", error);
  }

  override render() {
    if (this.state.hasError) {
      return (
        <div className="alert alert-error">
          <span>Something went wrong. {this.state.message}</span>
        </div>
      );
    }
    return this.props.children;
  }
}
