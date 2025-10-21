# AI Subtitle Generator

![React](https://img.shields.io/badge/React-18.2.0-blue?logo=react)
![License](https://img.shields.io/badge/License-MIT-green)
![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)
![Maintained](https://img.shields.io/badge/Maintained-Yes-brightgreen)

An intelligent React-based application that automatically generates subtitles from video and audio files using speech recognition technology.

## Live Demo

  [Click here to view live demo](https://subtitle-generator-443e.onrender.com/)

## Table of Contents

- [Features](#features)
- [Screenshots](#screenshots)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Usage](#usage)
- [Browser Compatibility](#browser-compatibility)
- [File Formats](#file-formats)
- [Project Structure](#project-structure)
- [Technologies Used](#technologies-used)
- [Limitations](#limitations)
- [Future Enhancements](#future-enhancements)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

## Features

- **Automatic Speech-to-Text**: Generate subtitles automatically using browser's Web Speech API
- **Video Player**: Built-in video player with real-time subtitle overlay
- **Subtitle Editor**: Edit, add, and delete subtitles with precise timestamp control
- **Multiple Export Formats**: Export subtitles in SRT and VTT formats
- **Real-time Preview**: See subtitles displayed on video as you play
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Screenshots

### Main Interface
Upload your video and generate subtitles with one click.

### Video Player
Watch your video with live subtitle overlay.

### Subtitle Editor
Edit timestamps and text with an intuitive interface.

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Modern web browser (Google Chrome recommended for best speech recognition support)

## Installation

1. Clone this repository:
```bash
git clone https://github.com/danu38/subtitle-generator.git
```

2. Navigate to the project directory:
```bash
cd subtitle-generator
```

3. Install dependencies:
```bash
npm install
```

4. Start the development server:
```bash
npm start
```

5. Open your browser and navigate to:
```
http://localhost:3000
```

## Usage

### Step 1: Upload Media File
- Click the "Choose Video/Audio File" button
- Select a video or audio file from your computer
- Supported formats: MP4, WebM, Ogg, MP3, WAV, etc.

### Step 2: Generate Subtitles
- Click the "Generate Subtitles" button
- The app will start listening and transcribing the audio
- Subtitles will appear in real-time as speech is detected
- Click "Stop Generating" to end the transcription

### Step 3: Edit Subtitles
- Click the "Edit" button on any subtitle to modify it
- Adjust the start and end times (format: HH:MM:SS.MMM)
- Edit the subtitle text
- Click "Save" to confirm changes
- Use "Delete" to remove unwanted subtitles
- Click "Add Subtitle" to create new subtitle entries

### Step 4: Export Subtitles
- Click "Export as SRT" to download subtitles in SRT format
- Click "Export as VTT" to download subtitles in WebVTT format
- Both formats are compatible with most video players and platforms

## Browser Compatibility

The Web Speech API is used for speech recognition and has the following browser support:

- **Google Chrome**: Full support (Recommended)
- **Microsoft Edge**: Full support
- **Safari**: Partial support
- **Firefox**: Limited support

For best results, use Google Chrome.

## File Formats

### Supported Input Formats
- Video: MP4, WebM, Ogg
- Audio: MP3, WAV, Ogg

### Supported Output Formats
- **SRT (SubRip)**: Universal subtitle format supported by most video players
- **VTT (WebVTT)**: Web-based subtitle format, ideal for HTML5 video players

## Project Structure

```
subtitle-generator/
├── public/
│   └── index.html              # HTML template
├── src/
│   ├── components/
│   │   ├── SubtitleGenerator.js    # Main component
│   │   ├── SubtitleGenerator.css
│   │   ├── SubtitleEditor.js       # Subtitle editing component
│   │   ├── SubtitleEditor.css
│   │   ├── VideoPlayer.js          # Video player component
│   │   └── VideoPlayer.css
│   ├── utils/
│   │   └── exportUtils.js          # Export functionality
│   ├── App.js                      # Root component
│   ├── App.css
│   ├── index.js                    # Entry point
│   └── index.css
├── package.json
└── README.md
```

## Technologies Used

- **React**: Frontend framework
- **Web Speech API**: Speech recognition
- **HTML5 Video**: Video playback
- **CSS3**: Styling and animations

## Limitations

- **Speech Recognition Accuracy**: The Web Speech API's accuracy depends on audio quality, accents, and background noise
- **Browser Support**: Limited to browsers that support the Web Speech API
- **Real-time Processing**: Transcription happens in real-time, which may not be suitable for very long videos
- **Language Support**: Currently configured for English (en-US), but can be modified for other languages

## Future Enhancements

- Integration with external APIs (OpenAI Whisper, Google Cloud Speech-to-Text)
- Multi-language support
- Batch processing for multiple files
- Subtitle styling options
- Import existing subtitle files
- Auto-sync subtitle timing
- Cloud storage integration

## Troubleshooting

### Subtitles not generating
- Ensure you're using Google Chrome
- Check that your browser has microphone permissions
- Verify the audio in your video file is clear

### Video not playing
- Check that your browser supports the video format
- Try converting the video to MP4 format

### Export not working
- Check your browser's download settings
- Ensure pop-ups are not blocked

## Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add some amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

Please make sure to update tests as appropriate and adhere to the existing coding style.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Author

**danu38**
- GitHub: [@danu38](https://github.com/danu38)

## Acknowledgments

- Built with React and the Web Speech API
- Inspired by the need for accessible subtitle creation tools
- Thanks to all contributors who help improve this project

## Support

If you find this project helpful, please give it a star on GitHub!

For issues and questions, please open an issue in the repository.

---

Made with ❤️ using React and Web Speech API
