export function validResume(uri: string): boolean {
  const comma = uri.indexOf(',');
  if (comma < 0 || comma > 50) return false;
  const header = uri.slice(0, comma);
  if (!/^data:(application\/pdf|text\/plain|image\/(jpeg|png|webp));base64$/.test(header)) return false;
  const data = uri.slice(comma + 1);
  if (!data.length || data.length > 6990508 || data.length % 4) return false;
  const bytes = Buffer.from(data, 'base64');
  return bytes.length <= 5 * 1024 * 1024 && bytes.toString('base64') === data;
}
