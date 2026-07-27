import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowLeftRight, ArrowRight } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

/**
 * Integration topology — the signature piece of this portfolio.
 *
 * Every system named here is one Zeerik actually integrated, attributed to the
 * client it was built for. The point is that a Salesforce developer's portfolio
 * should show Salesforce architecture, not generic web decoration; this is the
 * one section a React portfolio can't copy.
 *
 * Rendering: an SVG topology on md+, and a plain card list on small screens — a
 * 1120-unit-wide diagram scaled to a 375px phone would be unreadable, so it is
 * not merely scaled down but replaced.
 *
 * Layout is a scattered radial field: tiles sit at irregular angles and radii
 * around the hub rather than in two columns, and drift slowly in and out along
 * their own spokes. Positions were solved offline with collision checks (tile vs
 * tile, tile vs hub, tile vs canvas) evaluated at both drift extremes, not by eye.
 *
 * The travelling "data comet" is a tapered dashed overlay whose dash-offset
 * animates — see .flow-pulse / .flow-pulse-rev in index.css.
 */

/* ── Geometry ──
   Polar: each tile has an angle (degrees counter-clockwise from east) and a
   radius from the hub centre. Screen y grows downward, so sin is negated. */
const VB = { w: 1120, h: 820 };
const HUB = { x: 560, y: 410, r: 74 };
const NODE = { w: 180, h: 50 };

type Direction = "in" | "both";

interface SystemNode {
  name: string;
  protocol: string;
  client: string;
  detail: string;
  direction: Direction;
  /** Degrees counter-clockwise from east. */
  angle: number;
  /** Distance from the hub centre to the tile centre. */
  radius: number;
}

/* Scattered, clients interleaved. Angles are deliberately irregular — evenly
   spaced spokes read as a clock face rather than a scatter. */
const SYSTEMS: SystemNode[] = [
  {
    name: "Shopify",
    protocol: "Zapier",
    client: "NEONMONKI",
    detail: "Order synchronisation into Salesforce, automated through Zapier workflows.",
    direction: "both",
    angle: 168,
    radius: 322,
  },
  {
    name: "Formstack",
    protocol: "REST",
    client: "LUKE",
    detail: "Automated applicant submission and tracking — cut processing time by 35%.",
    direction: "in",
    angle: 205,
    radius: 296,
  },
  {
    name: "Snowflake",
    protocol: "REST",
    client: "Avetta",
    detail: "Salesforce data pushed to the Snowflake warehouse for analytics and reporting.",
    direction: "in",
    angle: 143,
    radius: 268,
  },
  {
    name: "Smarty Address",
    protocol: "REST",
    client: "Music Center",
    detail: "Smarty Address API — address lookup and standardisation on record entry.",
    direction: "in",
    angle: 232,
    radius: 330,
  },
  {
    name: "Google Address",
    protocol: "REST",
    client: "Music Center",
    detail: "Google Address Validation API — verifies addresses before they're saved.",
    direction: "in",
    angle: 262,
    radius: 336,
  },
  {
    name: "Gong",
    protocol: "REST",
    client: "ITpipes",
    detail: "Call recording and revenue-intelligence data pulled onto Sales Cloud records.",
    direction: "in",
    angle: 36,
    radius: 318,
  },
  {
    name: "Outreach",
    protocol: "REST",
    client: "ITpipes",
    detail: "Sales engagement sequences kept in step with Salesforce opportunity stages.",
    direction: "both",
    angle: 8,
    radius: 292,
  },
  {
    name: "Zendesk",
    protocol: "REST",
    client: "ITpipes",
    detail: "Support tickets surfaced against the accounts and contacts they belong to.",
    direction: "both",
    angle: 330,
    radius: 322,
  },
  {
    name: "Jira",
    protocol: "REST",
    client: "ITpipes",
    detail: "Engineering issues linked to customer records for cross-team visibility.",
    direction: "both",
    angle: 302,
    radius: 286,
  },
  {
    name: "Nalpeiron",
    protocol: "REST",
    client: "ITpipes",
    detail: "Software licensing and entitlement state reconciled with Salesforce.",
    direction: "in",
    angle: 66,
    radius: 292,
  },
  {
    name: "Keygen",
    protocol: "REST",
    client: "ITpipes",
    detail: "License key issuance and validation kept in sync with Salesforce records.",
    direction: "both",
    angle: 98,
    radius: 342,
  },
];

