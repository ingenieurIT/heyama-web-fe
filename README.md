# Heyama Web Frontend

Frontend web application built with Next.js and shadcn/ui for managing objects collection with real-time updates.

## Features

- ✅ List all objects with real-time updates
- ✅ Create new objects with image upload
- ✅ View object details
- ✅ Delete objects
- ✅ Real-time synchronization via Socket.IO
- ✅ Responsive design with Tailwind CSS
- ✅ Modern UI with shadcn/ui components

## Prerequisites

- Node.js 18+
- Backend API running on http://localhost:3000

## Installation

```bash
cd heyama-web-fe
npm install
```

## Configuration

The `.env.local` file is already configured for local development:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
NEXT_PUBLIC_WS_URL=http://localhost:3000
```

For production, update these URLs to your deployed backend.

## Running the Application

```bash
# Development mode
npm run dev
```

The web app will be available at http://localhost:3000

## Project Structure

```
heyama-web-fe/
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Home page (objects list)
│   ├── objects/
│   │   └── [id]/
│   │       └── page.tsx        # Object detail page
│   └── globals.css             # Global styles
├── components/
│   ├── ui/                     # shadcn/ui components
│   ├── CreateObjectForm.tsx    # Create object form
│   └── ObjectCard.tsx          # Object card component
├── lib/
│   ├── api.ts                  # API service
│   ├── socket.ts               # Socket.IO service
│   └── utils.ts                # Utility functions
└── package.json
```

## Features Explained

### Real-time Updates

The app automatically receives updates when:
- A new object is created (from web or mobile)
- An object is deleted (from web or mobile)

No page refresh needed - changes appear instantly!

### Image Upload

Images are uploaded to S3-compatible storage via the backend API and displayed using the returned S3 URLs.

### Responsive Design

The UI adapts to different screen sizes:
- Mobile: Single column grid
- Tablet: Two column grid
- Desktop: Three column grid

## Build for Production

```bash
npm run build
npm run start
```

## Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **shadcn/ui** - High-quality React components
- **Socket.IO Client** - Real-time communication
- **Axios** - HTTP client
- **Lucide React** - Beautiful icons

## API Integration

The app connects to the backend API at `http://localhost:3000` and uses these endpoints:

- `GET /objects` - List all objects
- `POST /objects` - Create new object
- `GET /objects/:id` - Get object details
- `DELETE /objects/:id` - Delete object

WebSocket events:
- `objectCreated` - New object created
- `objectDeleted` - Object deleted

## License

MIT
