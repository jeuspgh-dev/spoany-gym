export interface KakaoLatLngInstance {
  getLat: () => number;
  getLng: () => number;
}

export interface KakaoMapInstance {
  setCenter: (latlng: KakaoLatLngInstance) => void;
  panTo: (latlng: KakaoLatLngInstance) => void;
  setLevel: (level: number) => void;
  getLevel: () => number;
  setBounds: (bounds: KakaoLatLngBoundsInstance, paddingTop?: number, paddingRight?: number, paddingBottom?: number, paddingLeft?: number) => void;
  setMapTypeId?: (mapTypeId: unknown) => void;
  relayout: () => void;
}

export interface KakaoLatLngBoundsInstance {
  extend: (latlng: KakaoLatLngInstance) => void;
}

export interface KakaoOverlayInstance {
  setMap: (map: KakaoMapInstance | null) => void;
}

export interface KakaoCircleInstance {
  setMap: (map: KakaoMapInstance | null) => void;
}

export interface KakaoNamespace {
  maps: {
    load: (cb: () => void) => void;
    LatLng: new (lat: number, lng: number) => KakaoLatLngInstance;
    LatLngBounds: new () => KakaoLatLngBoundsInstance;
    MapTypeId?: {
      ROADMAP: unknown;
      SKYVIEW: unknown;
      HYBRID: unknown;
    };
    Map: new (
      container: HTMLElement,
      options: { center: KakaoLatLngInstance; level?: number; mapTypeId?: unknown }
    ) => KakaoMapInstance;
    Marker: new (options: {
      position: KakaoLatLngInstance;
      map?: KakaoMapInstance;
      title?: string;
    }) => KakaoOverlayInstance;
    CustomOverlay: new (options: {
      position: KakaoLatLngInstance;
      content: string | HTMLElement;
      xAnchor?: number;
      yAnchor?: number;
      zIndex?: number;
      map?: KakaoMapInstance;
    }) => KakaoOverlayInstance;
    Circle: new (options: {
      center: KakaoLatLngInstance;
      radius: number;
      strokeWeight?: number;
      strokeColor?: string;
      strokeOpacity?: number;
      strokeStyle?: string;
      fillColor?: string;
      fillOpacity?: number;
      map?: KakaoMapInstance;
    }) => KakaoCircleInstance;
    ZoomControl: new () => unknown;
    ControlPosition: {
      RIGHT: unknown;
      TOPRIGHT: unknown;
    };
    event: {
      addListener: (
        target: unknown,
        type: string,
        handler: (mouseEvent: { latLng: KakaoLatLngInstance }) => void
      ) => void;
      removeListener?: (
        target: unknown,
        type: string,
        handler: (mouseEvent: { latLng: KakaoLatLngInstance }) => void
      ) => void;
    };
    services?: {
      Status: { OK: string };
      Places: new () => {
        keywordSearch: (
          query: string,
          cb: (
            result: Array<{
              place_name: string;
              address_name: string;
              road_address_name?: string;
              x: string;
              y: string;
            }>,
            status: string
          ) => void
        ) => void;
      };
      Geocoder: new () => {
        coord2RegionCode: (
          lng: number,
          lat: number,
          cb: (
            result: Array<{ region_type: string; address_name: string }>,
            status: string
          ) => void
        ) => void;
        addressSearch: (
          addr: string,
          cb: (
            result: Array<{ address_name: string; x: string; y: string }>,
            status: string
          ) => void
        ) => void;
      };
    };
  };
}

declare global {
  interface Window {
    kakao?: KakaoNamespace;
  }
}

export interface LocationPreset {
  label: string;
  subLabel: string;
  lat: number;
  lng: number;
  keywords: string[];
}

