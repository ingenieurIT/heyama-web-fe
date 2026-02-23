'use client';

import { useState, useEffect } from 'react';
import { objectsAPI, ObjectData } from '@/lib/api';
import { initializeSocket, disconnectSocket, onObjectCreated, onObjectDeleted, offObjectCreated, offObjectDeleted } from '@/lib/socket';
import CreateObjectForm from '@/components/CreateObjectForm';
import ObjectCard from '@/components/ObjectCard';
import { Loader2 } from 'lucide-react';

export default function Home() {
  const [objects, setObjects] = useState<ObjectData[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    loadObjects();
    const socket = initializeSocket();

    const handleObjectCreated = (newObject: ObjectData) => {
      console.log('New object created:', newObject);
      setObjects((prev) => [newObject, ...prev]);
    };

    const handleObjectDeleted = ({ id }: { id: string }) => {
      console.log('Object deleted:', id);
      setObjects((prev) => prev.filter((obj) => obj.id !== id));
    };

    onObjectCreated(handleObjectCreated);
    onObjectDeleted(handleObjectDeleted);

    return () => {
      offObjectCreated(handleObjectCreated);
      offObjectDeleted(handleObjectDeleted);
      disconnectSocket();
    };
  }, []);

  const loadObjects = async () => {
    try {
      setLoading(true);
      const data = await objectsAPI.getAllObjects();
      setObjects(data);
    } catch (error) {
      console.error('Error loading objects:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this object?')) return;

    try {
      await objectsAPI.deleteObject(id);
      // Object will be removed via WebSocket event
    } catch (error) {
      console.error('Error deleting object:', error);
      alert('Failed to delete object');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">Objects Collection</h2>
          <p className="text-muted-foreground mt-1">
            {objects.length} {objects.length === 1 ? 'object' : 'objects'} • Real-time updates enabled
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
        >
          {showForm ? 'Hide Form' : 'Add New Object'}
        </button>
      </div>

      {showForm && (
        <CreateObjectForm onSuccess={() => setShowForm(false)} />
      )}

      {objects.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg">No objects yet</p>
          <p className="text-sm text-muted-foreground mt-2">
            Create your first object to get started
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {objects.map((object) => (
            <ObjectCard
              key={object.id}
              object={object}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
