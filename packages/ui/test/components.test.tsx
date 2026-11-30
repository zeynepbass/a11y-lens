import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import {
  Button,
  buttonClass,
  CodeBlock,
  ColorSwatch,
  Notice,
  ProgressSteps,
  ScoreRing,
  SeverityBadge,
  SkipLink,
  Tabs,
  Tag,
  TextField,
  ToggleChip,
  VisuallyHidden,
} from '../src';
import { severities } from '@a11y-lens/core';

describe('Button', () => {
  it('runs its action', async () => {
    const action = vi.fn();
    render(<Button onClick={action}>Tara</Button>);
    await userEvent.click(screen.getByRole('button', { name: 'Tara' }));
    expect(action).toHaveBeenCalledOnce();
  });

  it('stays focusable while unavailable but does nothing', async () => {
    const action = vi.fn();
    render(
      <Button unavailable onClick={action}>
        Tara
      </Button>,
    );
    const button = screen.getByRole('button');
    await userEvent.click(button);
    expect(button).toHaveAttribute('aria-disabled', 'true');
    expect(button).not.toBeDisabled();
    expect(action).not.toHaveBeenCalled();
  });

  it('exposes variants', () => {
    expect(buttonClass()).toBe('al-button');
    expect(buttonClass('primary')).toContain('al-button--primary');
  });
});

describe('SeverityBadge', () => {
  it('uses a distinct shape and a text label for every severity', () => {
    const { container } = render(
      <>
        {severities.map((severity) => (
          <SeverityBadge key={severity} severity={severity} label={severity} />
        ))}
      </>,
    );
    const outlines = [...container.querySelectorAll('svg')].map((icon) =>
      icon.querySelector('path')?.getAttribute('d'),
    );
    expect(new Set(outlines).size).toBe(severities.length);
    for (const severity of severities) expect(screen.getByText(severity)).toBeInTheDocument();
  });
});

describe('ScoreRing', () => {
  it('announces the score once', () => {
    render(<ScoreRing value={82} label="Skor 82" caption="/ 100" />);
    expect(screen.getByRole('img', { name: 'Skor 82' })).toBeInTheDocument();
  });
});

const Example = () => {
  const [value, setValue] = useState('a');
  return (
    <Tabs
      label="Bölümler"
      value={value}
      onValueChange={setValue}
      items={[
        { value: 'a', label: 'Bir', content: 'Birinci' },
        { value: 'b', label: 'İki', content: 'İkinci' },
      ]}
    />
  );
};

describe('Tabs', () => {
  it('switches panels with the keyboard', async () => {
    render(<Example />);
    screen.getByRole('tab', { name: 'Bir' }).focus();
    await userEvent.keyboard('{ArrowRight}{Enter}');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('İkinci');
  });
});

describe('CodeBlock', () => {
  it('copies code and confirms it', async () => {
    const user = userEvent.setup();
    render(
      <CodeBlock title="Kod" code="<a>" tone="good" copyLabel="Kopyala" copiedLabel="Tamam" />,
    );
    await user.click(screen.getByRole('button', { name: 'Kopyala' }));
    expect(await screen.findByText('Tamam')).toBeInTheDocument();
    expect(await navigator.clipboard.readText()).toBe('<a>');
  });

  it('keeps the label when the clipboard is unavailable', async () => {
    const user = userEvent.setup();
    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValueOnce(new Error('denied'));
    render(<CodeBlock title="Kod" code="<a>" copyLabel="Kopyala" copiedLabel="Tamam" />);
    await user.click(screen.getByRole('button', { name: 'Kopyala' }));
    expect(screen.getByText('Kopyala')).toBeInTheDocument();
  });

  it('can omit copying', () => {
    render(<CodeBlock title="Kod" code="<a>" />);
    expect(screen.queryByRole('button')).toBeNull();
  });
});

describe('TextField', () => {
  it('connects label, hint and error', () => {
    render(<TextField label="Adres" hint="İpucu" error="Hatalı" />);
    const input = screen.getByRole('textbox', { name: 'Adres' });
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription(/İpucu.*Hatalı/);
  });

  it('is valid without an error', () => {
    render(<TextField label="Adres" />);
    expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-invalid');
  });
});

describe('ProgressSteps', () => {
  it('marks the current step', () => {
    render(
      <ProgressSteps
        steps={[
          { id: 'a', label: 'Bir', state: 'done', stateLabel: 'Tamam' },
          { id: 'b', label: 'İki', state: 'active', stateLabel: 'Sürüyor' },
          { id: 'c', label: 'Üç', state: 'waiting', stateLabel: 'Bekliyor' },
        ]}
      />,
    );
    const items = screen.getAllByRole('listitem');
    expect(items[1]).toHaveAttribute('aria-current', 'step');
    expect(within(items[0] as HTMLElement).getByText('✓')).toBeInTheDocument();
  });
});

describe('small components', () => {
  it('render their content', async () => {
    const onPressedChange = vi.fn();
    render(
      <>
        <SkipLink targetId="icerik">Atla</SkipLink>
        <VisuallyHidden>Gizli</VisuallyHidden>
        <Tag>WCAG</Tag>
        <ColorSwatch color="#1f4fd8" />
        <Notice title="Hata" tone="error">
          Ayrıntı
        </Notice>
        <ToggleChip pressed={false} onPressedChange={onPressedChange}>
          Kritik
        </ToggleChip>
      </>,
    );
    expect(screen.getByRole('link')).toHaveAttribute('href', '#icerik');
    expect(screen.getByText('#1f4fd8')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Kritik' }));
    expect(onPressedChange).toHaveBeenCalledWith(true);
  });
});
