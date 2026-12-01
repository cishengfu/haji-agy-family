import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import showcaseData from '../data/showcase.json';
import { WorkbenchFrame } from '../components/WorkbenchFrame';

const { tokens, plugins, brand } = showcaseData;

export interface SinglePluginDemoProps {
  pluginId?: string;
}

/**
 * 通用单插件演示模板（预留扩展位：通过 props.pluginId 驱动渲染任意单仓宣传视频）。
 */
export const SinglePluginDemo: React.FC<SinglePluginDemoProps> = ({ pluginId = 'agy-memory' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const plugin = plugins.find((item) => item.id === pluginId) ?? plugins[0];
  const cardEnter = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 145 },
  });

  return (
    <WorkbenchFrame sectionLabel={`单仓演示 · ${plugin.cnName}`} stepText={plugin.version}>
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: cardEnter,
          transform: `translateY(${(1 - cardEnter) * 20}px)`,
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 1380,
            backgroundColor: tokens.bg2,
            border: `1px solid ${tokens.bd1}`,
            borderRadius: 14,
            padding: 40,
            display: 'flex',
            flexDirection: 'column',
            gap: 28,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 24, paddingBottom: 22, borderBottom: `1px solid ${tokens.bd2}` }}>
            <Img
              src={staticFile(plugin.logo)}
              style={{
                width: 96,
                height: 96,
                borderRadius: 12,
                backgroundColor: tokens.bg3,
                padding: 8,
                border: `1px solid ${tokens.bd1}`,
              }}
            />
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <span style={{ fontSize: 38, fontWeight: 800, color: tokens.fg1 }}>
                  {plugin.cnName} · {plugin.enName}
                </span>
                <span
                  style={{
                    fontFamily: tokens.fontMono,
                    fontSize: 16,
                    color: plugin.accent,
                    backgroundColor: tokens.bg3,
                    border: `1px solid ${tokens.bd1}`,
                    padding: '4px 12px',
                    borderRadius: 999,
                  }}
                >
                  {plugin.version}
                </span>
              </div>
              <div style={{ fontSize: 21, color: tokens.fg2, marginTop: 8 }}>{plugin.tagline}</div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
            {plugin.highlights.map((text, idx) => {
              const itemOpacity = interpolate(frame - (18 + idx * 18), [0, 18], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
              return (
                <div
                  key={text}
                  style={{
                    backgroundColor: tokens.bg1,
                    border: `1px solid ${tokens.bd2}`,
                    borderRadius: 10,
                    padding: 24,
                    opacity: itemOpacity,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 12,
                  }}
                >
                  <span
                    style={{
                      fontFamily: tokens.fontMono,
                      fontSize: 14,
                      color: plugin.accent,
                      fontWeight: 700,
                    }}
                  >
                    核心亮点 0{idx + 1}
                  </span>
                  <div style={{ fontSize: 19, color: tokens.fg1, lineHeight: 1.5 }}>{text}</div>
                </div>
              );
            })}
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontFamily: tokens.fontMono,
              fontSize: 15,
              color: tokens.fg3,
            }}
          >
            <span>{brand.repoOwner}/{plugin.id}</span>
            <span>开源免费 · 不用额外配环境</span>
          </div>
        </div>
      </div>
    </WorkbenchFrame>
  );
};
