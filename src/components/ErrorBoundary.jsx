import { Component } from "react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error("Portfolio render error:", error, info);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    const { error } = this.state;

    if (error) {
      return (
        <div className="error-fallback" role="alert">
          <div className="error-fallback-card glass">
            <p className="error-fallback-kicker">Something went wrong</p>
            <h1>This page hit an unexpected error.</h1>
            <p className="error-fallback-message">
              {error.message || String(error)}
            </p>
            <button
              type="button"
              className="button button-primary"
              onClick={this.handleReload}
            >
              Reload page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
