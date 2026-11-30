import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Panel } from '../src/panel/Panel';

const box = { x: 0, y: 0, width: 10, height: 10 };

const rawAudit = (withIssues: boolean) => ({
  url: 'https://example.com/',
  title: 'Örnek',
  language: 'tr',
  durationMs: 12,
  axe: {
    engine: 'axe-core 4',
    passCount: 3,
    reviewCount: 1,
    violations: withIssues
      ? [
          {
            id: 'image-alt',
            impact: 'critical',
            tags: ['wcag111'],
            help: 'h',
            description: 'd',
            nodes: Array.from({ length: 7 }, (_value, index) => ({
              html: '<img>',
              target: [`#image-${index}`],
            })),
          },
        ]
      : [],
  },
  headings: [],
  images: [{ selector: '#a', html: '<img>', source: 'a.jpg', alt: 'Bir fincan', box }],
  mouseOnly: [],
});

const executeScript = vi.fn();
const createTab = vi.fn(async () => undefined);
let stored: Record<string, unknown> = {};

beforeEach(() => {
  executeScript.mockReset();
  createTab.mockClear();
  stored = {};
  vi.stubGlobal('chrome', {
    scripting: { executeScript },
    tabs: { query: vi.fn(async () => [{ id: 7 }]), create: createTab },
    storage: {
      local: {
        get: vi.fn(async () => stored),
        set: vi.fn(async (values: Record<string, unknown>) => {
          Object.assign(stored, values);
        }),
      },
    },
  });
});

const scanWith = async (withIssues: boolean) => {
  executeScript.mockResolvedValue([{ result: rawAudit(withIssues) }]);
  const user = userEvent.setup();
  render(<Panel locale="tr" />);
  await user.click(screen.getByRole('button', { name: 'Bu sekmeyi tara' }));
  await screen.findByRole('button', { name: 'Yeniden tara' });
  return user;
};

describe('Panel', () => {
  it('lists issues of the active tab', async () => {
    await scanWith(true);
    expect(screen.getByText('Görselin alternatif metni yok')).toBeInTheDocument();
    expect(screen.getByText('2 öğe daha')).toBeInTheDocument();
    expect(executeScript.mock.calls[0]?.[0]).toEqual({
      target: { tabId: 7 },
      files: ['content.js'],
    });
  });

  it('highlights one, all and none', async () => {
    const user = await scanWith(true);
    await user.click(screen.getByRole('button', { name: 'Sayfada göster: #image-0' }));
    expect(executeScript.mock.lastCall?.[0].args[0]).toMatchObject({ selector: '#image-0' });
    await user.click(screen.getByRole('button', { name: 'Sorunları sayfada göster' }));
    expect(executeScript.mock.lastCall?.[0].args[0]).toHaveLength(7);
    await user.click(screen.getByRole('button', { name: 'İşaretleri kaldır' }));
    expect(executeScript.mock.lastCall?.[0].args).toEqual([]);
  });

  it('opens the report in the configured web app', async () => {
    stored.webUrl = 'https://lens.example';
    const user = await scanWith(true);
    await user.click(screen.getByRole('button', { name: 'Raporu web’de aç' }));
    expect(createTab).toHaveBeenCalledWith({
      url: expect.stringMatching(/^https:\/\/lens\.example\/report#r=/),
    });
  });

  it('celebrates clean pages', async () => {
    await scanWith(false);
    expect(screen.getByText('Otomatik denetim sorun bulamadı')).toBeInTheDocument();
  });

  it('explains pages that cannot be scanned', async () => {
    executeScript.mockRejectedValue(new Error('denied'));
    const user = userEvent.setup();
    render(<Panel locale="en" />);
    await user.click(screen.getByRole('button', { name: 'Scan this tab' }));
    expect(await screen.findByText('This page could not be scanned')).toBeInTheDocument();
  });

  it('saves a valid web address', async () => {
    const user = userEvent.setup();
    render(<Panel locale="tr" />);
    await user.click(screen.getByText('Ayarlar'));
    const field = screen.getByLabelText('Web uygulamasının adresi');
    await user.clear(field);
    await user.type(field, 'ftp://x');
    await user.click(screen.getByRole('button', { name: 'Kaydet' }));
    expect(await screen.findByText(/http ya da https ile/)).toBeInTheDocument();
    await user.clear(field);
    await user.type(field, 'https://lens.example/');
    await user.click(screen.getByRole('button', { name: 'Kaydet' }));
    expect(await screen.findByText('Kaydedildi')).toBeInTheDocument();
    expect(stored.webUrl).toBe('https://lens.example');
  });
});
