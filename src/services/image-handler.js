export class ImageHandlerService {
  static getImageFromUrl(url, params = null, fallback = "") {
    try {
      if (!url || url.length === 0) {
        return fallback;
      }
    } catch (err) {}

    return url;
  }
}
