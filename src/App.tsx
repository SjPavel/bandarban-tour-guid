import { useEffect, useRef, useState } from 'react';
import * as L from 'leaflet';
import { 
  Map as MapIcon, 
  MapPin, 
  Compass, 
  Route, 
  Navigation, 
  PhoneCall, 
  Clock, 
  DollarSign, 
  AlertTriangle, 
  Briefcase, 
  Utensils, 
  Hotel, 
  FileText, 
  Calendar, 
  Sun, 
  Moon, 
  Layers, 
  Play, 
  Square, 
  ArrowRight,
  Sparkles,
  Search,
  CheckCircle,
  Copy,
  ChevronRight,
  Users,
  Eye
} from 'lucide-react';
import { SPOTS, ROUTES, GUIDE_INFO, TOUR_PLANS, TRANSPORT_BY_DIVISION } from './data';
import { Spot, RouteSegment, TourPlan } from './types';

const BANGLADESH_TERRITORY_COORDINATES: [number, number][] = [
  [26.634, 88.480], // Panchagarh Northern Apex (Tetulia)
  [26.550, 88.750], // Panchagarh / Nilphamari East
  [26.400, 89.050], // Lalmonirhat North-West
  [26.350, 89.400], // Patgram enclave border
  [26.330, 89.800], // Lalmonirhat North-East
  [26.150, 89.700], // Kurigram North
  [25.850, 89.980], // Bhurungamari Border
  [25.500, 89.980], // Kurigram Eastern flank
  [25.180, 90.150], // Sherpur Border West
  [25.150, 90.400], // Sherpur Border Middle
  [25.180, 90.850], // Netrokona border
  [25.150, 91.100], // Mymensingh North
  [25.180, 91.350], // Sunamganj Border West
  [25.150, 91.800], // Sunamganj Border East
  [25.180, 92.150], // Sylhet Border North
  [25.120, 92.300], // Sylhet Border North-East
  [25.180, 92.400], // Jaintiapur apex
  [25.150, 92.500], // Kanaighat Border
  [25.000, 92.520], // Zakiganj (Kushiyara River apex)
  [24.890, 92.450], // Moulvibazar North-East
  [24.890, 92.200], // Moulvibazar East
  [24.650, 92.250], // Juri Border
  [24.500, 92.100], // Sreemangal Border East
  [24.300, 92.280], // Tripuran flank
  [24.150, 91.900], // Habiganj South-East
  [24.100, 91.650], // Habiganj Border South
  [24.000, 91.450], // Brahmanbaria East
  [23.950, 91.250], // Akhaura loop
  [23.850, 91.350], // Brahmanbaria South-East
  [23.650, 91.300], // Comilla Border East
  [23.450, 91.250], // Comilla Middle East
  [23.300, 91.220], // Chauddagram loop
  [23.150, 91.450], // Feni Border East
  [23.000, 91.600], // Chittagong Hill Tracts West
  [22.850, 91.500], // Ramgarh border
  [22.950, 91.850], // Khagrachari Border North-West
  [23.100, 91.980], // Panchari northern loop
  [23.120, 92.050], // Khagrachari North-East
  [23.000, 92.150], // Rangamati Border North
  [22.850, 92.150], // Baghaichhari East
  [22.800, 92.250], // Mizoram Border East loop
  [22.650, 92.200], // Barkal loop
  [22.450, 92.400], // Rangamati / Mizoram border corner
  [22.380, 92.670], // Bandarban North-East border
  [22.320, 92.650], // Bandarban Border
  [22.250, 92.660],
  [22.180, 92.630],
  [22.100, 92.620],
  [22.020, 92.590],
  [21.950, 92.560], // Keokradong eastern flank
  [21.840, 92.610],
  [21.720, 92.630],
  [21.650, 92.610],
  [21.580, 92.570], // Amiakhum eastern border
  [21.500, 92.580],
  [21.430, 92.510],
  [21.360, 92.440], 
  [21.280, 92.360], // Alikadam Southern Sector
  [21.220, 92.330],
  [21.150, 92.310], 
  [21.120, 92.240], // Naikhongchhari Sector
  [21.100, 92.150],
  [21.130, 92.080],
  [21.160, 92.020],
  [21.220, 91.950], // Down to southeastern border limit
  [20.900, 92.250], // Naf River lower
  [20.730, 92.350], // Teknaf southern tip
  [20.570, 92.320], // Saint Martin's Island
  [20.570, 92.350],
  [20.650, 92.320],
  [21.000, 92.200], // Cox's Bazar coast lower
  [21.150, 92.050],
  [21.420, 91.970], // Cox's Bazar coast upper
  [21.850, 91.450], // Chittagong Coast
  [22.050, 91.800],
  [22.400, 91.450],
  [22.750, 91.350], // Feni river delta
  [22.800, 91.100],
  [22.750, 90.950], // Noakhali coast
  [22.350, 91.150], // Sandwip channel
  [21.900, 91.000], // Bhola coast
  [21.650, 90.950], 
  [21.620, 90.750], // Barisal South Islands
  [21.800, 90.550], 
  [22.000, 90.300], // Kuakata / Patuakhali Coast
  [21.800, 90.150],
  [21.820, 89.950], // Sundarbans Coast East
  [21.750, 89.800], // Sundarbans Hiron Point
  [21.650, 89.600],
  [21.620, 89.450], // Sundarbans middle
  [21.620, 89.250],
  [21.650, 89.150], // Sundarbans / Satkhira South-West Coast
  [21.850, 89.100], // Satkhira West Border
  [22.100, 89.100],
  [22.300, 89.00],
  [22.500, 88.950], // Satkhira West Border High
  [22.800, 88.950], // Jessore Border West
  [23.000, 88.850],
  [23.100, 88.90],
  [23.250, 88.850], // Chuadanga West
  [23.400, 88.750],
  [23.600, 88.70],  // Meherpur Border
  [23.800, 88.550], // Kushtia West
  [24.000, 88.600],
  [24.150, 88.650], // Kushtia/Ganges Border
  [24.250, 88.450], // Rajshahi Eastmost/Genges
  [24.350, 88.200], // Rajshahi West
  [24.400, 88.100],
  [24.350, 88.010], // Chapai Nawabganj Westmost Tip
  [24.500, 88.100],
  [24.750, 88.050], // Chapai Nawabganj North-West
  [24.900, 88.150],
  [24.850, 88.250], // Naogaon West Border
  [25.000, 88.450], // Joypurhat Border West
  [25.100, 88.750], 
  [25.250, 88.850], // Dinajpur Border South
  [25.300, 89.000],
  [25.150, 89.050], // Hili Border
  [25.350, 89.000],
  [25.450, 88.750], // Dinajpur West
  [25.600, 88.750],
  [25.800, 88.200], // Dinajpur Western Neck
  [25.950, 88.150], // Thakurgaon West
  [26.150, 88.150], // Thakurgaon North-West
  [26.180, 88.400], // Panchagarh West
  [26.350, 88.420], // Tetulia West Neck
  [26.480, 88.350], // Northernmost slope
  [26.634, 88.480]  // Closes loop precisely at Tetulia apex
];

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [selectedStartPoint, setSelectedStartPoint] = useState<string>('dhaka');
  const [selectedTransitBus, setSelectedTransitBus] = useState<number>(0);
  
  // Custom route calculator state
  const [routeFromId, setRouteFromId] = useState<string>('sadar');
  const [routeToId, setRouteToId] = useState<string>('nilgiri');
  const [calculatedDistance, setCalculatedDistance] = useState<number | null>(null);
  const [calculatedTime, setCalculatedTime] = useState<string>('');
  const [calculatedCost, setCalculatedCost] = useState<string>('');
  const [calculatedMode, setCalculatedMode] = useState<string>('');
  const [resolvedPath, setResolvedPath] = useState<RouteSegment[]>([]);

  // Selected tour plan & day state for first-journey and adventure paths
  const [selectedPlanId, setSelectedPlanId] = useState<string>('plan_3_days');
  const [selectedDayNo, setSelectedDayNo] = useState<number>(1);
  const [isGuidelineOpen, setIsGuidelineOpen] = useState<boolean>(true);

  // Map settings state
  const [mapType, setMapType] = useState<'satellite' | 'streets'>('satellite');
  const [showBorder, setShowBorder] = useState<boolean>(true);
  const [selectedSpotForDetails, setSelectedSpotForDetails] = useState<Spot | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [checkedPacking, setCheckedPacking] = useState<string[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  // Visitor counter states
  const [totalVisitors, setTotalVisitors] = useState<number>(3420);
  const [activeUsers, setActiveUsers] = useState<number>(8);

  // Animated journey state
  const [isPlayingAnimation, setIsPlayingAnimation] = useState<boolean>(false);
  const [animationIndex, setAnimationIndex] = useState<number>(0);
  const [animationPoints, setAnimationPoints] = useState<[number, number][]>([]);

  // DOM element refs
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const routeLayerRef = useRef<L.FeatureGroup | null>(null);
  const markerLayerRef = useRef<L.FeatureGroup | null>(null);
  const borderLayerRef = useRef<L.FeatureGroup | null>(null);
  const animationMarkerRef = useRef<L.Marker | null>(null);
  const animationTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Visitor counter persisted in localStorage and simulated active users
  useEffect(() => {
    // Total visitors persistence and realistic seed increment
    const savedTotal = localStorage.getItem('tour_guide_total_visitors');
    let base = 3420;
    if (savedTotal) {
      const current = parseInt(savedTotal, 10);
      if (!isNaN(current)) {
        base = current + 1;
      }
    } else {
      base = Math.floor(Math.random() * (3905 - 2801) + 2801);
    }
    localStorage.setItem('tour_guide_total_visitors', base.toString());
    setTotalVisitors(base);

    // Dynamic active users fluctuation between 3 and 15
    const activeInterval = setInterval(() => {
      setActiveUsers(prev => {
        const change = Math.floor(Math.random() * 3) - 1; // -1, 0, or 1
        const next = prev + change;
        return next < 3 ? 3 : next > 15 ? 15 : next;
      });
    }, 4500);

    // Slowly increment total visitors over time
    const totalInterval = setInterval(() => {
      setTotalVisitors(prev => {
        const next = prev + 1;
        localStorage.setItem('tour_guide_total_visitors', next.toString());
        return next;
      });
    }, 55000);

    return () => {
      clearInterval(activeInterval);
      clearInterval(totalInterval);
    };
  }, []);

  // Toggle Dark Mode
  const toggleTheme = () => {
    setIsDarkMode(prev => !prev);
  };

  // List of spots targeting search
  const filteredSpots = SPOTS.filter(s => 
    s.nameBangla.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.nameEnglish.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Copy helper
  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1500);
  };

  // Toggle packing checklist
  const handleTogglePacking = (item: string) => {
    if (checkedPacking.includes(item)) {
      setCheckedPacking(prev => prev.filter(p => p !== item));
    } else {
      setCheckedPacking(prev => [...prev, item]);
    }
  };

  // Beautiful custom SVG icons for different spot types on the realistic satellite template
  const createCustomIcon = (type: string, isHighlighted: 'selected' | 'start' | 'end' | 'normal') => {
    let color = '#3B82F6'; // Default Blue
    let emojiHtml = '📍';

    if (type === 'town') {
      color = '#2563EB'; // Royal Blue
      emojiHtml = '🏘️';
    } else if (type === 'waterfall') {
      color = '#06B6D4'; // Cyan/Water
      emojiHtml = '🌊';
    } else if (type === 'hill') {
      color = '#F97316'; // Orange/Peak
      emojiHtml = '🏔️';
    } else if (type === 'lake') {
      color = '#10B981'; // Emerald/Lake
      emojiHtml = '🏞️';
    } else if (type === 'cave' || type === 'cultural') {
      color = '#8B5CF6'; // Violet
      emojiHtml = '🕌';
    }

    if (isHighlighted === 'selected') {
      color = '#EC4899'; // Hot Pink for direct focus
    } else if (isHighlighted === 'start') {
      color = '#22C55E'; // Electric Green for start
      emojiHtml = '🟢';
    } else if (isHighlighted === 'end') {
      color = '#EF4444'; // Red for destination
      emojiHtml = '🔴';
    }

    return L.divIcon({
      className: 'custom-map-icon',
      html: `
        <div class="flex flex-col items-center justify-center relative">
          <!-- Pulse rings indicating dynamic satellite search radar -->
          <div class="absolute w-8 h-8 rounded-full opacity-30 animate-ping" style="background-color: ${color}"></div>
          <div class="w-9 h-9 rounded-full flex items-center justify-center text-base border-2 bg-slate-900 border-white shadow-xl transform transition-transform hover:scale-110" style="border-color: ${color};">
            ${emojiHtml}
          </div>
          <!-- Tiny triangle selector -->
          <div class="w-1.5 h-1.5 transform rotate-45 -mt-0.5 bg-white" style="background-color: ${color};"></div>
        </div>
      `,
      iconSize: [36, 36],
      iconAnchor: [18, 30],
      popupAnchor: [0, -25]
    });
  };

  // Set up the Leaflet Map instance on load
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    // Center map initially around the center of Bangladesh to view the whole country shaded
    const map = L.map(mapContainerRef.current, {
      center: [23.6850, 90.3563],
      zoom: 7,
      minZoom: 5,
      maxZoom: 17,
      attributionControl: true
    });

    mapInstanceRef.current = map;

    // Feature groups to organize layers dynamically
    routeLayerRef.current = L.featureGroup().addTo(map);
    markerLayerRef.current = L.featureGroup().addTo(map);
    borderLayerRef.current = L.featureGroup().addTo(map);

    // Initial markers load
    renderAllMarkers();

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Draw the country line (international border) and shade the country on the map
  useEffect(() => {
    const map = mapInstanceRef.current;
    const borderGroup = borderLayerRef.current;
    if (!map || !borderGroup) return;

    borderGroup.clearLayers();

    if (showBorder) {
      // 1. Draw national bounds polygon (translucent emerald green) to mark the full Bangladesh area
      const countryPolygon = L.polygon(BANGLADESH_TERRITORY_COORDINATES, {
        color: '#10B981',
        weight: 1.2,
        fillColor: '#10B981',
        fillOpacity: 0.12,
        interactive: true
      }).addTo(borderGroup);

      countryPolygon.bindTooltip("গণপ্রজাতন্ত্রী বাংলাদেশ (People's Republic of Bangladesh)", {
        permanent: true,
        direction: "center",
        className: "bg-emerald-950/95 text-emerald-400 font-extrabold text-[11px] px-3 py-1.5 rounded-lg border border-emerald-500/30 shadow-2xl tracking-widest leading-none pointer-events-none"
      });

      // 2. Draw the complete, high-fidelity International Boundary Line for the whole of Bangladesh
      const fullBorderLine = L.polyline(BANGLADESH_TERRITORY_COORDINATES, {
        color: '#EF4444', // Red international border line
        weight: 3.5,
        dashArray: '8, 8', // Dashed look matching official map markings 
        opacity: 0.95,
        interactive: true
      }).addTo(borderGroup);

      fullBorderLine.bindTooltip("বাংলাদেশ আন্তর্জাতিক সীমান্ত রেখা (International Border of Bangladesh)", {
        permanent: false,
        direction: "top",
        className: "bg-slate-900 text-red-500 font-extrabold text-xs px-2.5 py-1.5 rounded border border-slate-700 shadow-xl pointer-events-none"
      });
    }
  }, [showBorder]);

  // Update Tile Layer when mapType or isDarkMode switches
  useEffect(() => {
    if (!mapInstanceRef.current) return;

    // Remove existing tile layers
    mapInstanceRef.current.eachLayer((layer) => {
      if (layer instanceof L.TileLayer) {
        mapInstanceRef.current?.removeLayer(layer);
      }
    });

    let tileUrl = '';
    let attr = '';

    if (mapType === 'satellite') {
      // High resolution Esri World Imagery (Satellite)
      tileUrl = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
      attr = 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community';
    } else {
      // Clear Standard OpenStreetMap terrain/street view
      tileUrl = isDarkMode 
        ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
        : 'https://{s}.tile.openstreetmap.org/{z}/{y}/{x}.png';
      attr = '&copy; OpenStreetMap contributors';
    }

    const tileLayer = L.tileLayer(tileUrl, {
      maxZoom: 18,
      attribution: attr
    });

    tileLayer.addTo(mapInstanceRef.current);

    // Apply specific dark overlay values to satellite tiles if dark mode is enabled
    // This allows dark mode to beautifully integrate into high saturation satellite views
    const container = mapContainerRef.current;
    if (container) {
      const tileContainer = container.querySelector('.leaflet-tile-container') as HTMLElement;
      if (tileContainer) {
        if (isDarkMode && mapType === 'satellite') {
          tileContainer.style.filter = 'brightness(0.65) contrast(1.1) saturate(0.9)';
        } else {
          tileContainer.style.filter = 'none';
        }
      }
    }

  }, [mapType, isDarkMode]);

  // Handle markers rendering
  const renderAllMarkers = (highlightedStartId?: string, highlightedEndId?: string, activeSpotId?: string) => {
    const markerGroup = markerLayerRef.current;
    if (!markerGroup || !mapInstanceRef.current) return;

    markerGroup.clearLayers();

    SPOTS.forEach((spot) => {
      let relativeStatus: 'selected' | 'start' | 'end' | 'normal' = 'normal';
      
      if (spot.id === activeSpotId) {
        relativeStatus = 'selected';
      } else if (spot.id === highlightedStartId) {
        relativeStatus = 'start';
      } else if (spot.id === highlightedEndId) {
        relativeStatus = 'end';
      }

      const m = L.marker([spot.coordinates.lat, spot.coordinates.lng], {
        icon: createCustomIcon(spot.type, relativeStatus)
      });

      // Bind informative popups containing full Bangla stats
      const elevationString = spot.elevationFeet ? `<div class="text-xs text-orange-400 font-mono mt-0.5">🎯 উচ্চতা: ${spot.elevationFeet}</div>` : '';
      const permitBadge = spot.permitRequired 
        ? `<span class="px-1.5 py-0.5 text-[10px] uppercase font-bold text-red-500 border border-red-500 rounded font-sans">পারমিট লাগবে</span>`
        : `<span class="px-1.5 py-0.5 text-[10px] uppercase font-bold text-green-500 border border-green-500 rounded font-sans">মুক্ত প্রবেশ</span>`;

      m.bindPopup(`
        <div class="px-1 py-1 font-sans text-slate-800 dark:text-slate-100 max-w-xs">
          <div class="flex items-center gap-1.5 justify-between">
            <h4 class="font-bold text-base m-0 text-slate-900">${spot.nameBangla}</h4>
            ${permitBadge}
          </div>
          <div class="text-xs text-slate-500 mt-1 font-mono">${spot.nameEnglish} • সদর থেকে ${spot.distanceFromSadarKm}</div>
          ${elevationString}
          <p class="text-xs text-slate-600 mt-1.5 mb-1.5 leading-relaxed">${spot.descriptionBangla.slice(0, 100)}...</p>
          <div class="text-[11px] bg-sky-50 text-sky-800 rounded p-1.5 mt-1 border border-sky-100">
            <strong>ঐতিহ্যবাহী বাহন:</strong> ${spot.transportBangla}
          </div>
        </div>
      `, {
        maxWidth: 280
      });

      m.on('click', () => {
        setSelectedSpotForDetails(spot);
      });

      markerGroup.addLayer(m);
    });
  };

  // Helper function: Find shortest route between any two places
  // Since we have a static set of segments, we can route directly or list paths
  const resolveRouteAndRender = (startId: string, endId: string) => {
    const routeGroup = routeLayerRef.current;
    const map = mapInstanceRef.current;
    if (!routeGroup || !map) return;

    routeGroup.clearLayers();
    stopJourneyAnimation();

    // Check direct path segments
    let segments: RouteSegment[] = [];

    // Base navigation mechanism: simple traversal
    // 1. If we start from any other city (Mymensingh, Sylhet, Rajshahi, Khulna, Barisal, Rangpur), we route through Dhaka
    let currentStart = startId;
    let actualDistance = 0;
    let timeTexts: string[] = [];
    let costTexts: string[] = [];
    let transportationModes: string[] = [];

    const hubsRoutingToDhaka = ['mymensingh', 'sylhet', 'rajshahi', 'khulna', 'barisal', 'rangpur'];
    
    if (hubsRoutingToDhaka.includes(startId)) {
      const segment = ROUTES.find(r => r.fromId === startId && r.toId === 'dhaka');
      if (segment) {
        segments.push(segment);
        actualDistance += segment.distanceKm;
        timeTexts.push(segment.timeLabelBangla);
        costTexts.push(segment.costLabelBangla);
        transportationModes.push('বাস/ট্রেন');
        currentStart = 'dhaka';
      }
    }

    // Direct connections to Bandarban Sadar (Chittagong, Cox's Bazar, Rangamati, Khagrachhari)
    const hubsRoutingToSadarDirectly = ['chittagong', 'coxsbazar', 'rangamati', 'khagrachhari'];
    if (hubsRoutingToSadarDirectly.includes(startId)) {
      const segment = ROUTES.find(r => r.fromId === startId && r.toId === 'sadar');
      if (segment) {
        segments.push(segment);
        actualDistance += segment.distanceKm;
        timeTexts.push(segment.timeLabelBangla);
        costTexts.push(segment.costLabelBangla);
        transportationModes.push('সরাসরি বাস/জিপ');
        currentStart = 'sadar';
      }
    }

    if (currentStart === 'dhaka' && endId !== 'sadar') {
      const dhakaSegment = ROUTES.find(r => r.fromId === 'dhaka' && r.toId === 'sadar');
      if (dhakaSegment) {
        segments.push(dhakaSegment);
        actualDistance += dhakaSegment.distanceKm;
        timeTexts.push(dhakaSegment.timeLabelBangla);
        costTexts.push(dhakaSegment.costLabelBangla);
        transportationModes.push('দূরপাল্লার বাস');
        currentStart = 'sadar';
      }
    }

    // Now currentStart is at Bandarban Sadar. Traverse Sadar down to end point
    if (currentStart === 'sadar' && endId !== 'sadar') {
      // Find chain
      // Left / Right branch lookup helper
      const chain = findPathSegmentChain('sadar', endId);
      chain.forEach(seg => {
        segments.push(seg);
        actualDistance += seg.distanceKm;
        timeTexts.push(seg.timeLabelBangla);
        costTexts.push(seg.costLabelBangla);
        transportationModes.push(seg.mode === 'boat' ? 'ইঞ্জিন নৌকা' : seg.mode === 'foot' ? 'পায়ে হাঁটা' : 'চাঁদের গাড়ি');
      });
    } else if (startId === 'sadar' && endId === 'sadar') {
      // Stay on sadar
    } else if (currentStart === 'dhaka' && endId === 'sadar') {
      const dhakaSegment = ROUTES.find(r => r.fromId === 'dhaka' && r.toId === 'sadar');
      if (dhakaSegment) {
        segments.push(dhakaSegment);
        actualDistance += dhakaSegment.distanceKm;
        timeTexts.push(dhakaSegment.timeLabelBangla);
        costTexts.push(dhakaSegment.costLabelBangla);
        transportationModes.push('দূরপাল্লার বাস');
      }
    }

    // If segments were found, draw them beautifully
    if (segments.length > 0) {
      setResolvedPath(segments);
      setCalculatedDistance(actualDistance);
      
      // Select unified summary labels
      const estimatedTime = timeTexts.length > 1 
        ? `${timeTexts[0]} + স্থানীয় ${timeTexts[timeTexts.length - 1]}` 
        : timeTexts[0] || '১.৫ ঘণ্টা';
      const estimatedCost = costTexts.length > 1 
        ? `${costTexts[0]} (বাস) + স্থানীয় ${costTexts[costTexts.length - 1]}`
        : costTexts[0] || '৩০০ টাকা';
      
      setCalculatedTime(estimatedTime);
      setCalculatedCost(estimatedCost);
      setCalculatedMode([...new Set(transportationModes)].join(' ➔ '));

      // Plot route lines with beautiful distinct colors by transport mode
      const bounds: L.LatLngExpression[] = [];

      segments.forEach((seg, index) => {
        let routeColor = '#3B82F6'; // Default bus
        let lineStyle: L.PolylineOptions = { weight: 5, opacity: 0.8 };

        if (seg.mode === 'foot') {
          routeColor = '#F59E0B'; // Walking path is dotted orange
          lineStyle = { weight: 4, opacity: 0.85, dashArray: '8, 8' };
        } else if (seg.mode === 'boat') {
          routeColor = '#06B6D4'; // Riverway is continuous Cyan
          lineStyle = { weight: 5, opacity: 0.8 };
        } else if (seg.mode === 'chander_gari') {
          routeColor = '#E11D48'; // Chander gari is rose highway
          lineStyle = { weight: 5, opacity: 0.85 };
        }

        const poly = L.polyline(
          seg.path.map(p => [p.lat, p.lng] as L.LatLngTuple), 
          { color: routeColor, ...lineStyle }
        ).addTo(routeGroup);

        // Add popups to polyline
        poly.bindTooltip(`
          <div class="px-1 text-xs">
            <strong>${seg.mode === 'foot' ? '👣 ট্র্যাকিং পথ' : seg.mode === 'boat' ? '⛵ নদীপথ' : '🚗 পাহাড়ী মহাসড়ক'}</strong><br/>
            দূরত্ব: ${seg.distanceKm} কি.মি. | সময়: ${seg.timeLabelBangla}
          </div>
        `);

        seg.path.forEach(p => bounds.push([p.lat, p.lng]));
      });

      // Fly camera seamlessly to fit full route bounds
      if (bounds.length > 0) {
        map.fitBounds(L.latLngBounds(bounds), { padding: [40, 40], animate: true, duration: 1.5 });
      }

      // Re-trigger markers rendering to highlight start and destination
      renderAllMarkers(startId, endId);

      // Store points for rendering animation later
      const allPoints: [number, number][] = [];
      segments.forEach(s => {
        s.path.forEach(p => {
          allPoints.push([p.lat, p.lng]);
        });
      });
      setAnimationPoints(allPoints);

    } else {
      // If directly unresolvable, try to get spot coordinates as center
      const destinationSpot = SPOTS.find(s => s.id === endId);
      if (destinationSpot) {
        map.setView([destinationSpot.coordinates.lat, destinationSpot.coordinates.lng], 12);
        renderAllMarkers('sadar', endId, endId);
      }
      setCalculatedDistance(null);
    }
  };

  // Helper backtracking algorithm of nodes
  const findPathSegmentChain = (startNode: string, endNode: string, visited: string[] = []): RouteSegment[] => {
    // Direct matches
    const directSegment = ROUTES.find(r => r.fromId === startNode && r.toId === endNode);
    if (directSegment) return [directSegment];

    const inverseSegment = ROUTES.find(r => r.fromId === endNode && r.toId === startNode);
    if (inverseSegment) {
      // Invert path coordinates
      return [{
        ...inverseSegment,
        fromId: startNode,
        toId: endNode,
        path: [...inverseSegment.path].reverse()
      }];
    }

    // Direct BFS step
    visited.push(startNode);
    const adjacentSegments = ROUTES.filter(r => r.fromId === startNode && !visited.includes(r.toId));
    
    for (const seg of adjacentSegments) {
      const remainingRoute = findPathSegmentChain(seg.toId, endNode, [...visited]);
      if (remainingRoute.length > 0) {
        return [seg, ...remainingRoute];
      }
    }

    // Try starting from reverse nodes
    const reverseAdjacents = ROUTES.filter(r => r.toId === startNode && !visited.includes(r.fromId));
    for (const seg of reverseAdjacents) {
      const invertedSegment: RouteSegment = {
        ...seg,
        fromId: startNode,
        toId: seg.fromId,
        path: [...seg.path].reverse()
      };
      const remainingRoute = findPathSegmentChain(seg.fromId, endNode, [...visited]);
      if (remainingRoute.length > 0) {
        return [invertedSegment, ...remainingRoute];
      }
    }

    return [];
  };

  // Trigger routing calculation when selectors update
  useEffect(() => {
    resolveRouteAndRender(routeFromId, routeToId);
  }, [routeFromId, routeToId]);

  // Handle tour plans click
  const selectTourPlanDayRoute = (planId: string, dayNumber: number) => {
    const plan = TOUR_PLANS.find(p => p.id === planId);
    if (!plan) return;

    const day = plan.days.find(d => d.dayNo === dayNumber);
    if (!day || day.routeSpotIds.length < 2) return;

    setSelectedPlanId(planId);
    setSelectedDayNo(dayNumber);

    const map = mapInstanceRef.current;
    const routeGroup = routeLayerRef.current;
    if (!map || !routeGroup) return;

    routeGroup.clearLayers();
    stopJourneyAnimation();

    // Iterate through day's spot list and assemble active pathpolylines
    let totalDist = 0;
    const bounds: L.LatLngExpression[] = [];
    const pointsList: [number, number][] = [];

    for (let i = 0; i < day.routeSpotIds.length - 1; i++) {
      const startSpot = day.routeSpotIds[i];
      const endSpot = day.routeSpotIds[i + 1];

      const chain = findPathSegmentChain(startSpot, endSpot);
      chain.forEach(seg => {
        totalDist += seg.distanceKm;
        
        let pathColor = '#F59E0B'; // Yellow warning for trekking
        if (seg.mode === 'bus') pathColor = '#10B981';
        else if (seg.mode === 'chander_gari') pathColor = '#E11D48'; // Rose
        else if (seg.mode === 'boat') pathColor = '#06B6D4'; // Ocean cyan

        L.polyline(seg.path.map(p => [p.lat, p.lng] as L.LatLngTuple), {
          color: pathColor,
          weight: 6,
          opacity: 0.9
        }).addTo(routeGroup);

        seg.path.forEach(p => {
          bounds.push([p.lat, p.lng]);
          pointsList.push([p.lat, p.lng]);
        });
      });
    }

    setCalculatedDistance(totalDist);
    setCalculatedMode('দিন অনুযায়ী ট্যুর ট্রেইল');
    setCalculatedTime(`দিন ${dayNumber} এর সম্পূর্ণ যাত্রা`);
    setCalculatedCost('ট্যুর প্ল্যান অনুযায়ী');
    setAnimationPoints(pointsList);

    if (bounds.length > 0) {
      map.fitBounds(L.latLngBounds(bounds), { padding: [50, 50], animate: true, duration: 1.2 });
    }

    // Set map markers with highlighted center day spot
    const lastVisitedSpotId = day.routeSpotIds[day.routeSpotIds.length - 1];
    const firstVisitedSpotId = day.routeSpotIds[0];
    renderAllMarkers(firstVisitedSpotId, lastVisitedSpotId, lastVisitedSpotId);

    // Zoom on details of first spot
    const firstSpotObj = SPOTS.find(s => s.id === lastVisitedSpotId);
    if (firstSpotObj) {
      setSelectedSpotForDetails(firstSpotObj);
    }
  };

  // Play animation of marker traveling along the active route
  const startJourneyAnimation = () => {
    if (animationPoints.length === 0 || !mapInstanceRef.current) return;

    stopJourneyAnimation();
    setIsPlayingAnimation(true);
    setAnimationIndex(0);

    const firstPt = animationPoints[0];
    
    // Create animated radar dot
    const radarIcon = L.divIcon({
      className: 'journey-radar',
      html: `
        <div class="flex items-center justify-center relative">
          <div class="absolute w-10 h-10 rounded-full border-2 border-rose-500 bg-rose-500 opacity-70 animate-ping"></div>
          <div class="w-6 h-6 rounded-full bg-rose-500 border-2 border-white shadow-lg flex items-center justify-center text-[10px]">🚗</div>
        </div>
      `,
      iconSize: [30, 30],
      iconAnchor: [15, 15]
    });

    const marker = L.marker(firstPt, { icon: radarIcon }).addTo(mapInstanceRef.current);
    animationMarkerRef.current = marker;

    let currentIndex = 0;
    
    const intervalTimer = setInterval(() => {
      currentIndex++;
      if (currentIndex >= animationPoints.length) {
        clearInterval(intervalTimer);
        setIsPlayingAnimation(false);
        if (animationMarkerRef.current && mapInstanceRef.current) {
          mapInstanceRef.current.removeLayer(animationMarkerRef.current);
          animationMarkerRef.current = null;
        }
        return;
      }

      setAnimationIndex(currentIndex);
      const nextPt = animationPoints[currentIndex];
      marker.setLatLng(nextPt);
      
      // Pan map along with player slightly
      mapInstanceRef.current?.panTo(nextPt, { animate: true, duration: 0.2 });

    }, 350); // Fluid step timing

    animationTimerRef.current = intervalTimer as unknown as NodeJS.Timeout;
  };

  const stopJourneyAnimation = () => {
    if (animationTimerRef.current) {
      clearInterval(animationTimerRef.current);
      animationTimerRef.current = null;
    }
    if (animationMarkerRef.current && mapInstanceRef.current) {
      mapInstanceRef.current.removeLayer(animationMarkerRef.current);
      animationMarkerRef.current = null;
    }
    setIsPlayingAnimation(false);
  };

  // Set initial plan journey on component mount
  useEffect(() => {
    // Select first day of default 3 days plan on first load
    setTimeout(() => {
      selectTourPlanDayRoute('plan_3_days', 1);
    }, 1200);
  }, []);

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      
      {/* Visual Header */}
      <header className={`border-b px-4 py-3.5 flex flex-col md:flex-row items-center justify-between gap-4 sticky top-0 z-40 backdrop-blur-md shadow-sm ${isDarkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white/90 border-slate-200'}`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-600 flex items-center justify-center text-white shadow-md">
            <Compass className="w-6 h-6 animate-spin-slow" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-rose-500 text-white animate-pulse">2026 আপডেট</span>
              <h1 className="text-xl md:text-2xl font-bold tracking-tight text-slate-100 font-sans" style={{ color: isDarkMode ? '#F8FAFC' : '#1E293B' }}>
                বান্দরবান স্যাটেলাইট ম্যাপ ও ট্রাভেল গাইড
              </h1>
            </div>
            <p className="text-xs text-slate-400 font-sans mt-0.5">সবচেয়ে প্রাচীন ও আধুনিক ট্র্যাকিং স্থানসমূহের স্যাটেলাইট রুট ও দূরত্বের হিসাব</p>
          </div>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          {/* Quick Guide notification */}
          <button 
            onClick={() => setIsGuidelineOpen(prev => !prev)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${isGuidelineOpen ? 'bg-cyan-500/20 text-cyan-400' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>
            <FileText className="w-4 h-4" />
            {isGuidelineOpen ? 'নির্দেশিকা বন্ধ' : 'নির্দেশিকা দেখুন'}
          </button>

          {/* Map Sat Styles Control */}
          <div className="flex bg-slate-800/80 p-0.5 rounded-lg border border-slate-700">
            <button 
              onClick={() => setMapType('satellite')}
              className={`px-3 py-1 rounded text-xs font-medium transition ${mapType === 'satellite' ? 'bg-cyan-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}>
              স্যাটেলাইট দর্শন
            </button>
            <button 
              onClick={() => setMapType('streets')}
              className={`px-3 py-1 rounded text-xs font-medium transition ${mapType === 'streets' ? 'bg-cyan-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}>
              সাধারণ ম্যাপ
            </button>
          </div>

          {/* Visitor Counter Stats */}
          <div className={`flex items-center gap-3.5 px-3 py-1.5 rounded-lg text-xs font-semibold border ${isDarkMode ? 'bg-slate-950/80 border-slate-800 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-700'}`}>
            <div className="flex items-center gap-1.5">
              <Eye className={`w-3.5 h-3.5 ${isDarkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
              <span>ভিজিটর: <strong className={`font-mono ${isDarkMode ? 'text-cyan-400' : 'text-cyan-600'}`}>{totalVisitors.toLocaleString()}</strong></span>
            </div>
            <div className={`h-3.5 w-px ${isDarkMode ? 'bg-slate-800' : 'bg-slate-300'}`} />
            <div className="flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>অনলাইন: <strong className={`font-mono ${isDarkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>{activeUsers}</strong></span>
            </div>
          </div>

          {/* Theme Switcher */}
          <button 
            id="theme-toggle"
            onClick={toggleTheme}
            className="p-2.5 rounded-lg border border-slate-700 hover:bg-slate-800 transition text-cyan-400 hover:text-cyan-300"
            aria-label="Toggle theme">
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5 text-slate-700" />}
          </button>
        </div>
      </header>

      {/* Main Core Viewport */}
      <main className="max-w-7xl mx-auto p-3 md:p-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Left Hand side Panel Controls (lg:col-span-4) */}
        <div className="lg:col-span-5 flex flex-col gap-5">

          {/* STARTING TERMINAL PANEL */}
          <div className={`p-4 rounded-xl border ${isDarkMode ? 'bg-slate-900 border-slate-800 shadow-slate-950/50' : 'bg-white border-slate-200 shadow-md'}`}>
            <div className="flex items-center gap-2 mb-3">
              <Navigation className="w-5 h-5 text-green-500" />
              <h3 className="font-bold text-base">১. যাত্রার সূচনা পয়েন্ট (Starting Terminal)</h3>
            </div>
            
            <div className="mb-3">
              <label className="text-[11px] text-slate-400 font-bold block mb-1.5">আপনার সূচনা শহর ও বিভাগ নির্বাচন করুন:</label>
              <select
                id="start-city-selector"
                value={selectedStartPoint}
                onChange={(e) => {
                  const val = e.target.value;
                  setSelectedStartPoint(val);
                  setRouteFromId(val);
                  setSelectedTransitBus(0);
                }}
                className="w-full bg-slate-950/60 border border-slate-700/85 rounded-lg py-2.5 px-3 text-xs text-slate-200 focus:outline-none focus:border-green-500 font-sans cursor-pointer">
                <option value="dhaka">🏢 ঢাকা (Dhaka Division - Capital)</option>
                <option value="chittagong">⚓ চট্টগ্রাম (Chittagong Division - Transit)</option>
                <option value="mymensingh">🕌 ময়মনসিংহ (Mymensingh Division)</option>
                <option value="sylhet">🍵 সিলেট (Sylhet Division)</option>
                <option value="rajshahi">🥭 রাজশাহী (Rajshahi Division)</option>
                <option value="khulna">🐅 খুলনা (Khulna Division)</option>
                <option value="barisal">🌾 বরিশাল (Barisal Division)</option>
                <option value="rangpur">🥔 রংপুর (Rangpur Division)</option>
                <option value="coxsbazar">🌊 কক্সবাজার (Cox's Bazar - Beach Hub)</option>
                <option value="rangamati">🛶 রাঙ্গামাটি (Rangamati Hill Tract)</option>
                <option value="khagrachhari">⛰️ খাগড়াছড়ি (Khagrachhari Hill Tract)</option>
              </select>
            </div>

            {/* Bus rates extracted directly from the guide PDF */}
            <div className="bg-slate-950/40 p-3 rounded-lg border border-slate-800 text-xs">
              <span className="text-slate-400 font-bold block mb-1">এখান থেকে বাস ও অন্যান্য ভাড়ার চার্ট:</span>
              <div className="flex flex-col gap-2 max-h-[140px] overflow-y-auto">
                {(TRANSPORT_BY_DIVISION[selectedStartPoint] || []).map((bus, idx) => (
                  <div 
                    key={idx}
                    onClick={() => setSelectedTransitBus(idx)} 
                    className={`p-2 rounded cursor-pointer transition border flex justify-between items-center ${selectedTransitBus === idx ? 'bg-cyan-500/15 border-cyan-500/40' : 'bg-slate-900 border-slate-800 hover:bg-slate-800'}`}>
                    <div>
                      <span className="font-bold text-slate-200 block">{bus.operatorBangla}</span>
                      <span className="text-[10px] text-slate-400">{bus.typeBangla}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-cyan-400 font-bold block">{bus.fareBangla}</span>
                      <span className="text-[10px] text-slate-400">{bus.timeBangla}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* INTERACTIVE ROUTE & DISTANCE CALCULATOR */}
          <div className={`p-4 rounded-xl border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Route className="w-5 h-5 text-cyan-500" />
                <h3 className="font-bold text-base">২. ট্রেইল সার্চ ও ম্যাপ ক্যালকুলেটর</h3>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 text-cyan-400 border border-slate-850">G-Maps ডাটা সমতুল্য</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
              <div>
                <label className="text-[11px] text-slate-400 font-bold block mb-1">কোথা থেকে (From):</label>
                <select 
                  value={routeFromId}
                  onChange={(e) => setRouteFromId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700/80 rounded-lg py-2 px-2.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500 cursor-pointer">
                  <optgroup label="যাত্রা শুরু (সমগ্র বাংলাদেশ)">
                    <option value="dhaka">🏢 ঢাকা (Dhaka)</option>
                    <option value="chittagong">⚓ চট্টগ্রাম (Chittagong)</option>
                    <option value="mymensingh">🕌 ময়মনসিংহ (Mymensingh)</option>
                    <option value="sylhet">🍵 সিলেট (Sylhet)</option>
                    <option value="rajshahi">🥭 রাজশাহী (Rajshahi)</option>
                    <option value="khulna">🐅 খুলনা (Khulna)</option>
                    <option value="barisal">🌾 বরিশাল (Barisal)</option>
                    <option value="rangpur">🥔 রংপুর (Rangpur)</option>
                    <option value="coxsbazar">🌊 কক্সবাজার (Cox's Bazar)</option>
                    <option value="rangamati">🛶 রাঙ্গামাটি (Rangamati)</option>
                    <option value="khagrachhari">⛰️ খাগড়াছড়ি (Khagrachhari)</option>
                  </optgroup>
                  <optgroup label="বান্দরবান জোন">
                    <option value="sadar">বান্দরবান সদর শহর</option>
                    <option value="nilachal">নীলাচল পাহাড়</option>
                    <option value="meghla">মেঘলা লেক</option>
                    <option value="goldentemple">স্বর্ণমন্দির</option>
                    <option value="shailopropat">শৈলপ্রপাত Waterfall</option>
                    <option value="prantik_lake">প্রান্তিক লেক</option>
                    <option value="chimbuk">চিম্বুক পাহাড়</option>
                    <option value="nilgiri">নীলগিরি রিসোর্ট</option>
                  </optgroup>
                  <optgroup label="রুমা জোন ট্র্যাকিং">
                    <option value="ruma">রুমা সদর বাজার</option>
                    <option value="boga_lake">বগালেক</option>
                    <option value="keokradong">কেওক্রাডং শৃঙ্গ</option>
                    <option value="jadipai">জাদিপাই ঝরনা</option>
                    <option value="rijhuk">ঋজুক ঝরনা</option>
                    <option value="munlai_para">মুনলাই পাড়া</option>
                    <option value="tinap_saitar">তিনাপ সাইতার</option>
                    <option value="raikhiang_falls">রাইক্ষাং ঝর্ণা ও হ্রদ</option>
                    <option value="darjeeling_para">দার্জিলিংপাড়া</option>
                    <option value="passing_para">পাসিংপাড়া</option>
                    <option value="rumana_para">রুমানাপাড়া</option>
                    <option value="boding_para">বোডিংপাড়া</option>
                    <option value="raikhiang_pukur_para">রাইক্ষাং পুকুর পাড়া</option>
                    <option value="capital_peak">ক্যাপিটাল পিক</option>
                  </optgroup>
                  <optgroup label="থানচি জোন ট্র্যাকিং">
                    <option value="thanchi">থানচি সদর বাজার</option>
                    <option value="remakri">রেমাক্রি বাজার</option>
                    <option value="nafakhum">নাফাখুম জলপ্রপাত</option>
                    <option value="amiakhum">অমিয়াখুম ঝরনা</option>
                    <option value="saka_haphong">সাকাহাফং পর্বত (Saka Haphong)</option>
                    <option value="naikkhamukh">নাইক্ষামুখ খুম</option>
                    <option value="sungsang_para">সুংসাংপাড়া</option>
                    <option value="baklai">বাকলাই পাড়া ও ঝর্ণা</option>
                    <option value="sajai_para">সাজাইপাড়া</option>
                    <option value="tindu">তিন্দু বড়পাথর ও গ্রাম</option>
                  </optgroup>
                  <optgroup label="রোয়াংছড়ি জোন ট্র্যাকিং">
                    <option value="noyacharan_para">নয়াচরণপাড়া</option>
                  </optgroup>
                  <optgroup label="আলীকদম জোন">
                    <option value="alikadam">আলীকদম সদর</option>
                    <option value="marayan-tong">মারায়ন তং পাহাড়</option>
                    <option value="damtua">দামতুয়া জলপ্রপাত</option>
                  </optgroup>
                </select>
              </div>

              <div>
                <label className="text-[11px] text-slate-400 font-bold block mb-1">কোথায় পৌঁছাবেন (To Destination):</label>
                <select 
                  value={routeToId}
                  onChange={(e) => setRouteToId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-705-80 rounded-lg py-2 px-2.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500">
                  <option value="sadar">বান্দরবান সদর শহর</option>
                  <option value="nilachal">নীলাচল পাহাড়</option>
                  <option value="meghla">মেঘলা লেক</option>
                  <option value="goldentemple">স্বর্ণমন্দির (বালাঘাটা)</option>
                  <option value="shailopropat">শৈলপ্রপাত ঝরনা</option>
                  <option value="prantik_lake">প্রান্তিক লেক</option>
                  <option value="chimbuk">চিম্বুক পাহাড়</option>
                  <option value="nilgiri">নীলগিরি রিসোর্ট</option>
                  <option value="ruma">রুমা সদর বাজার</option>
                  <option value="boga_lake">বগালেক (পাহাড়ি হ্রদ)</option>
                  <option value="keokradong">কেওক্রাডং চূড়া</option>
                  <option value="jadipai">জাদিপাই জলপ্রপাত</option>
                  <option value="darjeeling_para">দার্জিলিংপাড়া (বম আদিবাসী গ্রাম)</option>
                  <option value="passing_para">পাসিংপাড়া (সর্বোচ্চ আদিবাসী গ্রাম)</option>
                  <option value="rumana_para">রুমানাপাড়া ট্রেইল</option>
                  <option value="sungsang_para">সুংসাংপাড়া জুম গ্রাম</option>
                  <option value="baklai">বাকলাই পাড়া ও ঝর্ণা</option>
                  <option value="boding_para">বোডিংপাড়া বম গ্রাম</option>
                  <option value="raikhiang_pukur_para">রাইক্ষাং পুকুর পাড়া</option>
                  <option value="sajai_para">সাজাইপাড়া চূড়া</option>
                  <option value="noyacharan_para">নয়াচরণপাড়া (রোয়াংছড়ি)</option>
                  <option value="tindu">তিন্দু বড়পাথর ও গ্রাম</option>
                  <option value="saka_haphong">সাকাহাফং পর্বত (Saka Haphong)</option>
                  <option value="capital_peak">ক্যাপিটাল পিক</option>
                  <option value="naikkhamukh">নাইক্ষামুখ খুম</option>
                  <option value="raikhiang_falls">রাইক্ষাং ঝর্ণা ও হ্রদ</option>
                  <option value="munlai_para">مونلائي মুনলাই গ্রাম</option>
                  <option value="tinap_saitar">তিনাপ সাইতার</option>
                  <option value="rijhuk">ঋজুক ঝরনা</option>
                  <option value="thanchi">থানচি সদর বাজার</option>
                  <option value="remakri">রেমাক্রি বাজার</option>
                  <option value="nafakhum">নাফাখুম জলপ্রপাত</option>
                  <option value="amiakhum">অমিয়াখুম জঙ্গল ঝরনা</option>
                  <option value="vella_khum">ভেলাখুম ল্যান্ডস্কেপ</option>
                  <option value="alikadam">আলীকদম সদর</option>
                  <option value="alis_tunnel">আলীর সুড়ঙ্গ</option>
                  <option value="dim_hill">ডিম পাহাড় চূড়া</option>
                  <option value="marayan-tong">মারায়ন তং</option>
                  <option value="damtua">দামতুয়া জলপ্রপাত</option>
                </select>
              </div>
            </div>

            {/* Calculations Result Box */}
            <div className="bg-slate-950/60 p-3.5 rounded-lg border border-slate-800 text-xs mb-3 flex flex-col gap-2.5">
              <div className="flex items-center justify-between border-b border-slate-800/60 pb-2">
                <span className="text-slate-400 font-medium">রুট লাইন দূরত্ব (মোট):</span>
                <span className="text-sm font-bold text-cyan-400">{calculatedDistance ? `${calculatedDistance} কি.মি. (KM)` : 'সরাসরি'}</span>
              </div>
              <div className="flex items-center justify-between border-b border-slate-800/60 pb-2">
                <span className="text-slate-400 font-medium">প্রত্যাশিত যাতায়াত সময়:</span>
                <span className="font-bold text-slate-100">{calculatedTime || 'সরাসরি'}</span>
              </div>
              <div className="flex items-center justify-between border-b border-slate-800/60 pb-2">
                <span className="text-slate-400 font-medium">গাইড আনুমানিক খরচ:</span>
                <span className="font-bold text-emerald-400">{calculatedCost || 'শর্তসাপেক্ষ'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400 font-medium">প্রধান যাতায়াত মাধ্যম:</span>
                <span className="font-mono text-[11px] bg-slate-900 border border-slate-800 px-2 py-0.5 rounded text-rose-300">
                  {calculatedMode || 'চাঁদের গাড়ি'}
                </span>
              </div>
            </div>

            {/* Play Animation controls */}
            {calculatedDistance && (
              <div className="flex gap-2">
                {!isPlayingAnimation ? (
                  <button 
                    onClick={startJourneyAnimation}
                    className="flex-1 bg-rose-600 hover:bg-rose-500 text-white font-bold py-2 px-3 rounded-lg text-xs flex items-center justify-center gap-1.5 transition shadow">
                    <Play className="w-4 h-4 fill-white" />
                    ম্যাপ যাত্রা অ্যানিমেশন শুরু
                  </button>
                ) : (
                  <button 
                    onClick={stopJourneyAnimation}
                    className="flex-1 bg-yellow-600 hover:bg-yellow-500 text-white font-bold py-2 px-3 rounded-lg text-xs flex items-center justify-center gap-1.5 transition">
                    <Square className="w-4 h-4 fill-white" />
                    অ্যানিমেশন থামান ({animationIndex}/{animationPoints.length})
                  </button>
                )}
              </div>
            )}
          </div>

          {/* ROAD PLAN ITINERARY PICKER (3/5/7 Days) */}
          <div className={`p-4 rounded-xl border ${isDarkMode ? 'bg-slate-900 border-slate-800 shadow shadow-slate-950/40' : 'bg-white border-slate-200'}`}>
            <div className="flex items-center gap-2 mb-3">
              <Calendar className="w-5 h-5 text-rose-500" />
              <h3 className="font-bold text-base">৩. সফর পরিকল্পনা অনুযায়ী রুট (৩/৫/৭ দিন)</h3>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed mb-3">
              নিচের যেকোনো একটি প্রফেশনাল গাইডলাইন সিলেক্ট করুন। দিন টগল করলে ম্যাপে সেইদিনের সমস্ত জিপ রুট, ট্র্যাকিং ট্রেইল এবং নদীপথ সোজাসুজি হাইলাইট হবে।
            </p>

            <div className="grid grid-cols-3 gap-1.5 mb-3">
              {TOUR_PLANS.map((plan) => (
                <button 
                  key={plan.id}
                  onClick={() => selectTourPlanDayRoute(plan.id, 1)}
                  className={`p-2 rounded-lg border text-center transition flex flex-col items-center gap-0.5 ${
                    selectedPlanId === plan.id 
                      ? 'border-rose-500 bg-rose-500/10 text-rose-400' 
                      : 'border-slate-800 bg-slate-950/40 text-slate-300 hover:bg-slate-900'
                  }`}>
                  <span className="text-xs font-bold block">{plan.durationDays} দিন ট্যুর</span>
                  <span className="text-[9px] text-slate-400 block truncate w-full scale-95">বগালেক/নাফাখুম</span>
                </button>
              ))}
            </div>

            {/* Selected Plan Days list */}
            {selectedPlanId && (
              <div className="bg-slate-950/40 p-3 rounded-lg border border-slate-800">
                <div className="flex items-center justify-between border-b border-slate-800/80 pb-2 mb-2">
                  <span className="text-xs font-bold text-slate-300">
                    {TOUR_PLANS.find(p => p.id === selectedPlanId)?.titleBangla}
                  </span>
                  <span className="text-[10px] bg-cyan-500/10 text-cyan-400 px-1.5 py-0.5 rounded border border-cyan-500/20">সহজ রিমোট ট্র্যাকিং</span>
                </div>

                <div className="flex gap-1.5 mb-3 overflow-x-auto pb-1">
                  {TOUR_PLANS.find(p => p.id === selectedPlanId)?.days.map((day) => (
                    <button 
                      key={day.dayNo}
                      onClick={() => selectTourPlanDayRoute(selectedPlanId, day.dayNo)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 transition ${
                        selectedDayNo === day.dayNo 
                          ? 'bg-rose-600 text-white shadow shadow-rose-950/50' 
                          : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
                      }`}>
                      দিন {day.dayNo}
                    </button>
                  ))}
                </div>

                {/* Day highlights checklist */}
                <div className="text-xs space-y-1.5 max-h-[220px] overflow-y-auto pr-1">
                  <span className="font-bold text-rose-400 block border-b border-slate-850 pb-1">🚗 আজকের পূর্ণাঙ্গ দিকনির্দেশনা ও রুটমালা:</span>
                  {TOUR_PLANS.find(p => p.id === selectedPlanId)?.days.find(d => d.dayNo === selectedDayNo)?.activitiesBangla.map((item, idx) => (
                    <div key={idx} className="flex gap-2 items-start text-slate-300 bg-slate-900/60 p-2 rounded border border-slate-800/60">
                      <span className="text-cyan-400 font-bold shrink-0">{idx + 1}.</span>
                      <p className="leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

        </div>

        {/* Right Hand Side Map Space (lg:col-span-8) */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          
          {/* MAP CANVAS CONTAINER */}
          <div className="flex flex-col gap-2 relative">
            
            {/* Visual indicators overlay bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs">
              <div className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse"></span>
                <span className="text-slate-400">সুপারিশকৃত ট্রেইল নেটওয়ার্ক এবং জলধারা</span>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="flex items-center gap-1 font-mono text-[11px] text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> বাস রুট
                </span>
                <span className="flex items-center gap-1 font-mono text-[11px] text-rose-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span> জিপ (চাঁদের গাড়ি)
                </span>
                <span className="flex items-center gap-1 font-mono text-[11px] text-cyan-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span> নদীপথ
                </span>
                <button
                  type="button"
                  id="border-toggle-btn"
                  onClick={() => setShowBorder(prev => !prev)}
                  className={`flex items-center gap-1.5 px-2 py-0.5 rounded border text-[11px] font-sans transition-all cursor-pointer ${
                    showBorder 
                      ? 'bg-red-500/10 border-red-500/80 text-red-400 font-bold' 
                      : 'bg-slate-800/40 border-slate-700 text-slate-500'
                  }`}
                  title="দেশের সীমান্ত রেখা অন বা অফ করতে এখানে চাপ দিন">
                  <span className={`w-2 h-0.5 ${showBorder ? 'bg-red-500 animate-pulse' : 'bg-slate-500'} inline-block`}></span> 
                  আন্তর্জাতিক সীমান্ত: {showBorder ? 'অন' : 'অফ'}
                </button>
              </div>
            </div>

            <div 
              className={`rounded-2xl overflow-hidden border shadow-inner relative z-10 transition-colors duration-300 ${isDarkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-300 bg-slate-200'}`} 
              style={{ height: '480px' }}>
              
              {/* Map Mount Point */}
              <div ref={mapContainerRef} className="w-full h-full" />

              {/* Floating map search widget */}
              <div className="absolute top-3 left-3 z-[1000] max-w-[280px] w-full hidden md:block">
                <div className="relative">
                  <input 
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="পাহাড়, ঝরনা বা হ্রদ খুঁজুন..."
                    className="w-full bg-slate-900/95 text-slate-100 border border-slate-700 rounded-xl py-2 pl-9 pr-4 text-xs focus:outline-none focus:border-cyan-500 shadow-xl backdrop-blur"
                  />
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                </div>

                {searchTerm && (
                  <div className="bg-slate-900/95 max-h-[220px] overflow-y-auto rounded-xl border border-slate-700 mt-1.5 p-1 flex flex-col gap-0.5 shadow-2xl backdrop-blur">
                    {filteredSpots.length > 0 ? (
                      filteredSpots.map((spot) => (
                        <button 
                          key={spot.id}
                          onClick={() => {
                            setRouteToId(spot.id);
                            setSearchTerm('');
                            const map = mapInstanceRef.current;
                            if (map) {
                              map.setView([spot.coordinates.lat, spot.coordinates.lng], 12);
                            }
                          }}
                          className="w-full text-left p-2 rounded-lg hover:bg-slate-800/80 transition flex items-center justify-between text-xs text-slate-200">
                          <div>
                            <span className="font-semibold block">{spot.nameBangla}</span>
                            <span className="text-[10px] text-slate-400">{spot.type === 'waterfall' ? '🌊 জলধারা' : spot.type === 'hill' ? '🏔️ পাহাড় চূড়া' : '🏞️ জলাশয়'} • {spot.nameEnglish}</span>
                          </div>
                          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                        </button>
                      ))
                    ) : (
                      <span className="text-[11px] text-slate-500 p-2 block text-center">উক্ত নামে কোনো ট্রেইল পাওয়া যায়নি</span>
                    )}
                  </div>
                )}
              </div>

              {/* Fixed bottom controls inside map */}
              <div className="absolute bottom-3 right-3 z-[1000] bg-slate-950/85 p-2 rounded-lg border border-slate-700 text-xs flex gap-3 text-white backdrop-blur">
                <span className="flex items-center gap-1.5">
                  <span className="inline-block w-2.5 h-2.5 rounded bg-blue-600"></span> শহর
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="inline-block w-2.5 h-2.5 rounded bg-orange-500"></span> পাহাড়
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="inline-block w-2.5 h-2.5 rounded bg-cyan-400"></span> ঝরনা
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="inline-block w-2.5 h-2.5 rounded bg-emerald-500"></span> হ্রদ
                </span>
              </div>
            </div>
          </div>

          {/* DYNAMIC CARD - DETAILED SPOT COMPASS BRIEFING */}
          {selectedSpotForDetails && (
            <div className={`p-4 rounded-xl border relative overflow-hidden transition-all duration-300 ${isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100 shadow shadow-cyan-950/20' : 'bg-white border-slate-300 text-slate-900 shadow-lg'}`}>
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-cyan-500/10 to-transparent pointer-events-none rounded-full" />
              
              <button 
                onClick={() => setSelectedSpotForDetails(null)}
                className="absolute top-3 right-3 p-1.5 hover:bg-slate-800 rounded-full text-slate-400 hover:text-slate-200 transition text-[11px]">
                ✕ বন্ধ করুন
              </button>

              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg ${isDarkMode ? 'bg-slate-950 text-cyan-400 border border-slate-800' : 'bg-slate-100 text-cyan-600'}`}>
                  {selectedSpotForDetails.type === 'town' ? '🏘️' : selectedSpotForDetails.type === 'waterfall' ? '🌊' : selectedSpotForDetails.type === 'hill' ? '🏔️' : '🏞️'}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-lg">{selectedSpotForDetails.nameBangla}</h3>
                    <span className="px-1.5 py-0.5 rounded bg-cyan-500/15 text-cyan-400 text-[10px] font-bold border border-cyan-500/30 font-sans">
                      {selectedSpotForDetails.type === 'waterfall' ? 'জলধারা' : selectedSpotForDetails.type === 'hill' ? 'পাহাড় চূড়া' : selectedSpotForDetails.type === 'lake' ? 'নিভৃত হ্রদ' : 'পার্বত্য টাউন'}
                    </span>
                  </div>
                  <span className="text-xs text-slate-400 font-mono block mt-0.5">{selectedSpotForDetails.nameEnglish} • সদর থেকে আনুমানিক {selectedSpotForDetails.distanceFromSadarKm}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 text-xs">
                <div className="space-y-2">
                  <p className="leading-relaxed opacity-90">{selectedSpotForDetails.descriptionBangla}</p>
                  
                  {selectedSpotForDetails.tipBangla && (
                    <div className="bg-amber-500/10 text-amber-400 rounded-lg p-2.5 border border-amber-500/20 text-[11px]">
                      <strong>💡 অভিজ্ঞ ট্র্যাকার টিপস:</strong> {selectedSpotForDetails.tipBangla}
                    </div>
                  )}
                </div>

                <div className="bg-slate-950/40 p-3 rounded-lg border border-slate-850 space-y-2 font-sans">
                  <div className="flex justify-between items-center pb-2 border-b border-slate-800/80">
                    <span className="text-slate-400 font-medium">💵 প্রবেশ টিকিট / গাইড অনুমতি:</span>
                    <span className="font-bold text-rose-400">{selectedSpotForDetails.entryFeeBangla}</span>
                  </div>
                  {selectedSpotForDetails.elevationFeet && (
                    <div className="flex justify-between items-center pb-2 border-b border-slate-800/80">
                      <span className="text-slate-400 font-medium">🏔️ সর্বোচ্চ উচ্চতা (সমুদ্রপৃষ্ঠ):</span>
                      <span className="font-bold text-orange-400 font-mono">{selectedSpotForDetails.elevationFeet}</span>
                    </div>
                  )}
                  <div className="flex justify-between items-center pb-2 border-b border-slate-800/80">
                    <span className="text-slate-400 font-medium font-sans">👮 সেনা পারমিট প্রয়োজনীতা:</span>
                    <span className={`font-bold ${selectedSpotForDetails.permitRequired ? 'text-red-400' : 'text-green-400'}`}>
                      {selectedSpotForDetails.permitRequired ? 'হ্যাঁ (রুমা/থানচি ক্যাম্প)' : 'না (মুক্ত প্রবেশ)'}
                    </span>
                  </div>
                  <div className="pt-1">
                    <span className="text-slate-400 block mb-1">🚗 সুপারিশকৃত স্থানীয় বাহন:</span>
                    <p className="text-cyan-300 bg-slate-900 px-2 py-1.5 rounded">{selectedSpotForDetails.transportBangla}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

      </main>

      {/* EMERGENCY MANUALS & DIRECTORIES GRID */}
      <section className="max-w-7xl mx-auto p-4 md:p-5 mt-2">
        
        {/* Toggleable Guidelines notice card */}
        {isGuidelineOpen && (
          <div className="bg-cyan-950/30 p-4 border border-cyan-800/60 rounded-xl mb-6 flex gap-3.5 items-start">
            <AlertTriangle className="w-6 h-6 text-cyan-400 shrink-0 mt-0.5 animate-pulse" />
            <div className="text-xs text-cyan-200">
              <strong className="text-sm text-cyan-400 block mb-1">👮 বান্দরবন ভ্রমণের গুরুত্বপূর্ণ স্থানীয় সেনাশাসন ও নিরাপত্তা প্রটোকল ২০২৬</strong>
              <ul className="list-disc list-inside space-y-1.5 leading-relaxed">
                <li>বগালেক, কেওক্রাডং, নাফাখুম, অমিয়াখুম এবং তাজিংডং ভ্রমণের ক্ষেত্রে <strong>জাতীয় পরিচয়পত্র (NID)</strong> এবং পাসপোর্ট অনুলিপি কমপক্ষে ৬ সেট সাথে রাখুন।</li>
                <li>রুমা বা থানচি সদর বাজারে পৌঁছার সাথে সাথে সেনাক্যাম্প এবং থানায় স্বশরীরে গিয়ে লিখিত অনুমতি বা নাম তালিকাভুক্ত করা অত্যন্ত বাধ্যতামূলক।</li>
                <li>নির্দিষ্ট পর্যটন গাইড সমিতি থেকে লাইসেন্সধারী পাহাড়ী গাইড নির্বাচন ছাড়া কোনো দুর্গম ট্রেইলে প্রবেশ সম্পূর্ণ দণ্ডনীয় অপরাধ।</li>
                <li>পাহাড়ে কোনো এটিএম নেই। প্রয়োজনীয় পর্যাপ্ত নগদ টাকা সাথে রাখুন কারণ মোবাইল নেটওয়ার্ক প্রায়ই সেখানে বিচ্ছিন্ন থাকে।</li>
              </ul>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          
          {/* Packing checklist */}
          <div className={`p-4 rounded-xl border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
            <div className="flex items-center gap-2 mb-3 border-b pb-2 border-slate-800">
              <Briefcase className="w-5 h-5 text-orange-500" />
              <h4 className="font-bold text-sm block">প্যাকিং চেকলিস্ট (পাহাড়ে আবশ্যক)</h4>
            </div>
            
            <div className="space-y-2 max-h-[280px] overflow-y-auto">
              {GUIDE_INFO.packingListBangla.map((item, index) => {
                const isChecked = checkedPacking.includes(item);
                return (
                  <div 
                    key={index}
                    onClick={() => handleTogglePacking(item)}
                    className={`flex items-start gap-2.5 p-2 rounded cursor-pointer transition text-xs border ${
                      isChecked 
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400/90' 
                        : 'bg-slate-950/40 border-slate-805 hover:bg-slate-900 text-slate-300'
                    }`}>
                    <CheckCircle className={`w-4 h-4 shrink-0 transition ${isChecked ? 'text-emerald-500 hover:text-emerald-400' : 'text-slate-600'}`} />
                    <span className={isChecked ? 'line-through' : ''}>{item}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Accommodation Directory */}
          <div className={`p-4 rounded-xl border md:col-span-1 lg:col-span-2 ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
            <div className="flex items-center justify-between mb-3 border-b pb-2 border-slate-800">
              <div className="flex items-center gap-2">
                <Hotel className="w-5 h-5 text-indigo-400" />
                <h4 className="font-bold text-sm">হotel ও রিসোর্ট বুকিং নির্দেশিকা</h4>
              </div>
              <span className="text-[10px] text-slate-400">PDF সোর্স ভিত্তিক</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[280px] overflow-y-auto pr-1">
              {GUIDE_INFO.accommodation.map((hotel) => (
                <div key={hotel.id} className="bg-slate-950/50 p-2.5 rounded-lg border border-slate-800 text-xs flex flex-col justify-between gap-2">
                  <div>
                    <div className="flex justify-between items-start gap-1">
                      <span className="font-bold text-slate-200 block text-sm">{hotel.nameBangla}</span>
                      <span className="px-1.5 py-0.5 rounded text-[9px] bg-indigo-500/15 text-indigo-400 shrink-0 font-sans">{hotel.typeBangla}</span>
                    </div>
                    <span className="text-[10px] text-slate-400 block mt-0.5 truncate">{hotel.locationBangla}</span>
                    <p className="text-slate-300 font-sans mt-2 italic">“{hotel.specialityBangla}”</p>
                  </div>
                  
                  <div className="flex items-center justify-between pt-2 border-t border-slate-850 mt-1">
                    <span className="text-emerald-400 font-bold font-mono">{hotel.rentBangla}</span>
                    <button 
                      onClick={() => handleCopy(hotel.phone, hotel.rentBangla.charCodeAt(0))}
                      className="p-1 px-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 font-mono text-[11px] flex items-center gap-1 transition">
                      <PhoneCall className="w-3 h-3 text-cyan-400" />
                      {hotel.phone}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Emergency contacts and hotlines */}
          <div className={`p-4 rounded-xl border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
            <div className="flex items-center gap-2 mb-3 border-b pb-2 border-slate-800">
              <PhoneCall className="w-5 h-5 text-cyan-500" />
              <h4 className="font-bold text-sm block font-sans">জরুরি সরকারি হটলাইন</h4>
            </div>

            <div className="space-y-2 max-h-[280px] overflow-y-auto">
              {GUIDE_INFO.emergencyContacts.map((contact, index) => (
                <div key={index} className="bg-slate-950/40 p-2.5 rounded-lg border border-slate-805 text-xs flex items-center justify-between gap-2 hover:border-slate-700 transition">
                  <div>
                    <span className="font-semibold text-slate-200 block">{contact.nameBangla}</span>
                  </div>
                  <div className="flex gap-1.5 shrink-0">
                    <button 
                      onClick={() => handleCopy(contact.phone, index)}
                      className="p-1.5 rounded bg-slate-900 hover:bg-slate-800 text-cyan-400 flex items-center gap-1 transition text-[11px] font-mono">
                      {copiedIndex === index ? 'কপি!' : <Copy className="w-3.5 h-3.5" />}
                      {contact.phone}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Famous Food banner */}
        <div className={`p-4 rounded-2xl border text-xs leading-relaxed mt-6 flex flex-col md:flex-row items-center gap-4 ${isDarkMode ? 'bg-gradient-to-r from-cyan-950/25 to-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
          <div className="text-3xl shrink-0">🍲</div>
          <div>
            <strong className="text-sm font-bold text-cyan-400 block mb-1">বান্দরবানের বিখ্যাত ঐতিহ্যবাহী খাবারসমূহ:</strong>
            <p className="text-slate-300">
              পাহাড়ে গেলে অবশ্যই ট্রাই করবেন: <strong>বাঁশ মুরগি (চিং উং চো)</strong> — কচি বাঁশের চোঙের ভেতরে মশাল দিয়ে কয়লায় ফায়ার করা সুস্বাদু চিকেন কারী, 
              <strong> মোরগো ও বম উপজাতিদের হুটকি পিঠা</strong>, পাহাড়ি লাল আঠালো জুম চালের ভাত, কলার থোড় দিয়ে কাঁচা বাটা জুম সালাদ এবং অত্যন্ত চমৎকার বম আদা-চা। 
              জনপ্রিয় রেস্টুরেন্টসমূহের চমৎকার খোঁজখবর রয়েছে উপরের হোটেল সংলগ্ন ডিরেক্টরিতে।
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={`border-t text-xs py-6 mt-8 flex flex-col items-center justify-center gap-2 ${isDarkMode ? 'bg-slate-950 border-slate-850 text-slate-500' : 'bg-slate-100 border-slate-200 text-slate-600'}`}>
        <p className="font-sans text-center">গণপ্রজাতন্ত্রী বাংলাদেশ সরকারের ভ্রমণ বিধি ও বান্দরবন পার্বত্য জেলা পরিষদ আইন মেনে চলুন।</p>
        <p className="font-sans">&copy; ২০২৬ বান্দরবান স্যাটেলাইট সম্পূর্ণ জুম গাইডলাইন। সকল স্বত্ব সংরক্ষিত।</p>
      </footer>
    </div>
  );
}
