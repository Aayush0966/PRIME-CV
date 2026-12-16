import { Suspense } from 'react';
import Editor from '@/components/editor/Editor';

export default function Page() {
  return (
    <Suspense fallback={null}>
      <Editor />
    </Suspense>
  );
}
