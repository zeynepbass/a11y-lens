import { contrastRatio, parseColor, roundRatio } from '@a11y-lens/core';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ColorSwatch } from '../components/ColorSwatch';

const colorTokens = [
  'paper',
  'surface',
  'sunken',
  'ink',
  'ink-muted',
  'line',
  'line-strong',
  'accent',
  'accent-text',
  'critical',
  'serious',
  'moderate',
  'minor',
  'success',
] as const;

const spaceTokens = ['1', '2', '3', '4', '5', '6', '7', '8'] as const;
const textTokens = ['sm', 'base', 'lg', 'xl', '2xl', 'display'] as const;

const readToken = (name: string): string =>
  getComputedStyle(document.documentElement).getPropertyValue(`--${name}`).trim();

const ratioOnPaper = (value: string): string => {
  const color = parseColor(value);
  const paper = parseColor(readToken('paper'));
  return color && paper ? `${roundRatio(contrastRatio(color, paper))}:1` : '';
};

const ColorTable = () => (
  <table>
    <caption>Renk token’ları</caption>
    <thead>
      <tr>
        <th scope="col">Token</th>
        <th scope="col">Değer</th>
        <th scope="col">Zemindeki kontrast</th>
      </tr>
    </thead>
    <tbody>
      {colorTokens.map((name) => {
        const value = readToken(name);
        return (
          <tr key={name}>
            <th scope="row">--{name}</th>
            <td>
              <ColorSwatch color={value} />
            </td>
            <td>{ratioOnPaper(value)}</td>
          </tr>
        );
      })}
    </tbody>
  </table>
);

const SpaceScale = () => (
  <ul>
    {spaceTokens.map((name) => (
      <li key={name}>
        <code>--space-{name}</code>
        <div
          style={{ width: `var(--space-${name})`, height: '1rem', background: 'var(--accent)' }}
        />
      </li>
    ))}
  </ul>
);

const TypeScale = () => (
  <div>
    {textTokens.map((name) => (
      <p key={name} style={{ fontSize: `var(--text-${name})`, margin: 0 }}>
        --text-{name} Erişilebilirlik ölçüsü
      </p>
    ))}
    <p style={{ fontFamily: 'var(--font-mono)' }}>JetBrains Mono 0123456789</p>
  </div>
);

const meta: Meta = { title: 'Temeller/Token’lar' };

export default meta;

export const Colors: StoryObj = { name: 'Renkler', render: () => <ColorTable /> };
export const Spacing: StoryObj = { name: 'Boşluklar', render: () => <SpaceScale /> };
export const Typography: StoryObj = { name: 'Tipografi', render: () => <TypeScale /> };
