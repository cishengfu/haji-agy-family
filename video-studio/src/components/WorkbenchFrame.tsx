import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import showcaseData from '../data/showcase.json';

const { tokens, brand } = showcaseData;

export interface WorkbenchFrameProps {
  sectionLabel: string;
  stepText: string;
  children: React.ReactNode;
}

/**
 * 精密暗色桌面工作台底板（严格遵循 DESIGN.md Calm Tactile Workbench 规范）。
 */
export const WorkbenchFrame: React.FC<WorkbenchFrameProps> = ({
  sectionLabel,
  stepText,
  children,
}) => {
  const frame = useCurrentFrame();
  const topFade = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: tokens.bg1,
        color: tokens.fg1,
        fontFamily: tokens.fontSans,
        overflow: 'hidden',
      }}
    >
      {/* 极克制的工程微点阵背景（无紫粉霓虹渐变） */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `radial-gradient(${tokens.bd1} 1px, transparent 1px)`,
          backgroundSize: '28px 28px',
          opacity: 0.42,
          pointerEvents: 'none',
        }}
      />

      {/* 顶部工作台状态条 */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          height: 64,
          padding: '0 64px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: `1px solid ${tokens.bd2}`,
          backgroundColor: 'rgba(18, 21, 28, 0.88)',
          opacity: topFade,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <span
            style={{
              width: 9,
              height: 9,
              borderRadius: 999,
              backgroundColor: tokens.accent,
              display: 'inline-block',
            }}
          />
          <span
            style={{
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: '-0.01em',
              color: tokens.fg1,
            }}
          >
            {brand.title}
          </span>
          <span style={{ color: tokens.fg3, fontSize: 16 }}>·</span>
          <span
            style={{
              fontSize: 15,
              color: tokens.fg2,
              backgroundColor: tokens.bg3,
              border: `1px solid ${tokens.bd2}`,
              padding: '3px 12px',
              borderRadius: 999,
            }}
          >
            {sectionLabel}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span
            style={{
              fontFamily: tokens.fontMono,
              fontSize: 14,
              color: tokens.fg3,
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {stepText}
          </span>
          <span
            style={{
              fontFamily: tokens.fontMono,
              fontSize: 14,
              color: tokens.ok,
              backgroundColor: tokens.okBg,
              border: '1px solid rgba(74, 222, 128, 0.28)',
              padding: '3px 12px',
              borderRadius: 999,
            }}
          >
            DESIGN.md · 开源免费 · 开箱即用
          </span>
        </div>
      </div>

      {/* 主内容舞台 */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          flex: 1,
          width: '100%',
          height: 'calc(100% - 64px)',
          padding: '40px 64px 48px',
          boxSizing: 'border-box',
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};
