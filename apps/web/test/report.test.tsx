import 'fake-indexeddb/auto';
import type { Report } from '@a11y-lens/core';
import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { buildIssue, buildReport } from '../../../packages/core/test/builders';
import { saveReport } from '../src/client/report-storage';
import { useReportStore } from '../src/client/stores';
import { toShareHash } from '@a11y-lens/core';
import { CompareView } from '../src/components/history/CompareView';
import { HistoryView } from '../src/components/history/HistoryView';
import { ReportView } from '../src/components/report/ReportView';
import { renderWithProviders } from './support';

const navigation = vi.hoisted(() => ({ search: '', push: vi.fn() }));

vi.mock('next/navigation', () => ({
  useSearchParams: () => new URLSearchParams(navigation.search),
}));

vi.mock('../src/i18n/navigation', () => ({
  Link: ({
    href,
    children,
    className,
  }: {
    href: string;
    children: React.ReactNode;
    className?: string;
  }) => (
    <a href={href} className={className}>
      {children}
    </a>
  ),
  useRouter: () => ({ push: navigation.push }),
  usePathname: () => '/',
}));

const box = { x: 10, y: 400, width: 100, height: 30 };

const fullReport = (id = 'full'): Report =>
  buildReport({
    id,
    title: 'Dükkân',
    issues: [
      buildIssue({
        count: 4,
        nodes: [1, 2, 3].map((index) => ({
          selector: `#image-${index}`,
          html: '<img>',
          fix: '<img alt="…">',
          snapshot: 'data:image/jpeg;base64,AA==',
        })),
      }),
      buildIssue({
        ruleId: 'color-contrast',
        severity: 'serious',
        category: 'contrast',
        criteria: ['1.4.3'],
        title: { tr: 'Metin kontrastı yetersiz', en: 'Text contrast is too low' },
        nodes: ['#999999', '#999999', '#808080'].map((foreground) => ({
          selector: 'p',
          html: '<p>',
          contrast: {
            foreground,
            background: foreground === '#808080' ? '#777777' : '#ffffff',
            ratio: 2.8,
            required: 4.5,
            fontSize: 16,
            fontWeight: 400,
          },
        })),
      }),
      buildIssue({
        ruleId: 'region',
        severity: 'moderate',
        principle: 'operable',
        bestPractice: true,
        title: { tr: 'İçerik bölge dışında', en: 'Outside' },
        nodes: [{ selector: 'div', html: '<div>' }],
      }),
    ],
    headings: [
      { level: 2, text: 'Ürünler', selector: 'h2' },
      { level: 4, text: '', selector: 'h4' },
    ],
    keyboard: {
      stops: [1, 2, 3].map((index) => ({
        index,
        selector: `#stop-${index}`,
        role: 'a',
        name: index === 3 ? '' : `Durak ${index}`,
        box: { ...box, y: index * 200 },
        fixed: false,
        focusVisible: index !== 2,
        positiveTabindex: index === 1,
      })),
      expectedCount: 5,
      reachedEnd: false,
      trap: ['#stop-2', '#stop-3'],
      jumps: [{ from: 2, to: 3 }],
    },
    images: [
      { selector: '#a', source: 'https://example.com/a.jpg?x', alt: null, verdict: 'missing', box },
      { selector: '#b', source: 'data:image/png;base64,AA', alt: '', verdict: 'empty', box },
      { selector: '#c', source: 'c.jpg', alt: 'Fincan', verdict: 'ok', box: { ...box, width: 0 } },
    ],
    screenshot: { dataUrl: 'data:image/jpeg;base64,AA==', width: 1280, height: 800 },
  });

const show = async (report: Report) => {
  await saveReport(report);
  navigation.search = `id=${report.id}`;
  renderWithProviders(<ReportView />);
  await screen.findByRole('heading', { level: 1, name: report.title });
  return userEvent.setup();
};

beforeEach(() => {
  navigation.search = '';
  navigation.push.mockReset();
  window.location.hash = '';
  useReportStore.getState().reset();
});

