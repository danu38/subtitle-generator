// Utility functions for exporting subtitles to different formats

const formatTime = (seconds) => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  const ms = Math.floor((seconds % 1) * 1000);
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')},${String(ms).padStart(3, '0')}`;
};

const formatTimeVTT = (seconds) => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  const ms = Math.floor((seconds % 1) * 1000);
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${String(ms).padStart(3, '0')}`;
};

export const exportToSRT = (subtitles) => {
  let srtContent = '';

  subtitles.forEach((subtitle, index) => {
    srtContent += `${index + 1}\n`;
    srtContent += `${formatTime(subtitle.startTime)} --> ${formatTime(subtitle.endTime)}\n`;
    srtContent += `${subtitle.text}\n\n`;
  });

  downloadFile(srtContent, 'subtitles.srt', 'text/plain');
};

export const exportToVTT = (subtitles) => {
  let vttContent = 'WEBVTT\n\n';

  subtitles.forEach((subtitle, index) => {
    vttContent += `${index + 1}\n`;
    vttContent += `${formatTimeVTT(subtitle.startTime)} --> ${formatTimeVTT(subtitle.endTime)}\n`;
    vttContent += `${subtitle.text}\n\n`;
  });

  downloadFile(vttContent, 'subtitles.vtt', 'text/vtt');
};

const downloadFile = (content, filename, mimeType) => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
