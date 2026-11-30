export const ColorSwatch = ({ color }: { color: string }) => (
  <span className="al-swatch">
    <span className="al-swatch__chip" style={{ backgroundColor: color }} aria-hidden="true" />
    {color}
  </span>
);
