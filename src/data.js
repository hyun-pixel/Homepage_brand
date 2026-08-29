import apexImage from '../assets/products/apex/fx-c01-apex-final.webp'
import gravelImage from '../assets/products/collection/fx-r02-gravel.webp'
import stintImage from '../assets/products/collection/fx-e03-stint.webp'
import grandlineImage from '../assets/products/collection/fx-g04-grandline.webp'
import vortexImage from '../assets/products/collection/fx-a05-vortex.webp'
import midnightImage from '../assets/products/collection/fx-n06-midnight.webp'
import ignitionImage from '../assets/cinematic-scroll/scene-01-ignition.webp'
import velocityImage from '../assets/cinematic-scroll/scene-02-velocity.webp'
import brakingImage from '../assets/cinematic-scroll/scene-03-braking.webp'

export const heroScenes = {
  ignition: ignitionImage,
  velocity: velocityImage,
  braking: brakingImage,
  apex: apexImage,
}

export const straps = [
  { id: 'fkm', name: 'FKM 러버', detail: '고온과 습기에 강한 서킷 중심 스트랩' },
  { id: 'titanium', name: '티타늄 브레이슬릿', detail: '가볍고 단단한 데일리 메탈 옵션' },
  { id: 'alcantara', name: '알칸타라', detail: '레이싱 콕핏의 촉감을 살린 옵션' },
]

export const products = [
  {
    code: 'FX-C01',
    name: 'APEX',
    discipline: 'CIRCUIT',
    color: '레이싱 레드',
    price: 3280000,
    description: '코너의 정점을 겨냥한 정밀한 서킷 크로노그래프',
    image: apexImage,
    objectPosition: '50% 48%',
  },
  {
    code: 'FX-R02',
    name: 'GRAVEL',
    discipline: 'RALLY',
    color: '시그널 옐로',
    price: 3680000,
    description: '거친 노면과 충격의 리듬을 담은 랠리 타임피스',
    image: gravelImage,
    objectPosition: '50% 47%',
  },
  {
    code: 'FX-E03',
    name: 'STINT',
    discipline: 'ENDURANCE',
    color: '일렉트릭 블루',
    price: 4280000,
    description: '긴 레이스의 집중력과 지속성을 설계한 크로노그래프',
    image: stintImage,
    objectPosition: '50% 47%',
  },
  {
    code: 'FX-G04',
    name: 'GRANDLINE',
    discipline: 'GRAND TOURING',
    color: '아이스 실버',
    price: 4880000,
    description: '장거리 속도와 일상 착용의 균형을 갖춘 GT 모델',
    image: grandlineImage,
    objectPosition: '50% 47%',
  },
  {
    code: 'FX-A05',
    name: 'VORTEX',
    discipline: 'AERO',
    color: '터보 그린',
    price: 5480000,
    description: '공기 흐름과 경량 구조를 시각화한 에어로 모델',
    image: vortexImage,
    objectPosition: '50% 47%',
  },
  {
    code: 'FX-N06',
    name: 'MIDNIGHT',
    discipline: 'NIGHT RACE',
    color: '브레이크 오렌지',
    price: 6280000,
    description: '야간 서킷의 열기와 대비를 담은 최상위 한정판',
    image: midnightImage,
    objectPosition: '50% 47%',
    limited: 'LIMITED 99',
  },
]

export const craftFragments = [
  { title: '부분 오픈워크', image: apexImage, position: '48% 40%', speed: -18 },
  { title: '에어로 베젤', image: gravelImage, position: '52% 36%', speed: 26 },
  { title: '보호형 푸셔', image: stintImage, position: '72% 48%', speed: -30 },
  { title: '전용 로터', image: grandlineImage, position: '46% 58%', speed: 22 },
  { title: '브리지 마감', image: vortexImage, position: '52% 50%', speed: -24 },
  { title: '스트랩 체결부', image: midnightImage, position: '32% 64%', speed: 28 },
]

export const makerNotes = [
  {
    material: 'GRADE 5 TITANIUM',
    method: '미세 입자 브러싱과 모서리 폴리싱을 교차 적용',
    value: '단단한 인상은 유지하고 손목 위 무게는 줄였습니다.',
  },
  {
    material: 'FORGED CARBON',
    method: '불규칙한 카본 결을 케이스 외골격에 압축 성형',
    value: '모든 케이스에 서로 다른 표면 패턴이 생깁니다.',
  },
  {
    material: 'AERO SHROUD',
    method: '베젤과 푸셔 사이의 공기 통로를 하나의 구조로 설계',
    value: '시각적 속도감과 조작부 보호를 동시에 확보했습니다.',
  },
  {
    material: 'SKELETON ROTOR',
    method: '관성 균형을 유지하며 로터의 불필요한 질량을 절삭',
    value: '움직임이 드러나고 와인딩 반응은 빠르게 유지됩니다.',
  },
  {
    material: 'HAND FINISH',
    method: '브리지 모서리와 노출면을 단계별로 수작업 마감',
    value: '빛의 각도마다 구조가 선명하게 구분됩니다.',
  },
  {
    material: 'TRI-STRAP SYSTEM',
    method: '공구 없이 교체되는 공통 체결 구조를 적용',
    value: '서킷, 비즈니스, 주말 착용을 한 케이스로 전환합니다.',
  },
]

export const experienceItems = [
  {
    id: 'movement',
    title: '무브먼트 마감',
    copy: '부분 오픈워크 사이로 전용 로터와 브리지의 깊이를 보여 줍니다.',
    image: apexImage,
    position: '46% 49%',
    hotspot: { x: 52, y: 44 },
  },
  {
    id: 'material',
    title: '티타늄과 카본 가공',
    copy: '차가운 금속과 불규칙한 카본 결을 하나의 외골격으로 결합합니다.',
    image: grandlineImage,
    position: '50% 46%',
    hotspot: { x: 34, y: 39 },
  },
  {
    id: 'testing',
    title: '레이스 환경 테스트',
    copy: '진동, 열, 급격한 움직임을 가정한 반복 검수 과정을 설계했습니다.',
    image: brakingImage,
    position: '52% 54%',
    hotspot: { x: 69, y: 55 },
  },
  {
    id: 'straps',
    title: '스트랩 커스터마이징',
    copy: 'FKM 러버, 티타늄, 알칸타라를 하나의 퀵 릴리스 구조로 바꿉니다.',
    image: vortexImage,
    position: '39% 58%',
    hotspot: { x: 33, y: 70 },
  },
]

export const formatPrice = (value) => `${new Intl.NumberFormat('ko-KR').format(value)}원`
