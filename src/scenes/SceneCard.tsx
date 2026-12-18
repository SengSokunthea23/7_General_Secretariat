import React from "react";
import { BrandBackground, LogoSweep, SectionTitle } from "../components";
import { LOGO_SWEEP } from "../config/video";
import type { Scene, SceneKind } from "../data/scenes";
import { CardTransition } from "../transitions/CardTransition";

/** Centre of the background globe for each kind of card (keeps it away from the content). */
const GLOBE: Record<SceneKind, { x: number; y: number; r: number }> = {
  section: { x: 1560, y: 540, r: 520 },
};

const Graphic: React.FC<{ scene: Scene; dur: number }> = ({ scene, dur }) => {
  switch (scene.kind) {
    case "section":
      return <SectionTitle data={scene.data} dur={dur} fadeOut={scene.transitionOut !== "push"} />;
  }
};

/** One full-screen MOC scene card (background + graphic + in/out transition). */
export const SceneCard: React.FC<{ scene: Scene }> = ({ scene }) => {
  const dur = scene.to - scene.from;
  return (
    <>
      <CardTransition dur={dur} in={scene.transitionIn} out={scene.transitionOut}>
        <BrandBackground variant={scene.background} globe={GLOBE[scene.kind]} />
        <Graphic scene={scene} dur={dur} />
      </CardTransition>
      {/* Logo stays OUTSIDE the transition so it holds still like the footage watermark.
          Emblem only on light cards (the logo text is white), or always when the footage watermark has no text. */}
      <LogoSweep startFrame={scene.from} emblemOnly={LOGO_SWEEP.emblemOnly || scene.background === "light"} />
    </>
  );
};
