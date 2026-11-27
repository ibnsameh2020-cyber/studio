import { ImageResponse } from 'next/og';

/**
 * @fileOverview Dynamic Open Graph image generator.
 * This file replaces external image hosting (like ibb.co) with a locally-generated,
 * high-fidelity branding card.
 */

export const runtime = 'edge';

// Image metadata
export const alt = 'Sameh Insights | Strategic Digital PMO & Portfolio Governance';
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      // ImageResponse JSX (using Satori for rendering)
      <div
        style={{
          background: '#074f57', // Deep Teal / CV Pine
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'sans-serif',
          padding: '80px',
          textAlign: 'center',
          position: 'relative',
        }}
      >
        {/* Subtle decorative background elements */}
        <div 
          style={{
            position: 'absolute',
            top: '-100px',
            left: '-100px',
            width: '400px',
            height: '400px',
            background: 'rgba(251, 191, 36, 0.15)', // Primary color low opacity
            borderRadius: '50%',
            filter: 'blur(80px)',
          }} 
        />
        
        <div 
          style={{
            position: 'absolute',
            bottom: '-50px',
            right: '-50px',
            width: '300px',
            height: '300px',
            background: 'rgba(251, 191, 36, 0.1)',
            borderRadius: '50%',
            filter: 'blur(60px)',
          }} 
        />

        {/* Brand Header */}
        <div
          style={{
            fontSize: '28px',
            fontWeight: 'bold',
            color: '#fbbf24', // Primary / Amber
            marginBottom: '40px',
            textTransform: 'uppercase',
            letterSpacing: '0.3em',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          Sameh Insights
        </div>

        {/* Main Headline */}
        <div
          style={{
            fontSize: '72px',
            fontWeight: '900',
            color: 'white',
            lineHeight: 1.1,
            marginBottom: '24px',
            maxWidth: '900px',
          }}
        >
          Strategy is Vision. Execution is Reality.
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: '34px',
            color: 'rgba(255, 255, 255, 0.8)',
            fontWeight: '500',
            maxWidth: '800px',
          }}
        >
          Bridging the Gap with AI-Driven Insight
        </div>

        {/* Professional Footer */}
        <div
          style={{
            position: 'absolute',
            bottom: '60px',
            display: 'flex',
            alignItems: 'center',
            gap: '20px',
            color: 'rgba(255, 255, 255, 0.6)',
            fontSize: '20px',
          }}
        >
          <span>Eng. Sameh Moussa</span>
          <span style={{ width: '4px', height: '4px', background: '#fbbf24', borderRadius: '50%' }} />
          <span>Strategic Digital PMO Consultant</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
