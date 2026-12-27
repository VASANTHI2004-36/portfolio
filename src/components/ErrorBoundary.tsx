import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = { hasError: false };

  public static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Portfolio runtime error:', error, info);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#07080b] px-6 text-center text-white">
          <div className="max-w-md rounded-2xl border border-white/10 bg-[#0e131d] p-8">
            <h1 className="font-display text-2xl font-semibold">Something went wrong</h1>
            <p className="mt-3 text-sm text-slate-400">
              A rendering error occurred. Please reload the page to restore the 3D experience.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black hover:bg-slate-200"
            >
              Reload Portfolio
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