/* Derived from the data so the copy can't drift out of step with the diagram. */
const SYSTEM_COUNT = SYSTEMS.length;
const CLIENT_COUNT = new Set(SYSTEMS.map((s) => s.client)).size;

/** Tile centre in screen coordinates. */
const nodeCentre = (node: SystemNode) => {
  const a = (node.angle * Math.PI) / 180;
  return {
    cx: HUB.x + node.radius * Math.cos(a),
    cy: HUB.y - node.radius * Math.sin(a), // screen y grows downward
  };
};

/** Unit vector pointing from a tile toward the hub. */
const towardHub = (node: SystemNode) => {
  const a = (node.angle * Math.PI) / 180;
  return { ux: -Math.cos(a), uy: Math.sin(a) };
};

/* Each connector starts TUCK units *inside* its tile rather than exactly on the
   edge. The tiles are opaque, so the overlap is hidden — and it means a tile can
   drift along its spoke without ever opening a visible gap where its wire leaves. */
const TUCK = 7;

/**
 * Connector from inside a tile to the hub rim.
 *
 * The start point is where the tile-to-hub ray exits the tile's box, pulled back
 * inside by TUCK. Because the box is axis-aligned, that exit is whichever of the
 * vertical or horizontal edge the ray reaches first — hence the min() below.
 *
 * The first control point sits exactly along the tile-to-hub ray, which fixes the
 * curve's tangent at the tile to the radial direction. That is what lets the tile
 * drift radially and stay visually welded to its wire. The bow is applied only to
 * the second control point, so the line leaves straight and bends near the hub.
 */
const connectorPath = (node: SystemNode, index: number) => {
  const { cx, cy } = nodeCentre(node);
  const { ux, uy } = towardHub(node);

  // Ray/box exit: scale the unit ray until it meets a half-extent
  const tx = Math.abs(ux) < 1e-6 ? Infinity : NODE.w / 2 / Math.abs(ux);
  const ty = Math.abs(uy) < 1e-6 ? Infinity : NODE.h / 2 / Math.abs(uy);
  const tEdge = Math.min(tx, ty) - TUCK;

  const sx = cx + ux * tEdge;
  const sy = cy + uy * tEdge;

  // Land on the hub rim, on the tile's side of it
  const ex = HUB.x - ux * (HUB.r + 4);
  const ey = HUB.y - uy * (HUB.r + 4);

  const span = Math.hypot(ex - sx, ey - sy);
  // Alternating bow so neighbouring spokes curve opposite ways
  const bow = (index % 2 === 0 ? 1 : -1) * span * 0.12;

  const c1x = sx + ux * span * 0.4;
  const c1y = sy + uy * span * 0.4;
  const c2x = ex - ux * span * 0.28 + -uy * bow;
  const c2y = ey - uy * span * 0.28 + ux * bow;

  return `M ${sx.toFixed(1)},${sy.toFixed(1)} C ${c1x.toFixed(1)},${c1y.toFixed(
    1
  )} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)}`;
};

/* ── Idle drift ──
   Each tile breathes slowly in and out along its own spoke, so the field reads as
   live rather than as a screenshot.

   Radial, not free-floating. The connector's tangent at the tile is the radial
   direction (see above), so sliding a tile along that axis keeps its edge on the
   wire. Drifting sideways would detach it from a curve whose far end is pinned to
   the hub, and re-interpolating the path every frame isn't worth the cost.

   Amplitude is 5 viewBox units — about 5px at typical render. Small on purpose:
   these tiles hold text people need to read, and the layout solver only
   guarantees no collisions within ±5.

   Periods are all different and mutually non-integer, so the eleven tiles fall
   out of phase within seconds and never resynchronise into a visible wave.

   MotionConfig's reducedMotion="user" strips transform animations app-wide, so
   this stops dead for anyone who asks for less motion — no local guard needed. */
