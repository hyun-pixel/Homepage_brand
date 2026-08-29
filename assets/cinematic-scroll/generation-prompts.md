# FLOWAX 시네마틱 스크롤 장면 생성 기록

## 생성 방식

- 도구: Codex 기본 제공 ImageGen
- 유형: `ads-marketing`
- 생성일: `2026-08-30`
- 외부 API 키: 사용하지 않음
- Runway 크레딧: 사용하지 않음
- 구현 방식: 장면 이미지 3개를 React 스크롤 진행률에 연결
- 상태: 사용자 스토리보드 승인 전

장면 1을 차량 기준 이미지로 생성했다. 장면 2는 장면 1을 참조하고, 장면 3은 장면 1과 장면 2를 함께 참조해 차량 형태를 유지했다. 마지막 전환에는 생성된 시계가 아니라 승인된 `fx-c01-apex-final.png` 원본을 사용한다.

## 장면 1 / IGNITION

```text
Use case: ads-marketing
Asset type: opening keyframe for a premium watch brand landing-page cinematic scroll
Primary request: create the first frame of an original fictional night-racing sequence for FLOWAX WATCHBOX, showing ignition and launch preparation of a completely fictional open-wheel single-seat race car.
Scene/backdrop: a dark modern pit-lane exit at night, cool white overhead garage lights fading into a black circuit, low mist and subtle heat haze, slightly reflective dry asphalt, no crowd, no visible real venue signage.
Subject: one original open-wheel single-seat racing car, designed from scratch and not based on a real championship car. Matte graphite carbon-fiber monocoque, low broad front wing with distinctive split triangular endplates, compact angular sidepods with two horizontal cooling slots, black halo safety structure, exposed slick tires, dark metallic suspension, thin brake-heat-orange pinstripe running from the nose along the sidepods, orange inner wheel-rim detail, driver visible only as a dark helmet silhouette. The car is just beginning to roll from stillness, front wheels nearly straight, small heat shimmer behind it.
Style/medium: ultra-photorealistic cinematic automotive campaign photography, physically credible race-car engineering, high-end commercial color grading, realistic optics and material texture.
Composition/framing: very wide landscape frame intended for a 16:9 full-screen website, low camera at front three-quarter height, car centered slightly left but its cockpit and nose remain inside the central vertical safe area for a later 9:16 crop, entire car silhouette visible, usable dark negative space in the lower-right for interface copy.
Lighting/mood: controlled cool-white pit lights above, restrained orange reflection under the car, deep blacks, tense silence before acceleration, crisp carbon highlights with no excessive glow.
Color palette: black, graphite, cool steel, restrained brake-heat orange.
Materials/textures: dry carbon fiber, satin composite bodywork, realistic slick rubber, brushed metal suspension, subtle asphalt grain and atmospheric haze.
Text: no text.
Constraints: one car only; original fictional design; consistent clear body geometry for use as a reference in later scenes; realistic open-wheel proportions; no brand logos; no sponsor marks; no race number; no watermark; no recognizable real team livery; no existing circuit identity.
Avoid: Formula 1 branding, real automaker design cues, extra cars, duplicate wheels, enclosed cockpit, road-car headlights, sci-fi vehicle, cyberpunk neon, excessive sparks, heavy rain, distorted tires, warped suspension, motion-smearing the car body, text, watermark.
```

## 장면 2 / VELOCITY

