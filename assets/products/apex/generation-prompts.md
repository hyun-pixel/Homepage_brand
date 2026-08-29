# FX-C01 APEX 이미지 생성 기록

## 생성 방식

- 도구: Codex 기본 제공 ImageGen
- 유형: `product-mockup`
- 생성일: `2026-08-29`
- 외부 API 키: 사용하지 않음
- 유료 Runway 크레딧: 사용하지 않음
- 상태: `B / AERO SHROUD` 사용자 승인 완료
- 최종 제품 자산: `fx-c01-apex-final.png`

승인된 로고 PNG를 참조 이미지로 전달하려 했으나 로컬 파일 읽기 권한 문제로 참조 전달이 실패했다. 제품 렌더에는 단순한 `FX` 표식을 생성하고, 최종 홈페이지에서는 승인된 벡터 로고를 별도 레이어로 정확하게 합성한다.

## A / CIRCUIT SKELETON

```text
Use case: product-mockup
Asset type: premium ecommerce hero product image, concept A for the FLOWAX WATCHBOX website
Primary request: create an original fictional luxury automatic chronograph wristwatch named FX-C01 APEX, designed from scratch for a new independent watch brand.
Scene/backdrop: deep black to graphite seamless studio backdrop, no props, no vehicle, no scenery.
Subject: one complete wristwatch only, centered in a dramatic front three-quarter view, crown on the right, strap visible above and below. Grade 5 dark titanium case with forged-carbon structural wings, 41.5 mm proportions, aerodynamic layered case, two subtle side air ducts, sapphire crystal, partial openworked dial revealing a plausible mechanical chronograph movement, three well-aligned subdials, brushed silver indices and hands, thin racing-red chapter ring and chronograph hand, one restrained brake-heat-orange intersection detail, black FKM rubber strap with a fine technical texture. At 12 o'clock, a small original interlocking geometric FX monogram made from silver angular strokes with a tiny orange cut at the intersection.
Style/medium: ultra-photorealistic high-end watch campaign photography, physically plausible precision machining, clean luxury product rendering that looks like a real studio photograph.
Composition/framing: wide landscape composition suitable for a dark website hero, watch occupies about 64 percent of the frame, slight low angle, crisp silhouette, generous dark negative space around the watch, entire case and strap edges visible.
Lighting/mood: controlled hard rim light from upper left, narrow softbox reflection across sapphire, subtle red edge light from lower right, deep blacks, high micro-contrast, premium and fast but not flashy.
Color palette: graphite, black, brushed silver, restrained racing red, tiny orange accent.
Materials/textures: finely brushed titanium, dry forged carbon grain, clean sapphire reflections, realistic rubber, precise screws and bevels.
Text (verbatim): only the tiny letters "FX" once on the dial; no other text.
Constraints: original fictional watch only; one watch; credible chronograph mechanics; exact circular dial; symmetrical aligned subdials; no human; no wrist; no box; no watermark; no extra logo; no resemblance to an existing watch or automotive brand; no readable microprinting except FX; no text in the background.
Avoid: existing luxury watch design signatures, automotive brand cues, exposed tourbillon, floating parts, warped case, duplicate crowns, extra pushers, malformed hands, melted metal, excessive red, excessive glow, fake lens flare, clutter.
```

## B / AERO SHROUD

```text
Use case: product-mockup
Asset type: premium ecommerce hero product image, concept B for the FLOWAX WATCHBOX website
Input images: Image 1 is the previous FX-C01 APEX concept A and is a product-family reference only. Create a distinct alternative industrial design, not a small edit.
Primary request: create concept B of the same original fictional luxury automatic chronograph wristwatch, FX-C01 APEX, with a stronger aerodynamic exoskeleton and a more restrained dial.
Scene/backdrop: the same deep black to graphite seamless studio world, no props, no vehicle, no scenery.
Subject: one complete wristwatch only. Preserve the dark titanium, forged-carbon, 41.5 mm scale, three-subdial chronograph identity, black FKM strap, racing-red accents, and tiny orange FX detail. Change the design to a sculpted tonneau-round hybrid case with an integrated forged-carbon outer exoskeleton, pronounced but elegant side air channels, sharper protected pushers, and a mostly closed vertically brushed anthracite dial. Use a narrow partial-openwork arc from 7 to 11 o'clock revealing plausible movement parts rather than a fully skeletonized center. Keep three precise recessed subdials, applied brushed-silver indices, broad skeletonized hands, thin red perimeter track, red central chronograph hand, and a small original interlocking geometric FX monogram at 12 o'clock.
Style/medium: ultra-photorealistic high-end watch campaign photography, physically plausible machining and assembly, clean luxury product rendering that looks like a real studio photograph.
Composition/framing: wide landscape composition, dramatic front three-quarter view rotated slightly to reveal the right-side air channel and pushers, watch occupies about 64 percent of the frame, complete silhouette with strap visible, generous dark negative space.
Lighting/mood: cooler overhead strip light tracing the titanium and carbon exoskeleton, subtle red reflected light below the right flank, deep black shadows, premium technical mood.
Color palette: graphite, anthracite, dry forged carbon, brushed silver, restrained racing red, tiny orange accent.
Materials/textures: satin titanium, dry carbon weave, radial and vertical brushed dial finishes, clean sapphire reflections, realistic FKM rubber, crisp screws and bevels.
Text (verbatim): only the tiny letters "FX" once on the dial; no other text.
Constraints: original fictional watch only; one watch; credible chronograph mechanics; exact circular dial opening; aligned subdials; no human; no wrist; no box; no watermark; no extra logo; no resemblance to an existing watch or automotive brand; no readable microprinting except FX; no text in the background.
Avoid: copying concept A's full skeleton center, existing luxury watch signatures, automotive brand cues, exposed tourbillon, floating parts, warped case, duplicate crowns, extra pushers, malformed hands, melted metal, excessive red, excessive glow, fake lens flare, clutter.
```

## 출력 파일

- `fx-c01-apex-concept-a.png`: A안 원본
- `fx-c01-apex-concept-b.png`: B안 원본
- `fx-c01-apex-comparison.png`: 선택용 비교 보드
