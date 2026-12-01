import React, { useState, useMemo } from 'react';
import { BRANCHES, calculateDistanceKm } from '../data/branches';
import { Branch } from '../types';
import {
  Search,
  MapPin,
  Clock,
  Phone,
  Navigation,
  ArrowRight,
  LocateFixed,
  ExternalLink,
  AlertCircle,
  CheckCircle2,
  X,
} from 'lucide-react';
import { BranchMapView, UserLocationState } from './BranchMapView';
import {
  SEOUL_GYEONGGI_PRESETS,
  geocodeLocationQuery,
  reverseGeocodeCoords,
} from '../utils/kakaoMapLoader';

interface BranchFinderProps {
  onSelectBranchForSubscription: (branch: Branch) => void;
  onShowToast?: (title: string, msg: string) => void;
}

export const BranchFinder: React.FC<BranchFinderProps> = ({
  onSelectBranchForSubscription,
  onShowToast,
}) => {
  // Branch search & filters
  const [branchSearch, setBranchSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [onlyWithin3km, setOnlyWithin3km] = useState(false);
  const [selectedBranchId, setSelectedBranchId] = useState<number>(BRANCHES[0].id);

  // User location search / GPS / click-on-map
  const [userLocation, setUserLocation] = useState<UserLocationState | null>(null);
  const [myLocationQuery, setMyLocationQuery] = useState('');
  const [isLocatingGps, setIsLocatingGps] = useState(false);
  const [isSearchingAddr, setIsSearchingAddr] = useState(false);
  const [locationNotice, setLocationNotice] = useState<string | null>(null);
  const [pickLocationMode, setPickLocationMode] = useState(false);

  // Calculate live distance from userLocation to every branch
  const branchesWithDistance = useMemo(() => {
    return BRANCHES.map((b) => {
      if (!userLocation) return { ...b, distanceKm: undefined };
      const distanceKm = calculateDistanceKm(
        userLocation.lat,
        userLocation.lng,
        b.lat,
        b.lng
      );
      return { ...b, distanceKm };
    });
  }, [userLocation]);

  // Apply branch search, facility tag filter, and optional 3km radius filter
  const filteredBranches = useMemo(() => {
    const q = branchSearch.trim().toLowerCase();
    const list = branchesWithDistance.filter((b) => {
      const matchesFilter = activeFilter === 'all' || b.tags.includes(activeFilter);
      const matchesSearch =
        !q ||
        b.name.toLowerCase().includes(q) ||
        b.addr.toLowerCase().includes(q) ||
        b.region.toLowerCase().includes(q);
      const matches3km = onlyWithin3km
        ? b.distanceKm !== undefined
          ? b.distanceKm <= 3.0
          : true
        : true;
      return matchesFilter && matchesSearch && matches3km;
    });

    if (userLocation) {
      return [...list].sort((a, b) => (a.distanceKm ?? 999) - (b.distanceKm ?? 999));
    }
    return list;
  }, [branchesWithDistance, branchSearch, activeFilter, onlyWithin3km, userLocation]);

  // Keep selectedBranch synchronized with computed distance
  const selectedBranch = useMemo(() => {
    return (
      branchesWithDistance.find((b) => b.id === selectedBranchId) ||
      filteredBranches[0] ||
      branchesWithDistance[0]
    );
  }, [branchesWithDistance, selectedBranchId, filteredBranches]);

  const within3kmCount = useMemo(() => {
    if (!userLocation) return 0;
    return branchesWithDistance.filter((b) => (b.distanceKm ?? 999) <= 3.0).length;
  }, [branchesWithDistance, userLocation]);

  const applyUserLocation = (nextLoc: UserLocationState, prefer3kmFilter = true) => {
    setUserLocation(nextLoc);
    setLocationNotice(null);

    const ranked = [...BRANCHES]
      .map((b) => ({
        ...b,
        distanceKm: calculateDistanceKm(nextLoc.lat, nextLoc.lng, b.lat, b.lng),
      }))
      .sort((a, b) => a.distanceKm - b.distanceKm);

    const nearest = ranked[0];
    const nearbyCount = ranked.filter((b) => b.distanceKm <= 3.0).length;

    if (nearest) {
      setSelectedBranchId(nearest.id);
    }

    if (prefer3kmFilter && nearbyCount > 0) {
      setOnlyWithin3km(true);
    } else {
      setOnlyWithin3km(false);
      if (prefer3kmFilter && nearbyCount === 0 && nearest) {
        setLocationNotice(
          `설정된 위치 반경 3km 이내 지점이 없어 가장 가까운 지점(${nearest.name}, ${nearest.distanceKm.toFixed(
            1
          )}km) 순으로 표시합니다.`
        );
      }
    }

    return { nearest, nearbyCount };
  };

  // Real Browser GPS Lookup
  const handleGetCurrentLocation = () => {
    if (!('geolocation' in navigator)) {
      setLocationNotice(
        '현재 브라우저는 GPS 위치 API를 지원하지 않습니다. 아래 주소·역 검색이나 지도 클릭으로 내 위치를 지정해주세요.'
      );
      return;
    }

    setIsLocatingGps(true);
    setLocationNotice(null);

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude: lat, longitude: lng } = pos.coords;
        const readableLabel = await reverseGeocodeCoords(lat, lng);
        const { nearest, nearbyCount } = applyUserLocation(
          {
            lat,
            lng,
            label: readableLabel,
            source: 'gps',
          },
          true
        );
        setIsLocatingGps(false);

        if (onShowToast && nearest) {
          onShowToast(
            '실제 GPS 위치 확인 완료!',
            nearbyCount > 0
              ? `내 위치(${readableLabel}) 반경 3km 이내 ${nearbyCount}곳 · 최단 ${nearest.name}`
              : `내 위치(${readableLabel}) 기준 가장 가까운 ${nearest.name}(${nearest.distanceKm.toFixed(
                  1
                )}km)을 찾았습니다.`
          );
        }
      },
      (err) => {
        setIsLocatingGps(false);
        const reason =
          err.code === err.PERMISSION_DENIED
            ? '위치 권한이 거부되었거나 미리보기 창에서 차단되었습니다.'
            : 'GPS 신호를 수신하지 못했습니다.';
        setLocationNotice(
          `${reason} 아래 [내 출발지·역 검색] 또는 [지도 클릭으로 내 위치 지정]을 이용해 정확한 거리를 확인해보세요.`
        );
        if (onShowToast) {
          onShowToast(
            'GPS 권한 확인 필요',
            '아래 출발지 검색이나 지도 클릭으로 내 위치를 바로 지정할 수 있습니다.'
          );
        }
      },
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 0 }
    );
  };

  // Address / Station Search for User Location
  const handleSearchMyLocation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!myLocationQuery.trim()) return;

    setIsSearchingAddr(true);
    const found = await geocodeLocationQuery(myLocationQuery);
    setIsSearchingAddr(false);

    if (!found) {
      setLocationNotice(
        `'${myLocationQuery}' 좌표를 찾지 못했습니다. '강남역', '홍대입구', '여의도', '판교역', '오산시청' 등으로 검색해보세요.`
      );
      return;
    }

    const { nearest } = applyUserLocation(
      {
        lat: found.lat,
        lng: found.lng,
        label: found.label,
        source: 'search',
      },
      true
    );

    if (onShowToast && nearest) {
      onShowToast(
        `내 위치 설정: ${found.label}`,
        `가장 가까운 지점은 ${nearest.name} (${
          nearest.distanceKm < 1
            ? `${Math.round(nearest.distanceKm * 1000)}m`
            : `${nearest.distanceKm.toFixed(1)}km`
        })입니다.`
      );
    }
  };

  // Handle Direct Map Click to Set User Location
  const handleMapPickUserLocation = async (lat: number, lng: number) => {
    setPickLocationMode(false);
    const label = await reverseGeocodeCoords(lat, lng);
    const { nearest } = applyUserLocation(
      {
        lat,
        lng,
        label,
        source: 'map-click',
      },
      true
    );
    if (onShowToast && nearest) {
      onShowToast(
        '지도에서 내 위치를 지정했습니다!',
        `${label} 기준 최단 지점: ${nearest.name}`
      );
    }
  };

  const handleSelectPreset = (preset: (typeof SEOUL_GYEONGGI_PRESETS)[number]) => {
    setMyLocationQuery(preset.label);
    const { nearest } = applyUserLocation(
      {
        lat: preset.lat,
        lng: preset.lng,
        label: preset.subLabel,
        source: 'preset',
      },
      true
    );
    if (onShowToast && nearest) {
      onShowToast(
        `출발지 변경: ${preset.label}`,
        `가장 가까운 지점은 ${nearest.name}입니다.`
      );
    }
  };

  const formatDist = (km?: number) => {
    if (km === undefined) return '';
    return km < 1 ? `${Math.round(km * 1000)}m` : `${km.toFixed(1)}km`;
  };

  const getCrowdBadge = (level: string) => {
    switch (level) {
      case 'low':
        return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';
      case 'medium':
        return 'bg-amber-500/15 text-amber-400 border-amber-500/30';
      case 'high':
        return 'bg-[#E50914]/15 text-[#E50914] border-[#E50914]/30';
      default:
        return 'bg-zinc-800 text-zinc-300';
    }
  };

  // Kakao Map official external link & directions link
  const kakaoMapPlaceUrl = `https://map.kakao.com/link/map/${encodeURIComponent(
    `스포애니 ${selectedBranch.name}`
  )},${selectedBranch.lat},${selectedBranch.lng}`;
  const kakaoMapRouteUrl = userLocation
    ? `https://map.kakao.com/link/from/${encodeURIComponent(
        userLocation.label || '내 위치'
      )},${userLocation.lat},${userLocation.lng}/to/${encodeURIComponent(
        `스포애니 ${selectedBranch.name}`
      )},${selectedBranch.lat},${selectedBranch.lng}`
    : `https://map.kakao.com/link/to/${encodeURIComponent(
        `스포애니 ${selectedBranch.name}`
      )},${selectedBranch.lat},${selectedBranch.lng}`;

  return (
    <section id="branch-finder" className="py-24 sm:py-32 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Title */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-[0.2em] text-[#E50914]">
            <MapPin className="w-3.5 h-3.5" />
            <span>BRANCH FINDER &amp; KAKAO MAP</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            내 주변 가장 가까운<br />
            <span className="text-gradient-red">스포애니 직영 지점 &amp; 실시간 혼잡도</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            실시간 GPS · 주소/역 검색 · 지도 직접 클릭으로 <strong>내 위치</strong>를 정확히 설정하고,
            실제 지도 좌표 기반 거리와 지점별 혼잡도를 바로 확인하세요.
          </p>
        </div>

        {/* My Location Control Panel */}
        <div className="glass-card rounded-3xl p-5 sm:p-6 border border-white/15 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center gap-3">
            {/* GPS Auto Detect Button */}
            <button
              type="button"
              onClick={handleGetCurrentLocation}
              disabled={isLocatingGps}
              className="bg-[#FEE500] hover:bg-[#FADA0A] text-black font-black px-5 py-3 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer shrink-0 disabled:opacity-60"
            >
              <LocateFixed className={`w-4 h-4 ${isLocatingGps ? 'animate-spin' : ''}`} />
              <span>{isLocatingGps ? '실제 GPS 탐색 중...' : '현재 내 위치로 찾기 (GPS)'}</span>
            </button>

            {/* Address / Station Search for User Origin */}
            <form onSubmit={handleSearchMyLocation} className="flex-1 flex gap-2">
              <div className="relative flex-1">
                <Navigation className="w-4 h-4 text-sky-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={myLocationQuery}
                  onChange={(e) => setMyLocationQuery(e.target.value)}
                  placeholder="출발 위치·지하철역·주소 검색 (예: 강남역, 홍대입구, 판교역, 수원역)"
                  className="w-full bg-zinc-900 border border-white/15 rounded-xl pl-10 pr-4 py-3 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-sky-400"
                />
              </div>
              <button
                type="submit"
                disabled={isSearchingAddr}
                className="px-4 sm:px-5 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-zinc-950 font-black text-xs sm:text-sm transition-colors cursor-pointer shrink-0 disabled:opacity-60"
              >
                {isSearchingAddr ? '검색 중...' : '내 위치 설정'}
              </button>
            </form>

            {/* 3km Filter Toggle */}
            {userLocation && (
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setOnlyWithin3km((prev) => !prev)}
                  className={`px-3.5 py-3 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${
                    onlyWithin3km
                      ? 'bg-[#E50914] text-white border-[#E50914] shadow-md'
                      : 'bg-white/5 text-zinc-300 border-white/15 hover:text-white'
                  }`}
                >
                  <span>3km 이내만</span>
                  <span className="bg-black/40 px-1.5 py-0.5 rounded-full text-[10px] tabular-nums">
                    {within3kmCount}곳
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setUserLocation(null);
                    setOnlyWithin3km(false);
                    setLocationNotice(null);
                  }}
                  className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-400 hover:text-white cursor-pointer"
                  title="내 위치 초기화"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Quick Region / Station Presets */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-zinc-400 font-bold mr-1">주요 역 빠른 출발지:</span>
            {SEOUL_GYEONGGI_PRESETS.slice(0, 8).map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => handleSelectPreset(preset)}
                className={`px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${
                  userLocation?.label === preset.subLabel
                    ? 'bg-sky-500/20 border-sky-400 text-sky-300 font-bold'
                    : 'bg-white/5 border-white/10 text-zinc-300 hover:border-white/25 hover:text-white'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>

          {/* Active Location Status or Warning Banner */}
          {userLocation && (
            <div className="flex flex-wrap items-center justify-between gap-2 bg-sky-500/10 border border-sky-500/30 rounded-xl px-4 py-2.5 text-xs">
              <div className="flex items-center gap-2 text-sky-200">
                <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                <span>
                  설정된 내 위치: <strong className="text-white">{userLocation.label}</strong>
                </span>
                <span className="text-[11px] text-sky-300/80 font-mono hidden sm:inline">
                  ({userLocation.lat.toFixed(4)}, {userLocation.lng.toFixed(4)})
                </span>
              </div>
              {selectedBranch.distanceKm !== undefined && (
                <span className="text-amber-300 font-bold tabular-nums">
                  선택 지점까지 직선거리 {formatDist(selectedBranch.distanceKm)}
                </span>
              )}
            </div>
          )}

          {locationNotice && (
            <div className="flex items-start gap-2 bg-amber-500/10 border border-amber-500/30 rounded-xl px-4 py-2.5 text-xs text-amber-200">
              <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{locationNotice}</span>
            </div>
          )}
        </div>

        {/* Main Branch Search & Map Split Layout */}
        <div className="glass-card rounded-3xl p-5 sm:p-6 lg:p-8 border-white/10 grid lg:grid-cols-12 gap-6 lg:gap-8 shadow-2xl">
          {/* Left Column: Branch Filter & Sorted Branch List */}
          <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              {/* Branch Name Search Box */}
              <div className="relative">
                <Search className="w-4 h-4 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={branchSearch}
                  onChange={(e) => setBranchSearch(e.target.value)}
                  placeholder="지점명 또는 주소 검색 (예: 강남, 판교, 오산, 신촌)"
                  className="w-full bg-zinc-900/90 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914] transition-colors"
                />
              </div>

              {/* Facility Filter Chips */}
              <div className="flex flex-wrap gap-1.5 text-xs">
                {[
                  { key: 'all', label: '전체' },
                  { key: '24h', label: '#24시간영업' },
                  { key: 'gx', label: '#GX프로그램' },
                  { key: 'sauna', label: '#사우나' },
                  { key: 'parking', label: '#주차가능' },
                ].map((tag) => (
                  <button
                    key={tag.key}
                    type="button"
                    onClick={() => setActiveFilter(tag.key)}
                    className={`px-3 py-1.5 rounded-lg font-medium border transition-colors cursor-pointer ${
                      activeFilter === tag.key
                        ? 'bg-[#E50914] text-white border-[#E50914]'
                        : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-300 border-white/5'
                    }`}
                  >
                    {tag.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Branch List Items */}
            <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
              {filteredBranches.length === 0 ? (
                <div className="text-xs text-zinc-400 text-center py-12 space-y-3 bg-black/30 rounded-2xl border border-white/5">
                  <div>조건에 일치하는 지점이 없습니다.</div>
                  {onlyWithin3km && (
                    <button
                      type="button"
                      onClick={() => setOnlyWithin3km(false)}
                      className="px-3.5 py-2 rounded-lg bg-[#E50914] text-white font-bold text-xs cursor-pointer"
                    >
                      3km 필터 해제하고 가장 가까운 지점 보기
                    </button>
                  )}
                </div>
              ) : (
                filteredBranches.map((branch) => {
                  const isSelected = selectedBranch.id === branch.id;
                  return (
                    <div
                      key={branch.id}
                      onClick={() => setSelectedBranchId(branch.id)}
                      className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                        isSelected
                          ? 'border-[#E50914]/80 bg-[#E50914]/12 shadow-md ring-1 ring-[#E50914]/50'
                          : 'glass-card border-white/5 hover:border-[#E50914]/30 hover:bg-white/5'
                      }`}
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="text-sm font-bold text-white flex items-center gap-2 flex-wrap">
                          <span className="truncate">{branch.name}</span>
                          {branch.distanceKm !== undefined && (
                            <span className="bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-black px-1.5 py-0.5 rounded-md tabular-nums">
                              {formatDist(branch.distanceKm)}
                            </span>
                          )}
                          <span className="text-[10px] text-zinc-400 font-normal hidden sm:inline">
                            {branch.region}
                          </span>
                        </div>
                        <div className="text-xs text-zinc-400 truncate">{branch.addr}</div>
                      </div>

                      <div className="text-right shrink-0 space-y-1">
                        <span
                          className={`text-[10px] font-bold px-2 py-1 rounded-md border inline-block ${getCrowdBadge(
                            branch.crowdLevel
                          )}`}
                        >
                          {branch.crowd} ({branch.crowdPercent}%)
                        </span>
                        <div className="w-16 bg-zinc-800 h-1.5 rounded-full overflow-hidden ml-auto">
                          <div
                            className={`h-full ${
                              branch.crowdLevel === 'low'
                                ? 'bg-emerald-400'
                                : branch.crowdLevel === 'medium'
                                ? 'bg-amber-400'
                                : 'bg-[#E50914]'
                            }`}
                            style={{ width: `${branch.crowdPercent}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <div className="text-[11px] text-zinc-500 text-center pt-2 border-t border-white/5 flex items-center justify-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>실시간 스피드 게이트 자동 카운팅 센서 연동 (1분 주기 갱신)</span>
            </div>
          </div>

          {/* Right Column: Real Interactive Map + Clean Selected Branch Detail Card */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {/* Real Map Canvas */}
            <div className="rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
              <BranchMapView
                branches={filteredBranches.length > 0 ? filteredBranches : branchesWithDistance}
                selectedBranch={selectedBranch}
                userLocation={userLocation}
                onlyWithin3km={onlyWithin3km}
                pickLocationMode={pickLocationMode}
                onTogglePickMode={() => setPickLocationMode((prev) => !prev)}
                onSelectBranch={(b) => setSelectedBranchId(b.id)}
                onMapPickUserLocation={handleMapPickUserLocation}
                onRecenterToUser={() => {
                  if (!userLocation) {
                    handleGetCurrentLocation();
                    return;
                  }
                  applyUserLocation(userLocation, onlyWithin3km);
                }}
              />
            </div>

            {/* Selected Branch Detail Box (kept below map so pins are never obstructed) */}
            <div className="bg-[#16161B] p-5 rounded-2xl border border-white/15 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#E50914] font-black text-[10px] uppercase tracking-wider">
                      SELECTED BRANCH
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded border ${getCrowdBadge(
                        selectedBranch.crowdLevel
                      )}`}
                    >
                      현재 {selectedBranch.crowd} ({selectedBranch.crowdPercent}%)
                    </span>
                    {selectedBranch.distanceKm !== undefined && (
                      <span className="text-[11px] font-bold text-amber-400 tabular-nums">
                        · 내 위치에서 약 {formatDist(selectedBranch.distanceKm)}
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg sm:text-xl font-black text-white mt-1">
                    {selectedBranch.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-300 mt-0.5">
                    {selectedBranch.addr}
                  </p>
                </div>

                {/* External Kakao Map Route & Map View Links */}
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={kakaoMapRouteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 rounded-xl bg-[#FEE500] hover:bg-[#FADA0A] text-black text-xs font-black flex items-center gap-1.5 transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>카카오맵 길찾기</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href={kakaoMapPlaceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-zinc-200 text-xs font-bold flex items-center gap-1.5 transition-colors"
                  >
                    <span>지점 상세 지도</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3 text-xs text-zinc-300 pt-2 border-t border-white/10">
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                  <span className="truncate">{selectedBranch.hours}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                  <span>{selectedBranch.tel}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {selectedBranch.facilities.map((fac, i) => (
                  <span
                    key={i}
                    className="bg-white/5 border border-white/10 text-zinc-300 text-[11px] px-2.5 py-1 rounded-lg"
                  >
                    {fac}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onSelectBranchForSubscription(selectedBranch)}
                className="w-full bg-[#E50914] hover:bg-[#C10711] text-white font-black py-3.5 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all shadow-glow cursor-pointer"
              >
                <span>이 지점을 주 이용 지점으로 구독하기</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