describe('ReportView', () => {
  it('groups issues and reveals remaining elements', async () => {
    const user = await show(fullReport());
    expect(screen.getByRole('heading', { name: 'Algılanabilir' })).toBeInTheDocument();
    expect(screen.getByText('3 sorun gösteriliyor')).toBeInTheDocument();
    await user.click(
      screen.getAllByRole('button', { name: 'Kalan 2 öğeyi göster' })[0] as HTMLElement,
    );
    expect(screen.getByAltText('3. öğenin sayfadaki görünümü')).toBeInTheDocument();
  });

  it('filters by severity, principle and best practice', async () => {
    const user = await show(fullReport());
    await user.click(screen.getByRole('button', { name: /^Kritik/ }));
    expect(screen.queryByRole('heading', { name: 'Görselin alternatif metni yok' })).toBeNull();
    await user.click(screen.getByRole('button', { name: 'İyi uygulamaları göster' }));
    expect(screen.queryByRole('heading', { name: 'İçerik bölge dışında' })).toBeNull();
    await user.click(screen.getByRole('button', { name: 'Algılanabilir' }));
    expect(screen.getByText('Seçili filtrelere uyan sorun yok.')).toBeInTheDocument();
  });

  it('draws the keyboard map with problems', async () => {
    const user = await show(fullReport());
    await user.click(screen.getByRole('tab', { name: 'Klavye Haritası' }));
    expect(screen.getByText('Odak tuzağı bulundu')).toBeInTheDocument();
    const rows = within(screen.getByRole('table', { name: 'Odak sırası' })).getAllByRole('row');
    expect(rows[1]).toHaveTextContent('Pozitif tabindex');
    expect(rows[2]).toHaveTextContent('Tuzakta, Odak görünmüyor');
    expect(rows[3]).toHaveTextContent('Sıra geriye sıçrıyor');
    expect(rows[3]).toHaveTextContent('Adı yok');
    expect(document.querySelectorAll('[data-stop]')).toHaveLength(3);
  });

  it('draws the heading tree', async () => {
    const user = await show(fullReport());
    await user.click(screen.getByRole('tab', { name: 'Başlık Ağacı' }));
    expect(screen.getByText('Sayfada birinci düzey başlık yok.')).toBeInTheDocument();
    expect(screen.getByText(/beklenen h3/)).toBeInTheDocument();
    expect(screen.getByText('Boş başlık')).toBeInTheDocument();
  });

  it('merges identical color pairs', async () => {
    const user = await show(fullReport());
    await user.click(screen.getByRole('tab', { name: 'Kontrast' }));
    expect(screen.getAllByRole('article')).toHaveLength(2);
    expect(screen.getByText(/^2 öğede/)).toBeInTheDocument();
    expect(screen.getAllByText('Bu arka planla ulaşılamaz').length).toBeGreaterThan(0);
  });

  it('switches the simulated vision', async () => {
    const user = await show(fullReport());
    await user.click(screen.getByRole('tab', { name: 'Renk Körlüğü' }));
    await user.click(screen.getByLabelText(/Tritanopi/));
    expect(screen.getByAltText('Sayfanın Tritanopi ile görünümü')).toHaveStyle({
      filter: 'url(#vision-tritanopia)',
    });
  });

  it('lists image alternatives', async () => {
    const user = await show(fullReport());
    await user.click(screen.getByRole('tab', { name: 'Alt Metinler' }));
    expect(screen.getByText('alt niteliği yok')).toBeInTheDocument();
    expect(screen.getByText('“Fincan”')).toBeInTheDocument();
  });

  it('shares and exports', async () => {
    const user = await show(fullReport());
    const create = vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:x');
    const print = vi.fn();
    vi.stubGlobal('print', print);
    window.print = print;
    await user.click(screen.getByRole('button', { name: 'Bağlantıyı kopyala' }));
    expect(await screen.findByText('Bağlantı kopyalandı')).toBeInTheDocument();
    expect(screen.getByLabelText<HTMLInputElement>('Paylaşım bağlantısı').value).toContain('#r=');
    await user.click(screen.getByRole('button', { name: 'JSON indir' }));
    await user.click(screen.getByRole('button', { name: 'HTML indir' }));
    expect(create).toHaveBeenCalledTimes(2);
    await user.click(screen.getByRole('button', { name: /PDF/ }));
    await vi.waitFor(() => expect(print).toHaveBeenCalled());
    window.dispatchEvent(new Event('beforeprint'));
    expect(useReportStore.getState().tab).toBe('issues');
  });

  it('celebrates clean reports', async () => {
    const user = await show(buildReport({ id: 'clean', title: 'Temiz', issues: [], headings: [] }));
    expect(screen.getByText('Otomatik denetim sorun bulamadı')).toBeInTheDocument();
    for (const [tab, text] of [
      ['Klavye Haritası', 'Sayfada klavyeyle ulaşılabilen bir öğe yok.'],
      ['Başlık Ağacı', 'Sayfada başlık yok.'],
      ['Kontrast', 'Kontrast hatası bulunmadı.'],
      ['Renk Körlüğü', 'Bu raporda ekran görüntüsü yok.'],
      ['Alt Metinler', 'Sayfada görsel yok.'],
    ] as const) {
      await user.click(screen.getByRole('tab', { name: tab }));
      expect(screen.getByText(text)).toBeInTheDocument();
    }
  });

  it('opens shared reports and explains what is missing', async () => {
    window.location.hash = toShareHash(fullReport());
    renderWithProviders(<ReportView />);
    const user = userEvent.setup();
    expect(await screen.findByText(/özet bağlantısından/)).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: 'Klavye Haritası' }));
    expect(screen.getByText('Klavye yürüyüşü bu raporda yer almıyor.')).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: 'Alt Metinler' }));
    expect(screen.getByText('Görsel listesi bu raporda yer almıyor.')).toBeInTheDocument();
  });

  it('explains missing reports', async () => {
    navigation.search = 'id=missing';
    renderWithProviders(<ReportView />);
    expect(await screen.findByText('Rapor bulunamadı')).toBeInTheDocument();
  });
});

