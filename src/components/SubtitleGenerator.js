import React, { useState, useRef } from 'react';
import './SubtitleGenerator.css';
import VideoPlayer from './VideoPlayer';
import SubtitleEditor from './SubtitleEditor';
import { exportToSRT, exportToVTT } from '../utils/exportUtils';

const SubtitleGenerator = () => {
  const [videoFile, setVideoFile] = useState(null);
  const [videoUrl, setVideoUrl] = useState(null);
  const [subtitles, setSubtitles] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const recognitionRef = useRef(null);

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setVideoFile(file);
      const url = URL.createObjectURL(file);
      setVideoUrl(url);
      setSubtitles([]);
    }
  };

  const generateSubtitles = async () => {
    if (!videoFile) {
      alert('Please upload a video file first!');
      return;
    }

    // Check if browser supports Web Speech API
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Speech recognition is not supported in your browser. Please use Google Chrome.');
      return;
    }

    setIsGenerating(true);
    setSubtitles([]);

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;

    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const videoElement = document.createElement('video');
    videoElement.src = videoUrl;

    let startTime = 0;
    const tempSubtitles = [];

    recognition.onstart = () => {
      startTime = performance.now();
    };

    recognition.onresult = (event) => {
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        const isFinal = event.results[i].isFinal;

        if (isFinal) {
          const endTime = (performance.now() - startTime) / 1000;
          const subtitle = {
            id: Date.now() + i,
            startTime: tempSubtitles.length > 0
              ? tempSubtitles[tempSubtitles.length - 1].endTime
              : 0,
            endTime: endTime,
            text: transcript.trim()
          };
          tempSubtitles.push(subtitle);
          setSubtitles([...tempSubtitles]);
        }
      }
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      setIsGenerating(false);
    };

    recognition.onend = () => {
      setIsGenerating(false);
    };

    // Play the video and start recognition
    try {
      await videoElement.play();
      recognition.start();

      // Stop recognition when video ends
      videoElement.onended = () => {
        recognition.stop();
      };
    } catch (error) {
      console.error('Error playing video:', error);
      setIsGenerating(false);
    }
  };

  const stopGenerating = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    setIsGenerating(false);
  };

  const handleExportSRT = () => {
    if (subtitles.length === 0) {
      alert('No subtitles to export!');
      return;
    }
    exportToSRT(subtitles);
  };

  const handleExportVTT = () => {
    if (subtitles.length === 0) {
      alert('No subtitles to export!');
      return;
    }
    exportToVTT(subtitles);
  };

  const updateSubtitle = (id, updatedSubtitle) => {
    setSubtitles(subtitles.map(sub =>
      sub.id === id ? { ...sub, ...updatedSubtitle } : sub
    ));
  };

  const deleteSubtitle = (id) => {
    setSubtitles(subtitles.filter(sub => sub.id !== id));
  };

  const addSubtitle = () => {
    const newSubtitle = {
      id: Date.now(),
      startTime: subtitles.length > 0 ? subtitles[subtitles.length - 1].endTime : 0,
      endTime: subtitles.length > 0 ? subtitles[subtitles.length - 1].endTime + 2 : 2,
      text: 'New subtitle'
    };
    setSubtitles([...subtitles, newSubtitle]);
  };

  return (
    <div className="subtitle-generator">
      <div className="upload-section">
        <div className="file-input-wrapper">
          <input
            type="file"
            id="video-upload"
            accept="video/*,audio/*"
            onChange={handleFileUpload}
            className="file-input"
          />
          <label htmlFor="video-upload" className="file-label">
            📁 Choose Video/Audio File
          </label>
          {videoFile && <span className="file-name">{videoFile.name}</span>}
        </div>

        <div className="action-buttons">
          {!isGenerating ? (
            <button onClick={generateSubtitles} className="btn btn-generate">
              🎤 Generate Subtitles
            </button>
          ) : (
            <button onClick={stopGenerating} className="btn btn-stop">
              ⏹️ Stop Generating
            </button>
          )}
        </div>

        {isGenerating && (
          <div className="generating-indicator">
            <div className="spinner"></div>
            <p>Listening and generating subtitles...</p>
          </div>
        )}
      </div>

      {videoUrl && (
        <VideoPlayer
          videoUrl={videoUrl}
          subtitles={subtitles}
          currentTime={currentTime}
          setCurrentTime={setCurrentTime}
        />
      )}

      {subtitles.length > 0 && (
        <>
          <div className="export-section">
            <button onClick={addSubtitle} className="btn btn-add">
              ➕ Add Subtitle
            </button>
            <button onClick={handleExportSRT} className="btn btn-export">
              💾 Export as SRT
            </button>
            <button onClick={handleExportVTT} className="btn btn-export">
              💾 Export as VTT
            </button>
          </div>

          <SubtitleEditor
            subtitles={subtitles}
            updateSubtitle={updateSubtitle}
            deleteSubtitle={deleteSubtitle}
            currentTime={currentTime}
          />
        </>
      )}
    </div>
  );
};

export default SubtitleGenerator;
