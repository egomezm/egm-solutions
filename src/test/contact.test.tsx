import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, vi } from 'vitest';
import { ContactForm } from '../components/ContactForm';
import { LanguageProvider } from '../context/LanguageProvider';

const wrap = () =>
  render(
    <LanguageProvider>
      <ContactForm />
    </LanguageProvider>,
  );

async function fill() {
  await userEvent.type(screen.getByLabelText(/^Name/), 'Ada');
  await userEvent.type(screen.getByLabelText(/^Email/), 'ada@example.com');
  await userEvent.type(screen.getByLabelText(/trying to achieve/), 'Build a dashboard');
  await userEvent.click(screen.getByRole('button', { name: /send inquiry/i }));
}

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe('ContactForm', () => {
  it('validates required fields', async () => {
    wrap();
    await userEvent.click(screen.getByRole('button', { name: /send inquiry/i }));
    expect(screen.getAllByText('Required').length).toBe(2 + 1);
    expect(screen.getByLabelText(/^Name/)).toHaveAttribute('aria-invalid', 'true');
  });

  it('explains clearly when no endpoint is configured', async () => {
    vi.stubEnv('VITE_CONTACT_ENDPOINT', '');
    wrap();
    await fill();
    expect(await screen.findByRole('alert')).toHaveTextContent(/not connected yet/i);
  });

  it('posts to the endpoint and shows success', async () => {
    vi.stubEnv('VITE_CONTACT_ENDPOINT', 'https://forms.test/submit');
    const fetchMock = vi.fn().mockResolvedValue(new Response('', { status: 200 }));
    vi.stubGlobal('fetch', fetchMock);
    wrap();
    await fill();
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(/Message sent/));
    expect(fetchMock).toHaveBeenCalledWith(
      'https://forms.test/submit',
      expect.objectContaining({ method: 'POST' }),
    );
  });

  it('shows an error when the request fails', async () => {
    vi.stubEnv('VITE_CONTACT_ENDPOINT', 'https://forms.test/submit');
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('', { status: 500 })));
    wrap();
    await fill();
    expect(await screen.findByRole('alert')).toHaveTextContent(/Could not send/);
  });
});