describe('HistoryView and CompareView', () => {
  it('compares two selected scans in chronological order', async () => {
    await saveReport(
      buildReport({ id: 'old', scannedAt: '2026-03-01T00:00:00.000Z', title: 'Eski' }),
    );
    await saveReport(
      buildReport({ id: 'new', scannedAt: '2026-04-01T00:00:00.000Z', title: '', issues: [] }),
    );
    renderWithProviders(<HistoryView />);
    const user = userEvent.setup();
    await user.click(await screen.findByRole('checkbox', { name: /Başlıksız sayfa/ }));
    await user.click(screen.getByRole('checkbox', { name: /Eski/ }));
    await user.click(screen.getByRole('button', { name: 'Seçilenleri karşılaştır' }));
    expect(navigation.push).toHaveBeenCalledWith('/compare?before=old&after=new');
    await user.click(screen.getByRole('checkbox', { name: /Eski/ }));
    expect(screen.getByText('1 / 2 tarama seçildi')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Eski.*sil/ }));
    await vi.waitFor(() => expect(screen.queryByText('Eski')).toBeNull());
  });

  it('shows fixed issues and the score change', async () => {
    await saveReport(buildReport({ id: 'before' }));
    await saveReport(buildReport({ id: 'after', issues: [] }));
    navigation.search = 'before=before&after=after';
    renderWithProviders(<CompareView />);
    expect(await screen.findByText('Skor değişimi: +15')).toBeInTheDocument();
    expect(screen.getByText('1 öğeden 0 öğeye')).toBeInTheDocument();
  });

  it('explains missing comparisons', async () => {
    renderWithProviders(<CompareView />);
    expect(await screen.findByText(/iki tarama bulunamadı/)).toBeInTheDocument();
  });
});
