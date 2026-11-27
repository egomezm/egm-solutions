import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';
import { LanguageProvider } from '../context/LanguageProvider';
import { ThemeProvider } from '../context/ThemeProvider';

function renderAt(path: string) {
  return render(
    <ThemeProvider>
      <LanguageProvider>
        <MemoryRouter initialEntries={[path]}>
          <App />
        </MemoryRouter>
      </LanguageProvider>
    </ThemeProvider>,
  );
}

describe('App', () => {
  it('renders the home hero and footer version', () => {
    renderAt('/');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Two decades/);
    expect(screen.getByTestId('app-version')).toHaveTextContent(__APP_VERSION__);
  });

  it('routes to a case study detail page', async () => {
    renderAt('/portfolio/logistics');
    expect(await screen.findByRole('heading', { level: 1, name: /Logistics/ })).toBeInTheDocument();
  });

  it('toggles theme and persists it', async () => {
    renderAt('/');
    await userEvent.click(screen.getByRole('button', { name: /light theme/i }));
    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
    expect(localStorage.getItem('egm.theme')).toBe('light');
  });

  it('switches language, updates <html lang> and remembers it', async () => {
    renderAt('/');
    await userEvent.click(screen.getByRole('button', { name: /Español/ }));
    expect(document.documentElement.lang).toBe('es');
    expect(localStorage.getItem('egm.lang')).toBe('es');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Dos décadas/);
  });

  it('expands a case study card', async () => {
    renderAt('/portfolio');
    const [toggle] = await screen.findAllByRole('button', { name: /expand details/i });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
  });

  it('loads services content from egm-services.json', async () => {
    renderAt('/services');
    expect(await screen.findByText(/Business Analytics & Custom Dashboards/)).toBeInTheDocument();
  });
});
