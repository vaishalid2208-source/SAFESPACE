import React, { useEffect, useRef } from 'react';

const LIGHT_COUNT = 26;

function createMote(width, height, initialScatter = false) {
  const startY = initialScatter
    ? Math.random() * height * 0.85
    : height * (0.08 + Math.random() * 0.24);

  return {
    x: width * (0.1 + Math.random() * 0.8),
    y: startY,
    baseRadius: 1.8 + Math.random() * 2.4,
    speedY: 0.22 + Math.random() * 0.34,
    swayAmp: 0.25 + Math.random() * 0.45,
    swayFreq: 0.008 + Math.random() * 0.012,
    pulseSpeed: 0.025 + Math.random() * 0.03,
    phase: Math.random() * Math.PI * 2,
    maxLife: height * (0.62 + Math.random() * 0.34),
    traveled: initialScatter ? Math.random() * height * 0.45 : 0,
  };
}

/**
 * Hub-only Enchanted Willow Backdrop & Falling Glowing Golden Lights
 *
 * - Background image receives partial blur only; foreground circles remain completely sharp.
 * - Canvas renders continuous falling golden lights from the willow canopy with gentle sway,
 *   pulsing glow, smooth fade-out, pointer-events: none, and reduced-motion support.
 */
export const EnchantedWillowBackdrop = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const motionQuery =
      typeof window !== 'undefined' && window.matchMedia
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;

    let width = 0;
    let height = 0;
    let animationFrameId = null;
    let tick = 0;
    let motes = [];

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      motes = Array.from({ length: LIGHT_COUNT }, () =>
        createMote(width, height, true)
      );
    };

    const drawMote = (mote, timeTick) => {
      const lifeRatio = Math.min(mote.traveled / mote.maxLife, 1);
      // Smooth fade-in after detaching from branches, gentle fade-out as it descends
      const fadeIn = Math.min(lifeRatio / 0.14, 1);
      const fadeOut = lifeRatio > 0.65 ? Math.max(0, 1 - (lifeRatio - 0.65) / 0.35) : 1;
      const pulse = 0.68 + 0.32 * Math.sin(timeTick * mote.pulseSpeed + mote.phase);
      const alpha = fadeIn * fadeOut * pulse * 0.85;

      if (alpha <= 0.01) return;

      const glowRadius = mote.baseRadius * 6.5;
      const gradient = ctx.createRadialGradient(
        mote.x,
        mote.y,
        0,
        mote.x,
        mote.y,
        glowRadius
      );
      gradient.addColorStop(0, `rgba(254, 249, 195, ${alpha})`);
      gradient.addColorStop(0.28, `rgba(253, 230, 138, ${alpha * 0.65})`);
      gradient.addColorStop(0.65, `rgba(245, 158, 11, ${alpha * 0.2})`);
      gradient.addColorStop(1, 'rgba(245, 158, 11, 0)');

      ctx.beginPath();
      ctx.fillStyle = gradient;
      ctx.arc(mote.x, mote.y, glowRadius, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.fillStyle = `rgba(255, 251, 235, ${Math.min(1, alpha * 1.1)})`;
      ctx.arc(mote.x, mote.y, mote.baseRadius * 0.85, 0, Math.PI * 2);
      ctx.fill();
    };

    const renderStaticFrame = () => {
      ctx.clearRect(0, 0, width, height);
      for (const mote of motes) {
        drawMote(mote, 0);
      }
    };

    const animate = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < motes.length; i += 1) {
        const m = motes[i];
        m.y += m.speedY;
        m.traveled += m.speedY;
        m.x += Math.sin(tick * m.swayFreq + m.phase) * m.swayAmp;

        if (m.traveled >= m.maxLife || m.y > height + 20) {
          motes[i] = createMote(width, height, false);
        }

        drawMote(motes[i], tick);
      }

      animationFrameId = window.requestAnimationFrame(animate);
    };

    resizeCanvas();

    const startOrPause = () => {
      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
      if (motionQuery?.matches) {
        renderStaticFrame();
      } else {
        animationFrameId = window.requestAnimationFrame(animate);
      }
    };

    startOrPause();
    window.addEventListener('resize', resizeCanvas);
    motionQuery?.addEventListener?.('change', startOrPause);

    return () => {
      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
      }
      window.removeEventListener('resize', resizeCanvas);
      motionQuery?.removeEventListener?.('change', startOrPause);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-0 overflow-hidden pointer-events-none"
    >
      {/* Partially blurred Enchanted Willow scenic layer */}
      <div
        className="absolute -inset-6 bg-cover bg-center animate-calm-bg blur-[3.5px]"
        style={{
          backgroundImage: `url('/images/willow-sanctuary-bg.svg'), linear-gradient(180deg, #0B1F26 0%, #153D40 55%, #11302E 100%)`,
        }}
      />

      {/* Subtle twilight botanical overlay preserving depth and foreground readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A1F24]/35 via-[#12383A]/25 to-[#0D2827]/45" />

      {/* Continuous falling golden lights drifting from the willow branches */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />
    </div>
  );
};
