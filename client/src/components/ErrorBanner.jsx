import React from "react";

export default function ErrorBanner({ message }) {
  return <div className="error-banner">⚠️ {message}</div>;
}
