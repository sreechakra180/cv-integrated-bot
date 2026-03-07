# 🎯 Real-Time Object Recognition Web Application

A cutting-edge web application that uses your camera to capture images and identify objects in real-time using Groq's powerful AI vision models.

## ✨ Features

### 🎥 Advanced Camera Integration
- **Live Video Feed**: Real-time camera access with professional controls
- **High-Quality Capture**: Optimized image capture from video stream
- **Mobile Support**: Works seamlessly on desktop and mobile devices
- **Error Handling**: Graceful fallbacks for camera access issues

### 🧠 AI-Powered Object Detection
- **Groq Vision API**: Lightning-fast object recognition using Groq's vision models
- **Real-Time Analysis**: Instant object detection and classification
- **Confidence Scoring**: Each detection includes accuracy confidence levels
- **Detailed Descriptions**: AI provides context and descriptions for detected objects

### 🎨 Beautiful Modern Interface
- **Responsive Design**: Optimized for all screen sizes
- **Gradient Aesthetics**: Premium visual design with smooth animations
- **Real-Time Status**: Live indicators and processing feedback
- **Interactive Results**: Expandable results panel with detailed information

### ⚡ Technical Excellence
- **TypeScript**: Full type safety throughout the application
- **React Hooks**: Modern React patterns with custom hooks
- **Supabase Edge Functions**: Serverless backend for AI processing
- **Tailwind CSS**: Utility-first styling for rapid development

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- A Supabase account
- A Groq API key

### 1. Get Your API Keys

#### Groq API Key
1. Visit [Groq Console](https://console.groq.com/)
2. Sign up or log in to your account
3. Navigate to API Keys section
4. Create a new API key
5. Copy your API key

#### Supabase Setup
1. Go to [Supabase](https://supabase.com/)
2. Create a new project
3. Get your project URL and anon key from Settings > API

### 2. Configure Environment Variables

Update the `.env` file with your credentials:

```env
# Supabase Configuration
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# Groq API Configuration  
GROQ_API_KEY=your_groq_api_key_here
```

### 3. Deploy the Edge Function

The backend function needs to be deployed to Supabase:

1. Install Supabase CLI: `npm install -g supabase`
2. Login: `supabase login`
3. Link your project: `supabase link --project-ref your-project-ref`
4. Deploy the function: `supabase functions deploy analyze-image`
5. Set the environment variable: `supabase secrets set GROQ_API_KEY=your_groq_api_key`

### 4. Start the Application

```bash
npm install
npm run dev
```

## 🎮 How to Use

1. **Start Camera**: Click "Start Camera" to access your webcam
2. **Position Objects**: Point your camera at objects you want to identify
3. **Capture & Analyze**: Click the capture button to take a photo and analyze it
4. **View Results**: See detected objects with confidence scores and descriptions
5. **Explore Details**: Expand the results panel for detailed information

## 🏗️ Architecture

### Frontend Components
- **CameraView**: Handles camera access, video display, and image capture
- **ResultsPanel**: Displays AI analysis results with rich formatting
- **Header**: Application branding and status information
- **StatusBar**: Real-time connection and processing status

### Backend Services
- **Supabase Edge Function**: Serverless function that processes images
- **Groq Vision API**: AI model for object detection and scene analysis
- **Vision Service**: Frontend service for API communication

### Custom Hooks
- **useCamera**: Manages camera state, permissions, and capture functionality

## 🔧 Technical Details

### Camera Integration
- Uses `getUserMedia` API for camera access
- Supports both front and back cameras on mobile
- Implements proper error handling and permissions
- Optimized for various screen sizes and orientations

### AI Processing
- Leverages Groq's `llama-3.2-11b-vision-preview` model
- Processes images in base64 format
- Returns structured JSON with objects and confidence scores
- Includes fallback handling for API errors

### Performance Optimizations
- Efficient image capture using HTML5 Canvas
- Optimized API calls with proper error handling
- Responsive design with minimal re-renders
- Smart caching and state management

## 🛠️ Development

### Project Structure
```
src/
├── components/          # React components
├── hooks/              # Custom React hooks  
├── services/           # API and external services
├── types/              # TypeScript type definitions
└── App.tsx            # Main application component

supabase/
└── functions/
    └── analyze-image/  # Edge function for AI processing
```

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🌟 Features in Detail

### Real-Time Camera Feed
- Mirror effect for better user experience
- Live recording indicator
- Smooth video playback with optimized settings
- Automatic camera initialization

### AI Object Detection
- Multi-object recognition in single images
- Confidence scoring for each detection
- Contextual descriptions and scene analysis
- Fast processing with Groq's optimized models

### Results Visualization
- Color-coded confidence levels
- Progress bars for visual confidence representation
- Expandable details with rich formatting
- Processing time and statistics display

## 🔒 Privacy & Security

- **Local Processing**: Images are processed securely through encrypted API calls
- **No Storage**: Images are not stored permanently on servers
- **Secure Transmission**: All data transmitted over HTTPS
- **Privacy First**: Camera access requires explicit user permission

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Groq** for providing fast and accurate vision AI models
- **Supabase** for serverless backend infrastructure
- **React** and **TypeScript** for the robust frontend framework
- **Tailwind CSS** for beautiful, responsive styling

---

**Ready to see what your camera can detect? Start the application and point it at the world around you!** 🎯📸