export const downloadText = (filename: string, contentType: string, text: string): void => {
  const address = URL.createObjectURL(new Blob([text], { type: contentType }));
  const link = document.createElement('a');
  link.href = address;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(address);
};

export const reportFilename = (url: string, extension: string): string => {
  const host = URL.canParse(url) ? new URL(url).hostname : 'report';
  return `a11y-lens-${host.replace(/[^\w.-]/g, '-')}.${extension}`;
};