export const SEOUL_GYEONGGI_PRESETS: LocationPreset[] = [
  {
    label: '강남역',
    subLabel: '서울 강남구 강남역 2호선·신분당선',
    lat: 37.497942,
    lng: 127.027621,
    keywords: ['강남', '강남역', '테헤란로', '서초'],
  },
  {
    label: '역삼·선릉',
    subLabel: '서울 강남구 역삼역·선릉역 일대',
    lat: 37.502341,
    lng: 127.042212,
    keywords: ['역삼', '역삼역', '선릉', '선릉역'],
  },
  {
    label: '잠실·송파',
    subLabel: '서울 송파구 잠실역·방이 일대',
    lat: 37.513261,
    lng: 127.100133,
    keywords: ['잠실', '잠실역', '송파', '방이', '석촌'],
  },
  {
    label: '신촌·홍대',
    subLabel: '서울 마포·서대문 신촌역/홍대입구',
    lat: 37.556791,
    lng: 126.929642,
    keywords: ['신촌', '신촌역', '홍대', '홍대입구', '연세대', '마포'],
  },
  {
    label: '건대입구·성수',
    subLabel: '서울 광진·성동 건대입구역/성수역',
    lat: 37.542513,
    lng: 127.062814,
    keywords: ['건대', '건대입구', '건대입구역', '성수', '성수역', '광진'],
  },
  {
    label: '여의도·영등포',
    subLabel: '서울 영등포구 여의도역·IFC 일대',
    lat: 37.521624,
    lng: 126.924191,
    keywords: ['여의도', '여의도역', '영등포', '국회의사당'],
  },
  {
    label: '구로디지털단지',
    subLabel: '서울 구로·금천 구로디지털단지역',
    lat: 37.485266,
    lng: 126.901401,
    keywords: ['구로', '구디', '구로디지털단지', '가산'],
  },
  {
    label: '판교·정자',
    subLabel: '경기 성남시 분당구 판교역·알파돔',
    lat: 37.394761,
    lng: 127.111217,
    keywords: ['판교', '판교역', '분당', '정자', '정자역', '서현'],
  },
  {
    label: '오산시청',
    subLabel: '경기 오산시 오산시청·오산역 일대',
    lat: 37.149885,
    lng: 127.077281,
    keywords: ['오산', '오산시청', '오산역', '동탄'],
  },
  {
    label: '서울역·종로',
    subLabel: '서울 중구·종로 서울역/광화문 일대',
    lat: 37.560852,
    lng: 126.974681,
    keywords: ['서울역', '종로', '광화문', '을지로', '시청', '명동'],
  },
  {
    label: '사당·교대',
    subLabel: '서울 서초·동작 사당역·교대역',
    lat: 37.484732,
    lng: 126.998512,
    keywords: ['사당', '사당역', '교대', '교대역', '방배'],
  },
  {
    label: '수원역·광교',
    subLabel: '경기 수원시 수원역 일대',
    lat: 37.265973,
    lng: 127.000105,
    keywords: ['수원', '수원역', '광교', '영통'],
  },
];

let kakaoSdkPromise: Promise<'kakao' | 'leaflet'> | null = null;

export function getConfiguredKakaoAppKey(): string | null {
  const key = (import.meta.env.VITE_KAKAO_MAP_APP_KEY as string | undefined)?.trim();
  if (!key || key === 'MY_KAKAO_MAP_APP_KEY' || key.includes('발급받은')) {
    return null;
  }
  return key;
}

/**
 * Loads Kakao Maps JavaScript SDK v2 (same SDK as //dapi.kakao.com/v2/maps/sdk.js)
 * if a valid key is provided or already embedded; otherwise returns 'leaflet' for
 * the interactive WGS84 map fallback.
 */
export function loadMapProvider(): Promise<'kakao' | 'leaflet'> {
  if (typeof window === 'undefined') return Promise.resolve('leaflet');

  // If Kakao Maps SDK was directly embedded via script tag and already initialized
  if (window.kakao?.maps?.Map) {
    return Promise.resolve('kakao');
  }
  if (window.kakao?.maps?.load) {
    return new Promise((resolve) => {
      try {
        window.kakao!.maps.load(() => resolve('kakao'));
      } catch {
        resolve('leaflet');
      }
    });
  }

  const appKey = getConfiguredKakaoAppKey();
  if (!appKey) {
    return Promise.resolve('leaflet');
  }

  if (kakaoSdkPromise) return kakaoSdkPromise;

  kakaoSdkPromise = new Promise((resolve) => {
    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[data-kakao-maps-sdk="true"]'
    );
    if (existingScript && window.kakao?.maps?.load) {
      window.kakao.maps.load(() => resolve('kakao'));
      return;
    }

    const timeout = window.setTimeout(() => {
      resolve('leaflet');
    }, 4500);

    const script = document.createElement('script');
    script.dataset.kakaoMapsSdk = 'true';
    script.async = true;
    script.src = `https://dapi.kakao.com/v2/maps/sdk.js?appkey=${encodeURIComponent(
      appKey
    )}&libraries=services&autoload=false`;

    script.onload = () => {
      window.clearTimeout(timeout);
      if (window.kakao?.maps?.load) {
        try {
          window.kakao.maps.load(() => resolve('kakao'));
        } catch {
          resolve('leaflet');
        }
      } else {
        resolve('leaflet');
      }
    };

    script.onerror = () => {
      window.clearTimeout(timeout);
      resolve('leaflet');
    };

    document.head.appendChild(script);
  });

  return kakaoSdkPromise;
}

