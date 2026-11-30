import { severities, severityNames } from '@a11y-lens/core';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import {
  Button,
  CodeBlock,
  ColorSwatch,
  Notice,
  ProgressSteps,
  ScoreRing,
  SeverityBadge,
  Tabs,
  Tag,
  TextField,
  ToggleChip,
} from '..';

const meta: Meta = { title: 'Bileşenler' };

export default meta;

export const Buttons: StoryObj = {
  name: 'Düğmeler',
  render: () => (
    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
      <Button variant="primary">Tara</Button>
      <Button>Örnek sayfayı tara</Button>
      <Button variant="quiet">Kopyala</Button>
      <Button unavailable>Kullanılamaz</Button>
    </div>
  ),
};

export const Severities: StoryObj = {
  name: 'Ciddiyet',
  render: () => (
    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
      {severities.map((severity) => (
        <SeverityBadge key={severity} severity={severity} label={severityNames[severity].tr} />
      ))}
    </div>
  ),
};

export const Score: StoryObj = {
  name: 'Skor',
  render: () => <ScoreRing value={82} label="Skor 82 / 100" caption="/ 100" />,
};

const TabsExample = () => {
  const [value, setValue] = useState('issues');
  return (
    <Tabs
      label="Rapor bölümleri"
      value={value}
      onValueChange={setValue}
      items={[
        { value: 'issues', label: 'Sorunlar', content: <p>Sorun listesi</p> },
        { value: 'keyboard', label: 'Klavye haritası', content: <p>Odak sırası</p> },
      ]}
    />
  );
};

export const TabSet: StoryObj = { name: 'Sekmeler', render: () => <TabsExample /> };

export const Code: StoryObj = {
  name: 'Kod',
  render: () => (
    <div style={{ display: 'grid', gap: '1rem' }}>
      <CodeBlock title="Hatalı kod" tone="bad" code={'<img src="kahve.jpg">'} />
      <CodeBlock
        title="Önerilen düzeltme"
        tone="good"
        code={'<img src="kahve.jpg" alt="Filtre kahve">'}
        copyLabel="Kopyala"
        copiedLabel="Kopyalandı"
      />
    </div>
  ),
};

export const Field: StoryObj = {
  name: 'Alan',
  render: () => (
    <div style={{ display: 'grid', gap: '2rem' }}>
      <TextField label="Sayfa adresi" hint="https ile başlayan bir adres" />
      <TextField label="Sayfa adresi (hatalı)" error="Geçerli bir adres girin" />
    </div>
  ),
};

export const Progress: StoryObj = {
  name: 'İlerleme',
  render: () => (
    <ProgressSteps
      steps={[
        { id: 'opening', label: 'Sayfa açılıyor', state: 'done', stateLabel: 'Tamam' },
        { id: 'rules', label: 'Kurallar çalışıyor', state: 'active', stateLabel: 'Sürüyor' },
        { id: 'keyboard', label: 'Klavye haritası', state: 'waiting', stateLabel: 'Bekliyor' },
      ]}
    />
  ),
};

export const Notices: StoryObj = {
  name: 'Bildirimler',
  render: () => (
    <div style={{ display: 'grid', gap: '1rem' }}>
      <Notice title="Bilgi">Bu rapor bir özet bağlantısından açıldı.</Notice>
      <Notice tone="error" title="Siteye ulaşılamadı" />
      <Notice tone="success" title="Sorun bulunmadı" />
    </div>
  ),
};

const ToggleExample = () => {
  const [pressed, setPressed] = useState(true);
  return (
    <ToggleChip pressed={pressed} onPressedChange={setPressed}>
      Kritik
    </ToggleChip>
  );
};

export const Toggles: StoryObj = { name: 'Filtreler', render: () => <ToggleExample /> };

export const Small: StoryObj = {
  name: 'Etiket ve renk',
  render: () => (
    <div style={{ display: 'flex', gap: '1rem' }}>
      <Tag>WCAG 1.4.3</Tag>
      <ColorSwatch color="#1f4fd8" />
    </div>
  ),
};
