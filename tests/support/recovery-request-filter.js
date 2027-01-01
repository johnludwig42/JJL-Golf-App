export function isNonNetworkRequestUrl(url) {
  return url.startsWith('data:') || url.startsWith('blob:');
}