export async function geocodeLocationQuery(
  query: string
): Promise<{ lat: number; lng: number; label: string } | null> {
  const trimmed = query.trim();
  if (!trimmed) return null;

  // 1. If Kakao Places/Geocoder is active, use official Kakao keyword/address search first
  if (window.kakao?.maps?.services) {
    const services = window.kakao.maps.services;
    const kakaoResult = await new Promise<{ lat: number; lng: number; label: string } | null>(
      (resolve) => {
        try {
          const places = new services.Places();
          places.keywordSearch(trimmed, (data, status) => {
            if (status === services.Status.OK && data.length > 0) {
              const first = data[0];
              resolve({
                lat: parseFloat(first.y),
                lng: parseFloat(first.x),
                label: first.place_name || first.road_address_name || first.address_name,
              });
              return;
            }
            const geocoder = new services.Geocoder();
            geocoder.addressSearch(trimmed, (addrData, addrStatus) => {
              if (addrStatus === services.Status.OK && addrData.length > 0) {
                resolve({
                  lat: parseFloat(addrData[0].y),
                  lng: parseFloat(addrData[0].x),
                  label: addrData[0].address_name,
                });
              } else {
                resolve(null);
              }
            });
          });
        } catch {
          resolve(null);
        }
      }
    );
    if (kakaoResult) return kakaoResult;
  }

  // 2. Check curated Korean station/district presets for instant exact matching
  const lower = trimmed.toLowerCase();
  const presetMatch = SEOUL_GYEONGGI_PRESETS.find(
    (p) =>
      p.label.toLowerCase().includes(lower) ||
      p.keywords.some((kw) => lower.includes(kw.toLowerCase()) || kw.toLowerCase().includes(lower))
  );
  if (presetMatch) {
    return {
      lat: presetMatch.lat,
      lng: presetMatch.lng,
      label: presetMatch.subLabel,
    };
  }

  // 3. Query OpenStreetMap Nominatim for any Korean address/station/landmark
  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&countrycodes=kr&accept-language=ko&limit=1&q=${encodeURIComponent(
      trimmed
    )}`;
    const res = await fetch(url);
    if (res.ok) {
      const items = (await res.json()) as Array<{
        lat: string;
        lon: string;
        display_name: string;
      }>;
      if (items.length > 0) {
        const shortLabel = items[0].display_name.split(',').slice(0, 3).join(' ').trim();
        return {
          lat: parseFloat(items[0].lat),
          lng: parseFloat(items[0].lon),
          label: shortLabel || trimmed,
        };
      }
    }
  } catch (err) {
    console.debug('Nominatim geocoding unavailable', err);
  }

  return null;
}

export async function reverseGeocodeCoords(lat: number, lng: number): Promise<string> {
  // 1. Official Kakao Geocoder if available
  if (window.kakao?.maps?.services) {
    const services = window.kakao.maps.services;
    const kakaoAddr = await new Promise<string | null>((resolve) => {
      try {
        const geocoder = new services.Geocoder();
        geocoder.coord2RegionCode(lng, lat, (result, status) => {
          if (status === services.Status.OK && result.length > 0) {
            const admin = result.find((r) => r.region_type === 'H') || result[0];
            resolve(admin.address_name);
          } else {
            resolve(null);
          }
        });
      } catch {
        resolve(null);
      }
    });
    if (kakaoAddr) return kakaoAddr;
  }

  // 2. OpenStreetMap Nominatim reverse geocoding
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&accept-language=ko&lat=${lat}&lon=${lng}`
    );
    if (res.ok) {
      const data = (await res.json()) as {
        address?: {
          city?: string;
          borough?: string;
          suburb?: string;
          quarter?: string;
          road?: string;
        };
      };
      const parts = [
        data.address?.city,
        data.address?.borough,
        data.address?.suburb || data.address?.quarter,
        data.address?.road,
      ].filter(Boolean);
      if (parts.length > 0) return parts.join(' ');
    }
  } catch (err) {
    console.debug('Reverse geocoding fallback', err);
  }

  return `위도 ${lat.toFixed(4)}, 경도 ${lng.toFixed(4)}`;
}
