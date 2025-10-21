import React, { useState } from 'react';
import './SubtitleEditor.css';

const SubtitleEditor = ({ subtitles, updateSubtitle, deleteSubtitle, currentTime }) => {
  const [editingId, setEditingId] = useState(null);

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    const ms = Math.floor((seconds % 1) * 1000);
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${String(ms).padStart(3, '0')}`;
  };

  const parseTime = (timeString) => {
    const parts = timeString.split(':');
    const hours = parseInt(parts[0]) || 0;
    const minutes = parseInt(parts[1]) || 0;
    const secParts = parts[2].split('.');
    const seconds = parseInt(secParts[0]) || 0;
    const ms = parseInt(secParts[1]) || 0;
    return hours * 3600 + minutes * 60 + seconds + ms / 1000;
  };

  const handleEdit = (id) => {
    setEditingId(id);
  };

  const handleSave = () => {
    setEditingId(null);
  };

  const handleTextChange = (id, text) => {
    updateSubtitle(id, { text });
  };

  const handleStartTimeChange = (id, timeString) => {
    const startTime = parseTime(timeString);
    updateSubtitle(id, { startTime });
  };

  const handleEndTimeChange = (id, timeString) => {
    const endTime = parseTime(timeString);
    updateSubtitle(id, { endTime });
  };

  const isActive = (subtitle) => {
    return currentTime >= subtitle.startTime && currentTime <= subtitle.endTime;
  };

  return (
    <div className="subtitle-editor">
      <h2>Subtitles ({subtitles.length})</h2>
      <div className="subtitle-list">
        {subtitles.map((subtitle, index) => (
          <div
            key={subtitle.id}
            className={`subtitle-item ${isActive(subtitle) ? 'active' : ''} ${editingId === subtitle.id ? 'editing' : ''}`}
          >
            <div className="subtitle-header">
              <span className="subtitle-number">#{index + 1}</span>
              <div className="subtitle-actions">
                {editingId === subtitle.id ? (
                  <button onClick={handleSave} className="btn-save">
                    ✓ Save
                  </button>
                ) : (
                  <button onClick={() => handleEdit(subtitle.id)} className="btn-edit">
                    ✏️ Edit
                  </button>
                )}
                <button onClick={() => deleteSubtitle(subtitle.id)} className="btn-delete">
                  🗑️ Delete
                </button>
              </div>
            </div>

            <div className="subtitle-timing">
              {editingId === subtitle.id ? (
                <>
                  <input
                    type="text"
                    value={formatTime(subtitle.startTime)}
                    onChange={(e) => handleStartTimeChange(subtitle.id, e.target.value)}
                    className="time-input"
                    placeholder="00:00:00.000"
                  />
                  <span className="time-separator">→</span>
                  <input
                    type="text"
                    value={formatTime(subtitle.endTime)}
                    onChange={(e) => handleEndTimeChange(subtitle.id, e.target.value)}
                    className="time-input"
                    placeholder="00:00:00.000"
                  />
                </>
              ) : (
                <>
                  <span className="time-display">{formatTime(subtitle.startTime)}</span>
                  <span className="time-separator">→</span>
                  <span className="time-display">{formatTime(subtitle.endTime)}</span>
                </>
              )}
            </div>

            <div className="subtitle-text">
              {editingId === subtitle.id ? (
                <textarea
                  value={subtitle.text}
                  onChange={(e) => handleTextChange(subtitle.id, e.target.value)}
                  className="text-input"
                  rows="3"
                />
              ) : (
                <p>{subtitle.text}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SubtitleEditor;
