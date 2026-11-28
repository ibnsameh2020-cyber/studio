'use client';

import { useEffect } from 'react';
import { errorEmitter } from '@/firebase/error-emitter';

/**
 * A silent listener component that captures FirestorePermissionErrors
 * and throws them so they surface in the Next.js development overlay.
 */
export default function FirebaseErrorListener() {
  useEffect(() => {
    const unsubscribe = errorEmitter.on('permission-error', (error) => {
      // In development, we want to see this error clearly.
      // We throw it so the Next.js Error Overlay catches it.
      if (process.env.NODE_ENV === 'development') {
          console.error("The following request was denied by Firestore Security Rules:", error.context);
          // Re-throwing allows the error boundary or overlay to handle it
          throw error;
      } else {
          // In production, we just log it to our monitoring service (optional)
          console.error("Firestore Permission Denied", error.path);
      }
    });

    return () => unsubscribe();
  }, []);

  return null;
}
