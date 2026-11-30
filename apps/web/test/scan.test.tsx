import 'fake-indexeddb/auto';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { buildReport } from '../../../packages/core/test/builders';
import type * as ScanStream from '../src/client/scan-stream';
import { ScanFailure } from '../src/client/scan-stream';
import { LanguageLinks } from '../src/components/layout/LanguageLinks';
import { NavLinks } from '../src/components/layout/NavLinks';
import { ThemeSelect } from '../src/components/layout/ThemeSelect';
import { SampleList } from '../src/components/scan/SampleList';
import { ScanWorkspace } from '../src/components/scan/ScanWorkspace';
import { renderWithProviders } from './support';

const mocks = vi.hoisted(() => ({ requestScan: vi.fn(), push: vi.fn() }));

vi.mock('../src/client/scan-stream', async (importOriginal) => ({
  ...(await importOriginal<typeof ScanStream>()),
  requestScan: mocks.requestScan,
}));

vi.mock('../src/i18n/navigation', () => ({
  Link: ({ href, children, ...rest }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
  useRouter: () => ({ push: mocks.push }),
  usePathname: () => '/history',
}));

const samples = [{ id: 'forms', name: 'Formlar', href: '/fixtures/forms.html' }];

const renderWorkspace = () => {
  renderWithProviders(
    <ScanWorkspace>
      <SampleList samples={samples} />
    </ScanWorkspace>,
  );
  return userEvent.setup();
};

beforeEach(() => {
  mocks.requestScan.mockReset();
  mocks.push.mockReset();
});

describe('ScanWorkspace', () => {
  it('validates the address before scanning', async () => {
    const user = renderWorkspace();
    await user.type(screen.getByLabelText('Sayfa adresi'), 'http://localhost');
    await user.click(screen.getByRole('button', { name: 'Sayfayı tara' }));
    expect(screen.getByText(/özel ağdaki adresler/)).toBeInTheDocument();
    expect(mocks.requestScan).not.toHaveBeenCalled();
    await user.type(screen.getByLabelText('Sayfa adresi'), 'x');
    expect(screen.queryByText(/özel ağdaki adresler/)).toBeNull();
  });

  it('opens the report when the scan finishes', async () => {
    mocks.requestScan.mockResolvedValue(buildReport({ id: 'done' }));
    const user = renderWorkspace();
    await user.type(screen.getByLabelText('Sayfa adresi'), 'example.com');
    await user.click(screen.getByRole('button', { name: 'Sayfayı tara' }));
    await vi.waitFor(() => expect(mocks.push).toHaveBeenCalledWith('/report?id=done'));
    expect(mocks.requestScan.mock.calls[0]?.[0]).toEqual({ url: 'https://example.com/' });
  });

  it('can be cancelled', async () => {
    mocks.requestScan.mockReturnValue(new Promise(() => undefined));
    const user = renderWorkspace();
    await user.click(screen.getByRole('button', { name: 'Formlar sayfasını tara' }));
    expect(screen.getByRole('heading', { name: 'Sayfa denetleniyor' })).toHaveFocus();
    await user.click(screen.getByRole('button', { name: 'Taramayı iptal et' }));
    expect(screen.getByLabelText('Sayfa adresi')).toBeInTheDocument();
  });

  it('explains failures and retries', async () => {
    mocks.requestScan.mockRejectedValueOnce(new ScanFailure('rate-limited', 42));
    mocks.requestScan.mockRejectedValueOnce(new Error('odd'));
    const user = renderWorkspace();
    await user.click(screen.getByRole('button', { name: 'Örnek sayfayı tara' }));
    expect(await screen.findByText(/42 saniye/)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Yeniden dene' }));
    expect(await screen.findByText('Tarama tamamlanamadı')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Başka bir adres gir' }));
    expect(screen.getByLabelText('Sayfa adresi')).toBeInTheDocument();
  });
});

describe('layout', () => {
  it('marks the current page and language', async () => {
    renderWithProviders(
      <>
        <NavLinks
          items={[
            { href: '/', label: 'Denetle' },
            { href: '/history', label: 'Geçmiş' },
          ]}
        />
        <LanguageLinks label="Dil" />
      </>,
    );
    expect(screen.getByRole('link', { name: 'Geçmiş' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Denetle' })).not.toHaveAttribute('aria-current');
    expect(screen.getByRole('link', { name: 'Türkçe' })).toHaveAttribute('aria-current', 'page');
  });

  it('changes the theme', async () => {
    renderWithProviders(<ThemeSelect />);
    await userEvent.selectOptions(screen.getByLabelText('Tema'), 'dark');
    expect(document.documentElement.dataset.theme).toBe('dark');
  });
});
