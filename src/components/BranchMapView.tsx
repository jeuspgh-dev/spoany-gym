import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Branch } from '../types';
import {
  KakaoCircleInstance,
  KakaoMapInstance,
  KakaoOverlayInstance,
  loadMapProvider,
} from '../utils/kakaoMapLoader';
import {
  Plus,
  Minus,
  Crosshair,
  Maximize2,
  MousePointerClick,
  Satellite,
  Map as MapIcon,
} from 'lucide-react';

export interface UserLocationState {
  lat: number;
  lng: number;
  label: string;
  source: 'gps' | 'search' | 'map-click' | 'preset';
}

type MapStyleMode = 'satellite' | 'street';

interface BranchMapViewProps {
  branches: Branch[];
  selectedBranch: Branch;
  userLocation: UserLocationState | null;
  onlyWithin3km: boolean;
  pickLocationMode: boolean;
  onTogglePickMode: () => void;
  onSelectBranch: (branch: Branch) => void;
  onMapPickUserLocation: (lat: number, lng: number) => void;
  onRecenterToUser: () => void;
}

const getCrowdPinStyle = (level: Branch['crowdLevel']) => {
  switch (level) {
    case 'low':
      return { bg: '#34D399', text: '#052E16', label: '여유' };
    case 'medium':
      return { bg: '#FBBF24', text: '#451A03', label: '보통' };
    case 'high':
      return { bg: '#E50914', text: '#FFFFFF', label: '혼잡' };
  }
};

