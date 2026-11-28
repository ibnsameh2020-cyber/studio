
"use client";
import { useState, useEffect } from 'react';
import { onAuthStateChanged, User, signInAnonymously } from 'firebase/auth';
import { useAuth, useFirestore } from '../provider';
import { doc, getDoc } from 'firebase/firestore';

export function useUser() {
  const auth = useAuth();
  const firestore = useFirestore();
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setLoading(true);
      if (user) {
        setUser(user);
        setIsAnonymous(user.isAnonymous);
        
        // 1. Check Hardcoded Emails
        const ADMIN_EMAILS = ["ibn.sameh.2020@gmail.com", "same7moussa@gmail.com"];
        let adminStatus = !!(user.email && ADMIN_EMAILS.includes(user.email));
        
        // 2. Check Firestore roles_admin collection if not already confirmed
        if (!adminStatus && firestore && !user.isAnonymous) {
          try {
            const adminDocRef = doc(firestore, "roles_admin", user.uid);
            const adminDoc = await getDoc(adminDocRef);
            if (adminDoc.exists()) {
              adminStatus = true;
            }
          } catch (error) {
            console.error("Error checking admin role:", error);
          }
        }

        setIsAdmin(adminStatus);
        setLoading(false);
      } else {
        // Automatically sign in anonymously to allow public features
        signInAnonymously(auth).catch((error) => {
            console.error("Anonymous sign-in failed:", error);
            setUser(null);
            setIsAdmin(false);
            setIsAnonymous(false);
            setLoading(false);
        });
      }
    });

    return () => unsubscribe();
  }, [auth, firestore]);

  return { user, loading, isAdmin, isAnonymous };
}
