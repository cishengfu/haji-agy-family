import React from 'react';
import {
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import showcaseData from '../data/showcase.json';
import { WorkbenchFrame } from '../components/WorkbenchFrame';

const { brand, tokens, plugins } = showcaseData;

type PluginItem = (typeof plugins)[number];

/** 场景 1：七猫列阵亮相与品牌定调（0 - 105 帧，3.5 秒） */
const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [6, 22], [0, 1], { extrapolateRight: 'clamp' });
  const titleY = interpolate(frame, [6, 22], [18, 0], { extrapolateRight: 'clamp' });
  const outOpacity = interpolate(frame, [90, 105], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 40,
        opacity: outOpacity,
      }}
    >
      {/* 七只毛绒白猫图标弹性依次入场 */}
      <div
        style={{
          display: 'flex',
          alignItems: 'stretch',
          justifyContent: 'center',
          gap: 16,
        }}
      >
        {plugins.map((plugin, idx) => {
          const pop = spring({
            frame: frame - idx * 4,
            fps,
            config: { damping: 14, stiffness: 150, mass: 0.8 },
          });
          return (
            <div
              key={plugin.id}
              style={{
                width: 204,
                padding: '18px 12px 16px',
                borderRadius: 12,
                backgroundColor: tokens.bg2,
                border: `1px solid ${tokens.bd1}`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 11,
                transform: `translateY(${(1 - pop) * 28}px) scale(${0.86 + pop * 0.14})`,
                opacity: pop,
              }}
            >
              <div
                style={{
                  width: 102,
                  height: 102,
                  borderRadius: 10,
                  backgroundColor: tokens.bg3,
                  border: `1px solid ${tokens.bd2}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                }}
              >
                <Img
                  src={staticFile(plugin.logo)}
                  style={{ width: 86, height: 86, objectFit: 'contain' }}
                />
                <span
                  style={{
                    position: 'absolute',
                    right: 7,
                    top: 7,
                    width: 8,
                    height: 8,
                    borderRadius: 999,
                    backgroundColor: plugin.accent,
                  }}
                />
              </div>
              <div
                style={{
                  fontSize: 18,
                  fontWeight: 700,
                  color: tokens.fg1,
                  textAlign: 'center',
                  whiteSpace: 'nowrap',
                }}
              >
                {plugin.cnName}
              </div>
              <div
                style={{
                  fontFamily: tokens.fontMono,
                  fontSize: 12,
                  color: tokens.fg3,
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {plugin.version}
              </div>
            </div>
          );
        })}
      </div>

      {/* 主标题与能力胶囊 */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
        }}
      >
        <div
          style={{
            fontSize: 54,
            fontWeight: 800,
            letterSpacing: '-0.02em',
            color: tokens.fg1,
            lineHeight: 1.2,
          }}
        >
          Google Antigravity · 哈基开源七件套
        </div>
        <div style={{ fontSize: 22, color: tokens.fg2 }}>{brand.subtitle}</div>
        <div style={{ display: 'flex', gap: 14, marginTop: 6 }}>
          {brand.badges.map((badge, i) => (
            <span
              key={badge}
              style={{
                fontSize: 16,
                fontWeight: 600,
                padding: '7px 18px',
                borderRadius: 999,
                backgroundColor: i === 0 ? tokens.accentSoft : tokens.bg2,
                color: i === 0 ? tokens.accent : tokens.fg2,
                border: `1px solid ${i === 0 ? 'rgba(96, 165, 250, 0.35)' : tokens.bd1}`,
              }}
            >
              {badge}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

/** 场景 2：三连高光演示（105 - 315 帧，7.0 秒，每幕 70 帧） */
const SpotlightScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 三个子幕：0..70 秘书双链星图, 70..140 随身加密 & 信使脉冲, 140..210 随笔/哨兵/远视三护航
  const stage = frame < 70 ? 0 : frame < 140 ? 1 : 2;
  const localFrame = frame - stage * 70;
  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 16, stiffness: 140 },
  });
  const fadeOut = interpolate(localFrame, [58, 70], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const nodes = [
    { x: 160, y: 120, label: '协作偏好', color: '#4a7ce0' },
    { x: 430, y: 80, label: '项目进度', color: '#60a5fa' },
    { x: 460, y: 240, label: '历史踩坑', color: '#4ade80' },
    { x: 170, y: 270, label: '重要决定', color: '#d98a2b' },
    { x: 310, y: 175, label: '哈基秘书', color: '#eef2f8' },
  ];
  const edges = [
    [4, 0],
    [4, 1],
    [4, 2],
    [4, 3],
    [0, 1],
    [2, 1],
  ];

  const renderPanelHeader = (plugin: PluginItem, metaText: string) => (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingBottom: 16,
        borderBottom: `1px solid ${tokens.bd2}`,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <Img
          src={staticFile(plugin.logo)}
          style={{
            width: 56,
            height: 56,
            borderRadius: 10,
            backgroundColor: tokens.bg3,
            padding: 4,
            border: `1px solid ${tokens.bd1}`,
          }}
        />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 26, fontWeight: 700, color: tokens.fg1 }}>
              {plugin.cnName} · {plugin.enName}
            </span>
            <span
              style={{
                fontFamily: tokens.fontMono,
                fontSize: 14,
                color: plugin.accent,
                backgroundColor: tokens.bg3,
                border: `1px solid ${tokens.bd1}`,
                padding: '2px 10px',
                borderRadius: 999,
              }}
            >
              {plugin.version}
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 16, color: tokens.fg2 }}>{plugin.tagline}</span>
            <span style={{ color: tokens.fg3 }}>·</span>
            <span
              style={{
                fontSize: 14,
                color: tokens.fg3,
                backgroundColor: tokens.bg3,
                padding: '2px 10px',
                borderRadius: 999,
              }}
            >
              {metaText}
            </span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        padding: '0 64px',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        opacity: enter * fadeOut,
        transform: `translateY(${(1 - enter) * 20}px)`,
      }}
    >
      {stage === 0 && (
        <div
          style={{
            backgroundColor: tokens.bg2,
            border: `1px solid ${tokens.bd1}`,
            borderRadius: 14,
            padding: 36,
            display: 'flex',
            flexDirection: 'column',
            gap: 28,
          }}
        >
          {renderPanelHeader(plugins[0], '痛点解决：开新窗口不再反复教 AI')}
          <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 32, alignItems: 'center' }}>
            {/* 左侧：跨项目知识关联模拟 */}
            <div
              style={{
                backgroundColor: tokens.bg1,
                border: `1px solid ${tokens.bd2}`,
                borderRadius: 10,
                padding: 24,
                height: 390,
                position: 'relative',
              }}
            >
              <div style={{ fontSize: 15, color: tokens.fg3, marginBottom: 10 }}>
                跨项目知识关联一览（自动串起偏好、进度与踩坑）
              </div>
              <svg width="100%" height="320" viewBox="0 0 680 320">
                {edges.map(([a, b], i) => {
                  const prog = interpolate(localFrame - i * 4, [0, 16], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  });
                  return (
                    <line
                      key={`${a}-${b}`}
                      x1={nodes[a].x}
                      y1={nodes[a].y}
                      x2={nodes[a].x + (nodes[b].x - nodes[a].x) * prog}
                      y2={nodes[a].y + (nodes[b].y - nodes[a].y) * prog}
                      stroke={tokens.bd1}
                      strokeWidth={2}
                    />
                  );
                })}
                {nodes.map((node, i) => (
                  <g key={node.label}>
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={i === 4 ? 14 : 9}
                      fill={node.color}
                    />
                    <rect
                      x={node.x + 14}
                      y={node.y - 15}
                      width={186}
                      height={28}
                      rx={6}
                      fill={tokens.bg2}
                      stroke={tokens.bd1}
                    />
                    <text
                      x={node.x + 24}
                      y={node.y + 4}
                      fill={tokens.fg1}
                      fontSize={13.5}
                      fontFamily={tokens.fontSans}
                    >
                      {node.label}
                    </text>
                  </g>
                ))}
              </svg>
            </div>

            {/* 右侧：三大核心能力与隐私遮罩演示 */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {plugins[0].highlights.map((h, idx) => (
                <div
                  key={h}
                  style={{
                    backgroundColor: tokens.bg3,
                    border: `1px solid ${tokens.bd2}`,
                    borderRadius: 10,
                    padding: '16px 18px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                  }}
                >
                  <span
                    style={{
                      width: 26,
                      height: 26,
                      borderRadius: 999,
                      backgroundColor: tokens.accentSoft,
                      color: tokens.accent,
                      fontWeight: 700,
                      fontSize: 14,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {idx + 1}
                  </span>
                  <span style={{ fontSize: 17, color: tokens.fg1, lineHeight: 1.45 }}>{h}</span>
                </div>
              ))}
              <div
                style={{
                  padding: '12px 16px',
                  borderRadius: 10,
                  backgroundColor: tokens.okBg,
                  border: '1px solid rgba(74, 222, 128, 0.28)',
                  color: tokens.ok,
                  fontSize: 15,
                  fontWeight: 600,
                }}
              >
                隐私遮罩模式：敏感路径与私密记忆一键打码，演示分享更安心
              </div>
            </div>
          </div>
        </div>
      )}

      {stage === 1 && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 22 }}>
          {[
            {
              item: plugins[2],
              badge: '零 Token 盯盘',
              footer: '发现新更轻声报信，支持一键派单给搬运工',
            },
            {
              item: plugins[6],
              badge: '最高画质入库',
              footer: '多盘只读认领防重下，独立 Worker 关机不断档',
            },
            {
              item: plugins[4],
              badge: 'U 盘加密清痕',
              footer: '默认纳管全家族含搬运工账本，借机用完零留痕',
            },
          ].map(({ item, badge, footer }) => (
            <div
              key={item.id}
              style={{
                backgroundColor: tokens.bg2,
                border: `1px solid ${tokens.bd1}`,
                borderRadius: 14,
                padding: 24,
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <Img
                  src={staticFile(item.logo)}
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 10,
                    backgroundColor: tokens.bg3,
                    padding: 4,
                    border: `1px solid ${tokens.bd1}`,
                  }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                    <span style={{ fontSize: 21, fontWeight: 700, color: tokens.fg1 }}>{item.cnName}</span>
                    <span
                      style={{
                        fontFamily: tokens.fontMono,
                        fontSize: 12.5,
                        color: item.accent,
                        backgroundColor: tokens.bg3,
                        border: `1px solid ${tokens.bd1}`,
                        padding: '2px 9px',
                        borderRadius: 999,
                      }}
                    >
                      {badge}
                    </span>
                  </div>
                  <div style={{ fontFamily: tokens.fontMono, fontSize: 13, color: tokens.fg3, marginTop: 2 }}>
                    {item.enName} · {item.version}
                  </div>
                </div>
              </div>

              <div style={{ fontSize: 15.5, color: tokens.fg2, lineHeight: 1.45 }}>{item.tagline}</div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {item.highlights.map((h) => (
                  <div
                    key={h}
                    style={{
                      backgroundColor: tokens.bg1,
                      border: `1px solid ${tokens.bd2}`,
                      borderRadius: 8,
                      padding: '11px 13px',
                      fontSize: 14.5,
                      color: tokens.fg1,
                      lineHeight: 1.42,
                    }}
                  >
                    • {h}
                  </div>
                ))}
              </div>

              <div
                style={{
                  marginTop: 'auto',
                  padding: '10px 14px',
                  borderRadius: 8,
                  backgroundColor: tokens.bg3,
                  border: `1px solid ${tokens.bd1}`,
                  fontSize: 13.5,
                  color: tokens.fg2,
                }}
              >
                {footer}
              </div>
            </div>
          ))}
        </div>
      )}

      {stage === 2 && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 22 }}>
          {[plugins[1], plugins[3], plugins[5]].map((item, idx) => (
            <div
              key={item.id}
              style={{
                backgroundColor: tokens.bg2,
                border: `1px solid ${tokens.bd1}`,
                borderRadius: 14,
                padding: 24,
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <Img
                  src={staticFile(item.logo)}
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 10,
                    backgroundColor: tokens.bg3,
                    padding: 4,
                    border: `1px solid ${tokens.bd1}`,
                  }}
                />
                <div>
                  <div style={{ fontSize: 21, fontWeight: 700, color: tokens.fg1 }}>{item.cnName}</div>
                  <div style={{ fontFamily: tokens.fontMono, fontSize: 13, color: item.accent }}>
                    {item.enName} · {item.version}
                  </div>
                </div>
              </div>

              <div style={{ fontSize: 16, color: tokens.fg2, lineHeight: 1.45 }}>{item.tagline}</div>

              {idx === 1 && (
                <div style={{ display: 'flex', gap: 8 }}>
                  {[
                    { name: '绿灯', bg: tokens.okBg, fg: tokens.ok },
                    { name: '黄灯', bg: tokens.warnBg, fg: tokens.warn },
                    { name: '橙灯', bg: tokens.warnBg, fg: '#fb923c' },
                    { name: '红灯', bg: tokens.dangerBg, fg: tokens.danger },
                  ].map((lamp) => (
                    <span
                      key={lamp.name}
                      style={{
                        flex: 1,
                        textAlign: 'center',
                        fontSize: 13,
                        fontWeight: 700,
                        padding: '5px 0',
                        borderRadius: 6,
                        backgroundColor: lamp.bg,
                        color: lamp.fg,
                      }}
                    >
                      {lamp.name}
                    </span>
                  ))}
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 4 }}>
                {item.highlights.map((h) => (
                  <div
                    key={h}
                    style={{
                      backgroundColor: tokens.bg1,
                      border: `1px solid ${tokens.bd2}`,
                      borderRadius: 8,
                      padding: '11px 13px',
                      fontSize: 15,
                      color: tokens.fg1,
                      lineHeight: 1.4,
                    }}
                  >
                    {h}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/** 场景 3：七件套 4+3 全景矩阵总览（315 - 450 帧，4.5 秒） */
const MatrixScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const activeIndex = Math.floor(interpolate(frame, [15, 120], [0, plugins.length - 0.01], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  }));

  const fadeOut = interpolate(frame, [122, 135], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const rows = [plugins.slice(0, 4), plugins.slice(4)];

  const renderCard = (plugin: PluginItem, idx: number) => {
    const pop = spring({
      frame: frame - idx * 4,
      fps,
      config: { damping: 16, stiffness: 150 },
    });
    const isFocus = idx === activeIndex;
    return (
      <div
        key={plugin.id}
        style={{
          width: 416,
          backgroundColor: isFocus ? tokens.bg3 : tokens.bg2,
          border: `1px solid ${isFocus ? plugin.accent : tokens.bd1}`,
          borderRadius: 12,
          padding: 18,
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
          transform: `translateY(${(1 - pop) * 18}px)`,
          opacity: pop,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Img
            src={staticFile(plugin.logo)}
            style={{
              width: 54,
              height: 54,
              borderRadius: 10,
              backgroundColor: tokens.bg1,
              padding: 4,
              border: `1px solid ${tokens.bd2}`,
            }}
          />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
              <span style={{ fontSize: 19, fontWeight: 700, color: tokens.fg1, whiteSpace: 'nowrap' }}>
                {plugin.cnName}
              </span>
              <span
                style={{
                  fontFamily: tokens.fontMono,
                  fontSize: 12.5,
                  color: plugin.accent,
                  backgroundColor: tokens.bg1,
                  padding: '2px 8px',
                  borderRadius: 999,
                }}
              >
                {plugin.version}
              </span>
            </div>
            <div style={{ fontSize: 12.5, color: tokens.fg3, marginTop: 2 }}>
              {plugin.enName} · {plugin.category}
            </div>
          </div>
        </div>
        <div style={{ fontSize: 14.5, color: tokens.fg2, lineHeight: 1.42 }}>
          {plugin.tagline}
        </div>
        <div
          style={{
            marginTop: 'auto',
            paddingTop: 9,
            borderTop: `1px solid ${tokens.bd2}`,
            fontSize: 13.5,
            color: tokens.fg1,
            lineHeight: 1.38,
          }}
        >
          ✓ {plugin.highlights[0]}
        </div>
      </div>
    );
  };

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        padding: '0 64px',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 20,
        opacity: fadeOut,
      }}
    >
      <div
        style={{
          width: 1718,
          maxWidth: '100%',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ fontSize: 30, fontWeight: 800, color: tokens.fg1 }}>
          七件套分工一览 · 各管一摊、干活更省心
        </div>
        <div style={{ fontSize: 16, color: tokens.fg3 }}>
          按需挑选，尽量少占平时对话额度
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        {rows.map((row, rowIdx) => (
          <div
            key={rowIdx}
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'stretch',
              gap: 18,
            }}
          >
            {row.map((plugin, colIdx) => renderCard(plugin, rowIdx * 4 + colIdx))}
          </div>
        ))}
      </div>
    </div>
  );
};

/** 场景 4：收尾落版与开箱安装指引（450 - 540 帧，3.0 秒） */
const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 135 },
  });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 28,
        opacity: pop,
        transform: `translateY(${(1 - pop) * 18}px)`,
      }}
    >
      <div style={{ display: 'flex', gap: 18 }}>
        {plugins.map((plugin) => (
          <Img
            key={plugin.id}
            src={staticFile(plugin.logo)}
            style={{
              width: 80,
              height: 80,
              borderRadius: 12,
              backgroundColor: tokens.bg2,
              padding: 6,
              border: `1px solid ${tokens.bd1}`,
            }}
          />
        ))}
      </div>

      <div style={{ fontSize: 48, fontWeight: 800, color: tokens.fg1, letterSpacing: '-0.02em' }}>
        不用自己配 Node.js · 点一下就能装好
      </div>
      <div style={{ fontSize: 22, color: tokens.fg2 }}>
        每个仓库都配好了傻瓜安装脚本和 AI 自动安装说明
      </div>

      <div
        style={{
          fontFamily: tokens.fontMono,
          fontSize: 20,
          color: tokens.accent,
          backgroundColor: tokens.bg2,
          border: `1px solid ${tokens.bd1}`,
          borderRadius: 10,
          padding: '16px 32px',
        }}
      >
        $ {brand.installLine}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 18, color: tokens.fg3 }}>
        <span>{brand.repoOwner}</span>
        <span>·</span>
        <span>已上架 AGY Market 插件市场</span>
      </div>
    </div>
  );
};

export const HajiFamilyShowcase: React.FC = () => {
  const frame = useCurrentFrame();

  let sectionLabel = '01 / 全家亮相';
  let stepText = 'SCENE 01/04';
  if (frame >= 450) {
    sectionLabel = '04 / 一键安装';
    stepText = 'SCENE 04/04';
  } else if (frame >= 315) {
    sectionLabel = '03 / 七件套分工';
    stepText = 'SCENE 03/04';
  } else if (frame >= 105) {
    sectionLabel = '02 / 解决什么问题';
    stepText = 'SCENE 02/04';
  }

  return (
    <WorkbenchFrame sectionLabel={sectionLabel} stepText={stepText}>
      <Sequence from={0} durationInFrames={105}>
        <IntroScene />
      </Sequence>
      <Sequence from={105} durationInFrames={210}>
        <SpotlightScene />
      </Sequence>
      <Sequence from={315} durationInFrames={135}>
        <MatrixScene />
      </Sequence>
      <Sequence from={450} durationInFrames={90}>
        <OutroScene />
      </Sequence>
    </WorkbenchFrame>
  );
};
