import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Helmet, HelmetProvider } from 'react-helmet-async';

const rootElement = document.getElementById('root')!;
if (!rootElement.innerHTML) {
  const root = createRoot(rootElement);
  root.render(
    <StrictMode>
      <HelmetProvider>
        <Helmet titleTemplate="%s | Workbench">
          <title>Workbench</title>
        </Helmet>
        <h1>Workbench</h1>
      </HelmetProvider>
    </StrictMode>,
  );
}
