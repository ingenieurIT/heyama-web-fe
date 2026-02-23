import io, { Socket } from 'socket.io-client';
import { ObjectData } from './api';

const WS_BASE_URL = process.env.NEXT_PUBLIC_WS_URL || 'http://localhost:3001';

let socket: Socket | null = null;

export const initializeSocket = (): Socket => {
  if (!socket) {
    socket = io(WS_BASE_URL, {
      transports: ['websocket'],
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    socket.on('connect', () => {
      console.log('✅ Connected to WebSocket');
    });

    socket.on('disconnect', () => {
      console.log('❌ Disconnected from WebSocket');
    });

    socket.on('connect_error', (error) => {
      console.error('Connection error:', error);
    });
  }
  return socket;
};

export const getSocket = (): Socket | null => {
  return socket;
};

export const disconnectSocket = (): void => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

export const onObjectCreated = (callback: (object: ObjectData) => void): void => {
  const s = getSocket();
  if (s) {
    s.on('objectCreated', callback);
  }
};

export const onObjectDeleted = (callback: (data: { id: string }) => void): void => {
  const s = getSocket();
  if (s) {
    s.on('objectDeleted', callback);
  }
};

export const offObjectCreated = (callback: (object: ObjectData) => void): void => {
  const s = getSocket();
  if (s) {
    s.off('objectCreated', callback);
  }
};

export const offObjectDeleted = (callback: (data: { id: string }) => void): void => {
  const s = getSocket();
  if (s) {
    s.off('objectDeleted', callback);
  }
};
