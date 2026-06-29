"use client";

import { Component, ReactNode, Suspense } from "react";

/**
 * ErrorBoundary minimale. Doit être un Client Component (les boundaries
 * d'erreur React reposent sur le cycle de vie côté client). Elle n'est PAS un
 * composant de données : elle ne fait qu'envelopper, la contrainte « aucun
 * use client sur les composants de données » reste respectée.
 */
class ErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

/**
 * Combine une boundary d'erreur et une boundary Suspense propres à UN bloc.
 * - `skeleton` : affiché tant que les données du bloc ne sont pas prêtes.
 * - `error`    : affiché si le bloc échoue, sans impacter les autres blocs.
 */
export function DashboardSection({
  skeleton,
  error,
  children,
}: {
  skeleton: ReactNode;
  error: ReactNode;
  children: ReactNode;
}) {
  return (
    <ErrorBoundary fallback={error}>
      <Suspense fallback={skeleton}>{children}</Suspense>
    </ErrorBoundary>
  );
}
