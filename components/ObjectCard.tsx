'use client';

import { ObjectData } from '@/lib/api';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trash2, Eye } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

interface ObjectCardProps {
  object: ObjectData;
  onDelete: (id: string) => void;
}

export default function ObjectCard({ object, onDelete }: ObjectCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative w-full h-48 bg-gray-100">
        <Image
          src={object.imageUrl}
          alt={object.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          unoptimized
        />
      </div>
      <CardHeader>
        <CardTitle className="line-clamp-1">{object.title}</CardTitle>
        <CardDescription className="line-clamp-2">{object.description}</CardDescription>
      </CardHeader>
      <CardFooter className="flex gap-2">
        <Link href={`/objects/${object.id}`} className="flex-1">
          <Button variant="outline" className="w-full">
            <Eye className="mr-2 h-4 w-4" />
            View
          </Button>
        </Link>
        <Button
          variant="destructive"
          size="icon"
          onClick={() => onDelete(object.id)}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
