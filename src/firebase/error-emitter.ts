/**
 * @fileOverview A simple event emitter for global Firebase errors.
 */

type ErrorListener = (error: any) => void;

class FirebaseErrorEmitter {
  private listeners: Record<string, ErrorListener[]> = {};

  on(event: string, listener: ErrorListener) {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event].push(listener);
    return () => this.off(event, listener);
  }

  off(event: string, listener: ErrorListener) {
    if (!this.listeners[event]) return;
    this.listeners[event] = this.listeners[event].filter(l => l !== listener);
  }

  emit(event: string, error: any) {
    if (!this.listeners[event]) return;
    this.listeners[event].forEach(listener => listener(error));
  }
}

export const errorEmitter = new FirebaseErrorEmitter();