const DRIFT = 5;

const driftFor = (node: SystemNode, index: number) => {
  const { ux, uy } = towardHub(node);
  // Positive drift pushes away from the hub, so negate the toward-hub vector
  return {
    x: [0, -ux * DRIFT, 0, ux * DRIFT * 0.6, 0],
    y: [0, -uy * DRIFT, 0, uy * DRIFT * 0.6, 0],
    transition: {
      duration: 7.5 + ((index * 1.7) % 4.3),
      repeat: Infinity,
      ease: "easeInOut" as const,
      delay: index * 0.29,
    },
  };
};


export const IntegrationFlowSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const [active, setActive] = useState<string | null>(null);

  const activeSystem = SYSTEMS.find((s) => s.name === active);

  return (
    <section
      id="integrations"
      ref={sectionRef}
      aria-labelledby="integrations-heading"
      className="relative border-b border-border scroll-mt-20 overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-20 md:py-28">
        <SectionHeading
          index="05"
          label="Systems"
          id="integrations-heading"
          meta={`${SYSTEM_COUNT} integrations · ${CLIENT_COUNT} clients`}
          title={
            <>
              Everything I've <span className="text-primary">wired into Salesforce</span>
            </>
          }
          lead={`${SYSTEM_COUNT} production integrations across ${CLIENT_COUNT} clients — REST endpoints, middleware and bi-directional syncs. Hover or tab through a node to see what it carries.`}
          className="mb-10 md:mb-14"
        />

        {/* ── Desktop: SVG topology ── */}
        <div className="hidden md:block">
          <svg
            viewBox={`0 0 ${VB.w} ${VB.h}`}
            className="w-full h-auto"
            role="img"
            aria-label={`Diagram: ${SYSTEMS.map((s) => s.name).join(
              ", "
            )} connected to a central Salesforce platform.`}
          >
            {/* Connectors sit behind the nodes */}
            <g fill="none" strokeLinecap="round">
              {SYSTEMS.map((system, i) => {
                const path = connectorPath(system, i);
                const isActive = active === system.name;
                const isDimmed = active !== null && !isActive;
                return (
                  <g key={system.name}>
                    {/* Base track */}
                    <motion.path
                      d={path}
                      stroke="hsl(var(--border))"
                      strokeWidth={isActive ? 2.5 : 1.5}
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={
                        isInView
                          ? { pathLength: 1, opacity: isDimmed ? 0.25 : 1 }
                          : {}
                      }
                      transition={{
                        pathLength: { duration: 0.9, delay: 0.2 + i * 0.07, ease: "easeOut" },
                        opacity: { duration: 0.25 },
                      }}
                    />
                    {/* Travelling comet, system -> hub.
                        pathLength={100} remaps every connector to the same
                        100-unit scale, so one dash pattern gives all eleven an
                        identical speed and taper despite their differing lengths. */}
                    <path
                      d={path}
                      pathLength={100}
                      stroke="hsl(var(--primary))"
                      strokeWidth={isActive ? 3 : 2}
                      className="flow-pulse"
                      style={{
                        animationDelay: `${i * 0.4}s`,
                        opacity: isDimmed ? 0.15 : 1,
                      }}
                    />
                    {/* Two-way links get a second comet running hub -> system, so
                        both directions are visible at the same time. */}
                    {system.direction === "both" && (
                      <path
                        d={path}
                        pathLength={100}
                        stroke="hsl(var(--primary))"
                        strokeWidth={isActive ? 3 : 2}
                        className="flow-pulse flow-pulse-rev"
                        style={{
                          animationDelay: `${i * 0.4 + 1.4}s`,
                          opacity: isDimmed ? 0.15 : 1,
                        }}
                      />
                    )}
                  </g>
                );
              })}
            </g>

            {/* Hub */}
            <motion.g
              initial={{ opacity: 0, scale: 0.85 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
              style={{ transformOrigin: `${HUB.x}px ${HUB.y}px` }}
            >
              <circle
                cx={HUB.x}
                cy={HUB.y}
                r={HUB.r}
                fill="hsl(var(--card))"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
              />
              {/* Dashed containment ring — reads as a boundary rather than a glow */}
              <circle
                cx={HUB.x}
                cy={HUB.y}
                r={HUB.r + 12}
                fill="none"
                stroke="hsl(var(--primary))"
                strokeWidth={1}
                strokeDasharray="2 6"
                opacity={0.4}
              />
              <text
                x={HUB.x}
                y={HUB.y - 2}
                textAnchor="middle"
                className="fill-foreground"
                style={{ fontSize: 18, fontWeight: 700, letterSpacing: "-0.02em" }}
              >
                Salesforce
              </text>
              <text
                x={HUB.x}
                y={HUB.y + 20}
                textAnchor="middle"
                className="fill-muted-foreground font-mono"
                style={{ fontSize: 9.5, letterSpacing: "0.14em" }}
              >
                APEX · FLOWS · LWC
              </text>
            </motion.g>

            {/* System tiles */}
            {SYSTEMS.map((system, i) => {
              const { cx, cy } = nodeCentre(system);
              const isActive = active === system.name;
              const isDimmed = active !== null && !isActive;
              const drift = driftFor(system, i);
              // Tiles sit at arbitrary angles, so centred text reads better than
              // the left-aligned label the column layout used.
              return (
                <motion.g
                  key={system.name}
                  tabIndex={0}
                  role="button"
                  aria-pressed={isActive}
                  aria-label={`${system.name} — ${system.protocol}, ${system.client}`}
                  className="cursor-pointer focus:outline-none [&:focus-visible>rect]:stroke-primary"
                  onMouseEnter={() => setActive(system.name)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(system.name)}
                  onBlur={() => setActive(null)}
                  initial={{ opacity: 0, scale: 0.9 }}
                  /* Entrance and idle drift share this one animate object: the
                     drift keyframes start from the settled position, so opacity
                     and scale resolve once while x/y loop forever. */
                  animate={
                    isInView
                      ? {
                          opacity: isDimmed ? 0.4 : 1,
                          scale: 1,
                          x: drift.x,
                          y: drift.y,
                        }
                      : {}
                  }
                  transition={{
                    opacity: { duration: 0.25 },
                    scale: {
                      duration: 0.45,
                      delay: 0.15 + i * 0.07,
                      ease: [0.34, 1.56, 0.64, 1],
                    },
                    x: drift.transition,
                    y: drift.transition,
                  }}
                  style={{ transformOrigin: `${cx}px ${cy}px` }}
                >
                  <rect
                    x={cx - NODE.w / 2}
                    y={cy - NODE.h / 2}
                    width={NODE.w}
                    height={NODE.h}
                    rx={3}
                    fill="hsl(var(--card))"
                    stroke={isActive ? "hsl(var(--primary))" : "hsl(var(--border))"}
                    strokeWidth={isActive ? 2 : 1}
                  />
                  {/* Active marker: a lime bar on the leading edge, so the
                      selected tile is identifiable without a fill that would
                      wash out its label */}
                  {isActive && (
                    <rect
                      x={cx - NODE.w / 2}
                      y={cy - NODE.h / 2}
                      width={3}
                      height={NODE.h}
                      fill="hsl(var(--primary))"
                    />
                  )}
                  <text
                    x={cx}
                    y={cy - 3}
                    textAnchor="middle"
                    className="fill-foreground"
                    style={{ fontSize: 14.5, fontWeight: 700, letterSpacing: "-0.01em" }}
                  >
                    {system.name}
                  </text>
                  <text
                    x={cx}
                    y={cy + 14}
                    textAnchor="middle"
                    className="fill-muted-foreground font-mono"
                    style={{ fontSize: 9, letterSpacing: "0.12em" }}
                  >
                    {system.protocol.toUpperCase()} · {system.client.toUpperCase()}
                  </text>
                </motion.g>
              );
            })}
          </svg>

          {/* Readout. Fixed height so selecting a node never shifts the page, and
              a bordered strip rather than centred text — it reads as an
              instrument panel below the diagram it describes. */}
          <div className="panel mt-4 flex items-stretch min-h-[76px]">
            <div className="flex items-center gap-2.5 px-5 py-4 border-r border-border w-[240px] shrink-0">
              {activeSystem ? (
                <>
                  {activeSystem.direction === "both" ? (
                    <ArrowLeftRight className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                  ) : (
                    <ArrowRight className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                  )}
                  <div className="min-w-0">
                    <p className="font-bold text-foreground leading-tight truncate">
                      {activeSystem.name}
                    </p>
                    <p className="eyebrow text-muted-foreground mt-0.5">
                      {activeSystem.direction === "both" ? "Two-way" : "Inbound"}
                    </p>
                  </div>
                </>
              ) : (
                <span className="eyebrow text-muted-foreground">No node selected</span>
              )}
            </div>
            <motion.div
              key={activeSystem?.name ?? "idle"}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="flex items-center px-5 py-4"
            >
              <p className="text-sm text-muted-foreground leading-relaxed">
                {activeSystem
                  ? activeSystem.detail
                  : "Hover or tab through a system to see what it carries and which direction it flows."}
              </p>
            </motion.div>
          </div>

          {/* Legend. The comets are the direction indicator, so the samples here
              use the same taper — head leading, trail behind — rather than an
              abstract icon that would need its own translation. */}
          <div className="flex flex-wrap items-center justify-end gap-x-7 gap-y-2 mt-4">
            <span className="flex items-center gap-2 eyebrow text-muted-foreground">
              <svg width="44" height="6" viewBox="0 0 44 6" aria-hidden="true">
                <g stroke="hsl(var(--primary))" strokeWidth={2} strokeLinecap="round">
                  <line x1="20" y1="3" x2="21" y2="3" />
                  <line x1="25" y1="3" x2="27" y2="3" />
                  <line x1="31" y1="3" x2="34" y2="3" />
                  <line x1="38" y1="3" x2="43" y2="3" />
                </g>
              </svg>
              One-way into Salesforce
            </span>
            <span className="flex items-center gap-2 eyebrow text-muted-foreground">
              <svg width="44" height="12" viewBox="0 0 44 12" aria-hidden="true">
                <g stroke="hsl(var(--primary))" strokeWidth={2} strokeLinecap="round">
                  <line x1="20" y1="2" x2="21" y2="2" />
                  <line x1="25" y1="2" x2="27" y2="2" />
                  <line x1="31" y1="2" x2="34" y2="2" />
                  <line x1="38" y1="2" x2="43" y2="2" />
                  <line x1="23" y1="9" x2="24" y2="9" />
                  <line x1="17" y1="9" x2="19" y2="9" />
                  <line x1="10" y1="9" x2="13" y2="9" />
                  <line x1="1" y1="9" x2="6" y2="9" />
                </g>
              </svg>
              Two-way sync
            </span>
          </div>
        </div>

        {/* ── Mobile: an indexed list, not a shrunken diagram ──
            A 1120-unit-wide topology scaled to a 375px viewport is unreadable, so
            it is replaced rather than resized. */}
        <ul className="md:hidden border-t border-border">
          {SYSTEMS.map((system, i) => (
            <motion.li
              key={system.name}
              className="py-4 border-b border-border"
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.35, delay: i * 0.04 }}
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="font-mono text-[10px] text-primary tnum shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-bold text-foreground">{system.name}</span>
                {system.direction === "both" ? (
                  <ArrowLeftRight className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                ) : (
                  <ArrowRight className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                )}
                <span className="eyebrow text-muted-foreground">Salesforce</span>
              </div>
              <p className="text-sm text-muted-foreground mb-3 pl-7">{system.detail}</p>
              <div className="flex gap-1.5 pl-7">
                <span className="chip">{system.protocol}</span>
                <span className="chip">{system.client}</span>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
};