export const BranchMapView: React.FC<BranchMapViewProps> = ({
  branches,
  selectedBranch,
  userLocation,
  onlyWithin3km,
  pickLocationMode,
  onTogglePickMode,
  onSelectBranch,
  onMapPickUserLocation,
  onRecenterToUser,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [provider, setProvider] = useState<'loading' | 'kakao' | 'leaflet'>('loading');
  // Default to crisp satellite imagery instead of dark background
  const [mapStyle, setMapStyle] = useState<MapStyleMode>('satellite');

  const onSelectBranchRef = useRef(onSelectBranch);
  const onPickLocationRef = useRef(onMapPickUserLocation);
  const pickModeRef = useRef(pickLocationMode);
  onSelectBranchRef.current = onSelectBranch;
  onPickLocationRef.current = onMapPickUserLocation;
  pickModeRef.current = pickLocationMode;

  // Leaflet refs
  const leafletMapRef = useRef<L.Map | null>(null);
  const leafletTileGroupRef = useRef<L.LayerGroup | null>(null);
  const leafletMarkerGroupRef = useRef<L.LayerGroup | null>(null);

  // Kakao refs
  const kakaoMapRef = useRef<KakaoMapInstance | null>(null);
  const kakaoOverlaysRef = useRef<KakaoOverlayInstance[]>([]);
  const kakaoCircleRef = useRef<KakaoCircleInstance | null>(null);

  // 1. Detect available map provider (Kakao Maps SDK v2 or Leaflet real-coordinate map)
  useEffect(() => {
    let mounted = true;
    loadMapProvider().then((resolved) => {
      if (mounted) setProvider(resolved);
    });
    return () => {
      mounted = false;
    };
  }, []);

  // 2A. Initialize Kakao Maps SDK v2
  useEffect(() => {
    if (provider !== 'kakao' || !containerRef.current || !window.kakao?.maps) return;

    const kakao = window.kakao;
    const initialCenter = userLocation
      ? new kakao.maps.LatLng(userLocation.lat, userLocation.lng)
      : new kakao.maps.LatLng(selectedBranch.lat, selectedBranch.lng);

    const map = new kakao.maps.Map(containerRef.current, {
      center: initialCenter,
      level: 6,
      mapTypeId: kakao.maps.MapTypeId?.HYBRID,
    });
    kakaoMapRef.current = map;

    kakao.maps.event.addListener(map, 'click', (mouseEvent) => {
      if (!pickModeRef.current) return;
      const lat = mouseEvent.latLng.getLat();
      const lng = mouseEvent.latLng.getLng();
      onPickLocationRef.current(lat, lng);
    });

    const handleResize = () => map.relayout();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      kakaoOverlaysRef.current.forEach((o) => o.setMap(null));
      kakaoOverlaysRef.current = [];
      kakaoCircleRef.current?.setMap(null);
      kakaoCircleRef.current = null;
      kakaoMapRef.current = null;
    };
  }, [provider]);

  // Sync Kakao Map Type (Hybrid Satellite vs Roadmap)
  useEffect(() => {
    if (provider !== 'kakao' || !kakaoMapRef.current || !window.kakao?.maps?.MapTypeId) return;
    const { MapTypeId } = window.kakao.maps;
    kakaoMapRef.current.setMapTypeId?.(
      mapStyle === 'satellite' ? MapTypeId.HYBRID : MapTypeId.ROADMAP
    );
  }, [provider, mapStyle]);

  // 2B. Render markers, user location pin & 3km circle on Kakao Maps
  useEffect(() => {
    if (provider !== 'kakao' || !kakaoMapRef.current || !window.kakao?.maps) return;
    const kakao = window.kakao;
    const map = kakaoMapRef.current;

    kakaoOverlaysRef.current.forEach((o) => o.setMap(null));
    kakaoOverlaysRef.current = [];
    kakaoCircleRef.current?.setMap(null);
    kakaoCircleRef.current = null;

    branches.forEach((branch) => {
      const isSelected = branch.id === selectedBranch.id;
      const style = getCrowdPinStyle(branch.crowdLevel);
      const el = document.createElement('button');
      el.type = 'button';
      el.className = `px-2.5 py-1.5 rounded-xl font-bold text-[11px] shadow-xl border transition-transform cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
        isSelected ? 'scale-110 ring-2 ring-white' : 'hover:scale-105'
      }`;
      el.style.backgroundColor = isSelected ? '#E50914' : '#18181D';
      el.style.color = '#FFFFFF';
      el.style.borderColor = isSelected ? '#FFFFFF' : style.bg;

      const dot = document.createElement('span');
      dot.className = 'w-2.5 h-2.5 rounded-full shrink-0';
      dot.style.backgroundColor = style.bg;
      el.appendChild(dot);

      const nameSpan = document.createElement('span');
      nameSpan.textContent = branch.name.replace(' (24H)', '');
      el.appendChild(nameSpan);

      if (branch.distanceKm !== undefined) {
        const distSpan = document.createElement('span');
        distSpan.className = 'text-[10px] opacity-85';
        distSpan.textContent =
          branch.distanceKm < 1
            ? `${Math.round(branch.distanceKm * 1000)}m`
            : `${branch.distanceKm.toFixed(1)}km`;
        el.appendChild(distSpan);
      }

      el.onclick = (e) => {
        e.stopPropagation();
        onSelectBranchRef.current(branch);
      };

      const overlay = new kakao.maps.CustomOverlay({
        position: new kakao.maps.LatLng(branch.lat, branch.lng),
        content: el,
        yAnchor: 1.15,
        zIndex: isSelected ? 40 : 15,
        map,
      });
      kakaoOverlaysRef.current.push(overlay);
    });

    if (userLocation) {
      const userPos = new kakao.maps.LatLng(userLocation.lat, userLocation.lng);

      const userEl = document.createElement('div');
      userEl.className =
        'px-2.5 py-1 rounded-full bg-[#2563EB] text-white text-[11px] font-black shadow-2xl border-2 border-white flex items-center gap-1 whitespace-nowrap';
      userEl.textContent = '내 위치';

      const userOverlay = new kakao.maps.CustomOverlay({
        position: userPos,
        content: userEl,
        yAnchor: 0.5,
        zIndex: 50,
        map,
      });
      kakaoOverlaysRef.current.push(userOverlay);

      const circle = new kakao.maps.Circle({
        center: userPos,
        radius: 3000,
        strokeWeight: 2,
        strokeColor: '#F59E0B',
        strokeOpacity: onlyWithin3km ? 0.9 : 0.55,
        strokeStyle: 'dashed',
        fillColor: '#F59E0B',
        fillOpacity: onlyWithin3km ? 0.14 : 0.06,
        map,
      });
      kakaoCircleRef.current = circle;
    }
  }, [provider, branches, selectedBranch, userLocation, onlyWithin3km]);

  useEffect(() => {
    if (provider !== 'kakao' || !kakaoMapRef.current || !window.kakao?.maps) return;
    const kakao = window.kakao;
    kakaoMapRef.current.panTo(new kakao.maps.LatLng(selectedBranch.lat, selectedBranch.lng));
  }, [provider, selectedBranch.id]);

  // 3A. Initialize Leaflet real WGS84 interactive map
  useEffect(() => {
    if (provider !== 'leaflet' || !containerRef.current) return;

    const initialLat = userLocation?.lat ?? selectedBranch.lat;
    const initialLng = userLocation?.lng ?? selectedBranch.lng;

    const map = L.map(containerRef.current, {
      center: [initialLat, initialLng],
      zoom: userLocation ? 13 : 12,
      zoomControl: false,
      attributionControl: false,
    });

    const tileGroup = L.layerGroup().addTo(map);
    const markerGroup = L.layerGroup().addTo(map);

    map.on('click', (e: L.LeafletMouseEvent) => {
      if (!pickModeRef.current) return;
      onPickLocationRef.current(e.latlng.lat, e.latlng.lng);
    });

    leafletMapRef.current = map;
    leafletTileGroupRef.current = tileGroup;
    leafletMarkerGroupRef.current = markerGroup;

    const resizeTimer = window.setTimeout(() => {
      map.invalidateSize();
    }, 150);

    return () => {
      window.clearTimeout(resizeTimer);
      map.remove();
      leafletMapRef.current = null;
      leafletTileGroupRef.current = null;
      leafletMarkerGroupRef.current = null;
    };
  }, [provider]);

  // 3B. Switch Leaflet Tile Layer between High-Res Satellite Photography & Bright Street Map
  useEffect(() => {
    if (provider !== 'leaflet' || !leafletTileGroupRef.current) return;
    const tileGroup = leafletTileGroupRef.current;
    tileGroup.clearLayers();

    if (mapStyle === 'satellite') {
      // High-resolution satellite photography (Esri World Imagery)
      L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        { maxZoom: 19 }
      ).addTo(tileGroup);

      // Transparent road & landmark labels overlay so Korean streets/districts remain readable on satellite
      L.tileLayer(
        'https://{s}.basemaps.cartocdn.com/rastertiles/voyager_only_labels/{z}/{x}/{y}{r}.png',
        { maxZoom: 19, opacity: 0.92 }
      ).addTo(tileGroup);
    } else {
      // Bright OpenStreetMap / CartoDB Voyager street map
      L.tileLayer(
        'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
        { maxZoom: 19 }
      ).addTo(tileGroup);
    }
  }, [provider, mapStyle]);

  // 3C. Render Leaflet real-coordinate pins, user GPS pin, 3km circle & route line
  useEffect(() => {
    if (provider !== 'leaflet' || !leafletMapRef.current || !leafletMarkerGroupRef.current) return;

    const markerGroup = leafletMarkerGroupRef.current;
    markerGroup.clearLayers();

    if (userLocation) {
      L.circle([userLocation.lat, userLocation.lng], {
        radius: 3000,
        color: '#FBBF24',
        weight: 2.5,
        dashArray: '6 6',
        fillColor: '#F59E0B',
        fillOpacity: onlyWithin3km ? 0.16 : 0.07,
        interactive: false,
      }).addTo(markerGroup);

      L.polyline(
        [
          [userLocation.lat, userLocation.lng],
          [selectedBranch.lat, selectedBranch.lng],
        ],
        {
          color: '#38BDF8',
          weight: 3,
          dashArray: '6 7',
          opacity: 0.95,
          interactive: false,
        }
      ).addTo(markerGroup);

      const userIcon = L.divIcon({
        className: 'spoany-user-pin',
        iconSize: [78, 30],
        iconAnchor: [39, 15],
        html: `<div style="display:flex;align-items:center;justify-content:center;gap:4px;background:#2563EB;color:#FFFFFF;font-weight:900;font-size:11px;padding:4px 10px;border-radius:9999px;border:2px solid #FFFFFF;box-shadow:0 4px 14px rgba(0,0,0,0.65);white-space:nowrap;">
          <span style="width:7px;height:7px;border-radius:9999px;background:#93C5FD;display:inline-block;"></span>
          <span>내 위치</span>
        </div>`,
      });

      L.marker([userLocation.lat, userLocation.lng], {
        icon: userIcon,
        zIndexOffset: 900,
      }).addTo(markerGroup);
    }

    branches.forEach((branch) => {
      const isSelected = branch.id === selectedBranch.id;
      const pinStyle = getCrowdPinStyle(branch.crowdLevel);
      const shortName = branch.name.replace(' (24H)', '');
      const distBadge =
        branch.distanceKm !== undefined
          ? branch.distanceKm < 1
            ? `${Math.round(branch.distanceKm * 1000)}m`
            : `${branch.distanceKm.toFixed(1)}km`
          : '';

      const icon = L.divIcon({
        className: 'spoany-branch-pin',
        iconSize: [148, 32],
        iconAnchor: [74, 16],
        html: `<div style="display:inline-flex;align-items:center;gap:5px;padding:4px 9px;border-radius:10px;background:${
          isSelected ? '#E50914' : 'rgba(20,20,24,0.92)'
        };color:#FFFFFF;font-size:11px;font-weight:800;border:${
          isSelected ? '2px solid #FFFFFF' : `2px solid ${pinStyle.bg}`
        };box-shadow:${
          isSelected ? '0 0 18px rgba(229,9,20,0.9)' : '0 4px 12px rgba(0,0,0,0.75)'
        };white-space:nowrap;cursor:pointer;">
          <span style="width:8px;height:8px;border-radius:9999px;background:${pinStyle.bg};flex-shrink:0;"></span>
          <span>${shortName}</span>
          ${
            distBadge
              ? `<span style="font-size:10px;color:${
                  isSelected ? '#FEF08A' : '#FBBF24'
                };font-weight:800;">${distBadge}</span>`
              : ''
          }
        </div>`,
      });

      const marker = L.marker([branch.lat, branch.lng], {
        icon,
        zIndexOffset: isSelected ? 700 : 200,
      }).addTo(markerGroup);

      marker.on('click', () => {
        onSelectBranchRef.current(branch);
      });
    });
  }, [provider, branches, selectedBranch, userLocation, onlyWithin3km]);

  // Smooth pan / fitBounds when selected branch or userLocation updates
  useEffect(() => {
    if (provider !== 'leaflet' || !leafletMapRef.current) return;
    const map = leafletMapRef.current;

    if (userLocation) {
      const bounds = L.latLngBounds([
        [userLocation.lat, userLocation.lng],
        [selectedBranch.lat, selectedBranch.lng],
      ]);
      map.fitBounds(bounds, {
        paddingTopLeft: [40, 60],
        paddingBottomRight: [40, 60],
        maxZoom: 15,
        animate: true,
      });
    } else {
      map.panTo([selectedBranch.lat, selectedBranch.lng], { animate: true });
    }
  }, [provider, selectedBranch.id, userLocation?.lat, userLocation?.lng]);

  const handleZoomIn = () => {
    if (provider === 'kakao' && kakaoMapRef.current) {
      kakaoMapRef.current.setLevel(Math.max(1, kakaoMapRef.current.getLevel() - 1));
    } else if (provider === 'leaflet' && leafletMapRef.current) {
      leafletMapRef.current.zoomIn();
    }
  };

  const handleZoomOut = () => {
    if (provider === 'kakao' && kakaoMapRef.current) {
      kakaoMapRef.current.setLevel(Math.min(12, kakaoMapRef.current.getLevel() + 1));
    } else if (provider === 'leaflet' && leafletMapRef.current) {
      leafletMapRef.current.zoomOut();
    }
  };

  const handleFitAll = () => {
    if (provider === 'kakao' && kakaoMapRef.current && window.kakao?.maps) {
      const kakao = window.kakao;
      const bounds = new kakao.maps.LatLngBounds();
      branches.forEach((b) => bounds.extend(new kakao.maps.LatLng(b.lat, b.lng)));
      if (userLocation) {
        bounds.extend(new kakao.maps.LatLng(userLocation.lat, userLocation.lng));
      }
      kakaoMapRef.current.setBounds(bounds, 50, 50, 50, 50);
    } else if (provider === 'leaflet' && leafletMapRef.current && branches.length > 0) {
      const pts: [number, number][] = branches.map((b) => [b.lat, b.lng]);
      if (userLocation) pts.push([userLocation.lat, userLocation.lng]);
      leafletMapRef.current.fitBounds(L.latLngBounds(pts), {
        padding: [40, 40],
        maxZoom: 13,
      });
    }
  };

  return (
    <div className="relative w-full h-full min-h-[420px] lg:min-h-[540px] bg-zinc-800">
      {/* Actual Map Canvas Container */}
      <div
        ref={containerRef}
        id="map"
        className={`w-full h-full min-h-[420px] lg:min-h-[540px] ${
          pickLocationMode ? 'cursor-crosshair' : ''
        }`}
      />

      {/* Top Left: Map Engine Badge, Satellite/Street Toggle & Click-to-Pick Mode */}
      <div className="absolute top-3.5 left-3.5 z-[450] flex flex-wrap items-center gap-2 pointer-events-auto">
        <div className="flex items-center gap-1.5 bg-[#FEE500] text-black font-black text-[11px] px-2.5 py-1.5 rounded-lg shadow-lg">
          <span>Kakao Map</span>
          <span className="font-semibold text-zinc-800">
            {provider === 'kakao'
              ? mapStyle === 'satellite'
                ? '스카이뷰'
                : '일반지도'
              : mapStyle === 'satellite'
              ? '위성지도'
              : '일반지도'}
          </span>
        </div>

        {/* Map Style Switcher (Satellite vs Bright Street Map) */}
        <div className="flex items-center bg-[#121214]/90 backdrop-blur-md p-0.5 rounded-lg border border-white/15 shadow-lg">
          <button
            type="button"
            onClick={() => setMapStyle('satellite')}
            className={`px-2.5 py-1 rounded-md text-[11px] font-bold flex items-center gap-1 transition-colors cursor-pointer ${
              mapStyle === 'satellite'
                ? 'bg-[#E50914] text-white'
                : 'text-zinc-300 hover:text-white'
            }`}
          >
            <Satellite className="w-3 h-3" />
            <span>위성</span>
          </button>
          <button
            type="button"
            onClick={() => setMapStyle('street')}
            className={`px-2.5 py-1 rounded-md text-[11px] font-bold flex items-center gap-1 transition-colors cursor-pointer ${
              mapStyle === 'street'
                ? 'bg-sky-500 text-zinc-950'
                : 'text-zinc-300 hover:text-white'
            }`}
          >
            <MapIcon className="w-3 h-3" />
            <span>일반</span>
          </button>
        </div>

        <button
          type="button"
          onClick={onTogglePickMode}
          className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border shadow-lg transition-all cursor-pointer flex items-center gap-1.5 ${
            pickLocationMode
              ? 'bg-[#3B82F6] text-white border-white ring-2 ring-blue-400/50'
              : 'bg-[#121214]/90 text-zinc-200 border-white/15 hover:border-white/40'
          }`}
        >
          <MousePointerClick className="w-3.5 h-3.5" />
          <span>{pickLocationMode ? '지도에서 내 위치를 클릭하세요' : '지도 클릭으로 내 위치 지정'}</span>
        </button>
      </div>

      {/* Top Right: Zoom & View Controls */}
      <div className="absolute top-3.5 right-3.5 z-[450] flex flex-col gap-1.5 pointer-events-auto">
        <button
          type="button"
          onClick={handleZoomIn}
          className="w-8 h-8 rounded-lg bg-[#121214]/95 border border-white/15 text-white hover:bg-zinc-800 flex items-center justify-center shadow-lg cursor-pointer"
          title="지도 확대"
        >
          <Plus className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={handleZoomOut}
          className="w-8 h-8 rounded-lg bg-[#121214]/95 border border-white/15 text-white hover:bg-zinc-800 flex items-center justify-center shadow-lg cursor-pointer"
          title="지도 축소"
        >
          <Minus className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={onRecenterToUser}
          className="w-8 h-8 rounded-lg bg-[#121214]/95 border border-white/15 text-amber-400 hover:bg-zinc-800 flex items-center justify-center shadow-lg cursor-pointer"
          title="내 위치 중심으로 이동"
        >
          <Crosshair className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={handleFitAll}
          className="w-8 h-8 rounded-lg bg-[#121214]/95 border border-white/15 text-zinc-300 hover:bg-zinc-800 flex items-center justify-center shadow-lg cursor-pointer"
          title="전체 지점 한눈에 보기"
        >
          <Maximize2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Bottom Right Legend */}
      <div className="absolute bottom-3.5 right-3.5 bg-[#121214]/92 backdrop-blur-md p-2.5 px-3 rounded-xl border border-white/15 text-[11px] space-y-1 z-[450] pointer-events-none shadow-xl">
        <div className="text-[10px] text-zinc-400 font-bold mb-0.5">실시간 혼잡도 / 반경</div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          <span className="text-zinc-200">여유 (40% 이하)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
          <span className="text-zinc-200">보통 (41~75%)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#E50914]" />
          <span className="text-zinc-200">혼잡 (76% 이상)</span>
        </div>
        {userLocation && (
          <div className="flex items-center gap-2 pt-0.5 border-t border-white/10">
            <span className="w-2.5 h-2.5 rounded-full bg-[#3B82F6] border border-white" />
            <span className="text-sky-300 font-semibold">내 위치 (점선 3km)</span>
          </div>
        )}
      </div>
    </div>
  );
};
