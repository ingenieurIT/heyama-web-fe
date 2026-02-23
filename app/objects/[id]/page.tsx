'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { objectsAPI, ObjectData } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Trash2, Loader2, Calendar } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function ObjectDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [object, setObject] = useState<ObjectData | null>(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadObject();
  }, [params.id]);

  const loadObject = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await objectsAPI.getObject(params.id);
      setObject(data);
    } catch (err: any) {
      console.error('Error loading object:', err);
      setError(err.response?.data?.message || 'Failed to load object');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this object?')) return;

    try {
      setDeleting(true);
      await objectsAPI.deleteObject(params.id);
      router.push('/');
    } catch (err: any) {
      console.error('Error deleting object:', err);
      alert('Failed to delete object');
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (error || !object) {
    return (
      <div className="space-y-4">
        <Link href="/">
          <Button variant="ghost">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Objects
          </Button>
        </Link>
        <Card>
          <CardContent className="pt-6">
            <p className="text-center text-destructive">{error || 'Object not found'}</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <Link href="/">
          <Button variant="ghost">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Objects
          </Button>
        </Link>
        <Button
          variant="destructive"
          onClick={handleDelete}
          disabled={deleting}
        >
          {deleting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Deleting...
            </>
          ) : (
            <>
              <Trash2 className="mr-2 h-4 w-4" />
              Delete Object
            </>
          )}
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">{object.title}</CardTitle>
          <CardDescription className="flex items-center gap-2 text-base">
            <Calendar className="h-4 w-4" />
            Created on {new Date(object.createdAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="relative w-full h-96 bg-gray-100 rounded-lg overflow-hidden">
            <Image
              src={object.imageUrl}
              alt={object.title}
              fill
              className="object-contain"
              priority
              unoptimized
            />
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-lg">Description</h3>
            <p className="text-muted-foreground whitespace-pre-wrap">{object.description}</p>
          </div>

          <div className="pt-4 border-t">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Object ID</p>
                <p className="font-mono text-xs mt-1">{object.id}</p>
              </div>
              <div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