```text
Use case: ads-marketing
Asset type: middle keyframe for a premium watch brand landing-page cinematic scroll
Input images: the included recent image is the exact vehicle identity reference for Scene 1. Preserve the same fictional car: matte graphite carbon-fiber monocoque, long rounded nose, low split triangular front-wing endplates, compact angular sidepods with two horizontal cooling slots, black halo, exposed slick tires, dark suspension, thin orange pinstripe, and orange wheel-rim detail. Do not redesign the vehicle.
Primary request: create Scene 2 of the same FLOWAX night-racing sequence, showing this exact car at maximum speed through a sweeping high-speed corner on a fictional circuit.
Scene/backdrop: dark night circuit with cool white track lights, low safety barriers without signage, subtle mist, a faint graphite city glow far beyond the track, slightly reflective dry racing line, no crowd and no identifiable venue.
Subject: the same single open-wheel car from Scene 1, loaded into a fast right-hand corner, suspension compressed slightly, front wheels turned only a few degrees, subtle tire deformation, thin orange reflection below the sidepod. Keep the car body and cockpit sharply recognizable while the wheels and background communicate speed.
Style/medium: ultra-photorealistic cinematic motorsport campaign photography, physically credible high-speed dynamics, premium commercial color grade.
Composition/framing: very wide 16:9-style landscape frame, low trackside camera in a side-front tracking angle, car centered slightly left with cockpit and nose inside the central vertical safe area for later 9:16 crop, room in the lower-right for interface copy, background light streaks flow horizontally behind the car.
Lighting/mood: cold track lighting glances across the graphite carbon, restrained orange underbody reflection and brake warmth, deep contrast, high energy and precision.
Color palette: black, graphite, cool steel, white track lights, restrained brake-heat orange.
Materials/textures: dry carbon fiber, satin composite, realistic slick rubber, brushed suspension metal, asphalt grain, subtle atmospheric haze.
Text: no text.
Constraints: same exact fictional car identity as the reference; one car only; car geometry remains crisp; realistic cornering physics; no logos; no sponsors; no race number; no watermark; no real team livery; no existing circuit identity.
Avoid: redesigning the nose or sidepods, Formula 1 branding, real automaker cues, extra cars, duplicate wheels, enclosed cockpit, road-car lights, sci-fi vehicle, cyberpunk neon, excessive sparks, heavy rain, warped suspension, smearing the car body, text, watermark.
```

## 장면 3 / BRAKING

```text
Use case: ads-marketing
Asset type: closing keyframe for a premium watch brand landing-page cinematic scroll
Input images: the included recent images are Scene 1 and Scene 2 vehicle identity references. Preserve the exact same fictional matte-graphite open-wheel car, including its long rounded nose, split triangular front-wing endplates, compact sidepods with two horizontal cooling slots, black halo, exposed slick tires, carbon texture, thin orange pinstripe, and orange rim detail.
Primary request: create Scene 3 of the same sequence at the instant of maximum braking, designed for a circular match transition from the glowing front brake disc into the round FX-C01 APEX watch dial.
Scene/backdrop: a dark fictional night circuit braking zone, cool white safety lights and barriers without signage, subtle track haze, slightly reflective dry asphalt, no crowd and no identifiable venue.
Subject: close tracking view of the same car under heavy straight-line braking. The right-front wheel and its physically plausible ventilated carbon brake disc dominate the central safe area. The disc is clearly visible through an open dark wheel rim, perfectly circular in perspective or nearly front-on, glowing deep brake orange around its outer ring with a darker graphite hub. Show enough of the same nose, front wing, suspension, cockpit and orange pinstripe behind it to confirm vehicle identity. The tire has subtle motion blur while the disc ventilation and hub remain readable. Only a few tiny braking sparks near the floor, not a shower.
Style/medium: ultra-photorealistic cinematic motorsport macro photography, physically credible braking heat and race-car engineering, premium commercial color grade.
Composition/framing: very wide 16:9-style landscape frame, extreme low close-up from the right-front side, brake disc centered and occupying roughly 38 percent of frame height, disc remains fully inside the central vertical safe area for later 9:16 crop, car body trails into darkness, usable dark area in the lower-right for interface copy.
Lighting/mood: cold white rim light on suspension and carbon, concentrated orange thermal glow from the brake disc, deep blacks, controlled intensity immediately before silence.
Color palette: near black, graphite, cool steel, concentrated brake-heat orange.
Materials/textures: carbon fiber, satin composite, realistic slick rubber, vented brake rotor, brushed hub metal, asphalt grain, subtle haze.
Text: no text.
Constraints: same exact fictional car as references; one visible car only; mechanically plausible open-wheel front brake assembly; one dominant circular disc; no logos; no sponsors; no race number; no watermark; no real team livery or circuit identity.
Avoid: redesigning the car, Formula 1 branding, real automaker cues, multiple glowing discs, detached wheel, impossible transparent tire, molten brake rotor, excessive sparks, fire, cyberpunk neon, sci-fi machinery, distorted wheel circle, malformed suspension, text, watermark.
```

## 출력 파일

- `scene-01-ignition.png`
- `scene-02-velocity.png`
- `scene-03-braking.png`
- `flowax-cinematic-storyboard.png`
