/**
 * Utility function to detect if a string contains a YouTube URL
 * Used for routing logic: YouTube Extractor mode (3 credits) vs Standard Chat mode (1 credit)
 */
export function isYouTubeUrl(text) {
  if (!text || typeof text !== 'string') return false;
  const ytRegex = /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
  return ytRegex.test(text);
}
