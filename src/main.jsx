import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import L from 'leaflet';
import { loadDistricts, states } from 'vardhan-maps/data';
import { indiaPlaces } from './indiaPlaces';
import acropolisCampusPhoto from './assets/acropolis-campus.png';
import {
  ArrowDownUp, ArrowRight, Bookmark, Check, ChevronDown, CircleHelp, Compass,
  Crosshair, ExternalLink, LocateFixed, Map as MapIcon, MapPin, Menu, Mic, Navigation, Pause,
  Play, Route, Search, Send, SlidersHorizontal, Sparkles, Square, Volume2, X, ZoomIn,
} from 'lucide-react';
import 'leaflet/dist/leaflet.css';
import './styles.css';

const places = [
  {name:'Khajuraho Group of Monuments', district:'Chhatarpur', category:'Temple', lat:24.852, lng:79.919, era:'10th century', note:'A UNESCO World Heritage Site celebrated for its sculpted temples.', accent:'ochre', icon:'✳'},
  {name:'Sanchi Stupa', district:'Raisen', category:'Buddhist site', lat:23.479, lng:77.739, era:'3rd century BCE', note:'The Great Stupa and its carved gateways overlook the plains.', accent:'sage', icon:'◉'},
  {name:'Bhimbetka Rock Shelters', district:'Raisen', category:'Cave', lat:22.937, lng:77.612, era:'Prehistoric', note:'Rock shelters preserve some of the earliest known paintings in India.', accent:'clay', icon:'⌁'},
  {name:'Gwalior Fort', district:'Gwalior', category:'Fort', lat:26.229, lng:78.173, era:'8th century', note:'A hilltop fort with palaces, temples, and a striking blue-tile facade.', accent:'blue', icon:'▧'},
  {name:'Orchha Fort Complex', district:'Niwari', category:'Fort', lat:25.352, lng:78.640, era:'16th century', note:'Palaces and cenotaphs framed by the Betwa River.', accent:'clay', icon:'▧'},
  {name:'Mandu — Jahaz Mahal', district:'Dhar', category:'Palace', lat:22.338, lng:75.397, era:'15th century', note:'A lakeside palace set among the historic ruins of Mandu.', accent:'ochre', icon:'⌂'},
  {name:'Udayagiri Caves', district:'Vidisha', category:'Cave', lat:23.526, lng:77.776, era:'5th century', note:'Rock-cut sanctuaries and early Gupta period sculpture.', accent:'sage', icon:'⌁'},
  {name:'Bhojeshwar Temple', district:'Raisen', category:'Temple', lat:23.105, lng:77.579, era:'11th century', note:'An unfinished Shiva temple with a monumental lingam.', accent:'ochre', icon:'✳'},
  {name:'Mahakaleshwar Jyotirlinga', district:'Ujjain', category:'Temple', lat:23.182, lng:75.768, era:'Historic', note:'One of the twelve Jyotirlingas, on the banks of the Shipra.', accent:'ochre', icon:'✳'},
  {name:'Chausath Yogini Temple', district:'Morena', category:'Temple', lat:26.232, lng:78.112, era:'10th century', note:'A hilltop circular shrine with open-air colonnades.', accent:'ochre', icon:'✳'},
  {name:'Bateshwar Temples', district:'Morena', category:'Temple', lat:26.302, lng:78.001, era:'8th–10th century', note:'A restored cluster of sandstone temples in a quiet valley.', accent:'ochre', icon:'✳'},
  {name:'Rani Roopmati Pavilion', district:'Dhar', category:'Palace', lat:22.333, lng:75.399, era:'16th century', note:'A pavilion with expansive views across the Narmada valley.', accent:'clay', icon:'⌂'},
  {name:'Jami Masjid, Mandu', district:'Dhar', category:'Mosque', lat:22.339, lng:75.395, era:'15th century', note:'A grand courtyard mosque inspired by Damascus architecture.', accent:'blue', icon:'▤'},
  {name:'Raisen Fort', district:'Raisen', category:'Fort', lat:23.328, lng:77.786, era:'11th century', note:'Hill fortifications, reservoirs, and temples above the town.', accent:'blue', icon:'▧'},
  {name:'Pachmarhi — Pandav Caves', district:'Narmadapuram', category:'Cave', lat:22.475, lng:78.432, era:'Ancient', note:'Five small rock-cut caves tucked into a hillside.', accent:'sage', icon:'⌁'},
  {name:'Chanderi Fort', district:'Ashoknagar', category:'Fort', lat:24.714, lng:78.138, era:'11th century', note:'A hill fort above a medieval town known for its handloom heritage.', accent:'blue', icon:'▧'},
  {name:'Bawangaja Jain Tirth', district:'Barwani', category:'Jain site', lat:22.253, lng:74.976, era:'Medieval', note:'A colossal rock-cut Adinath figure in the Satpura hills.', accent:'sage', icon:'◉'},
  {name:'Teli Ka Mandir', district:'Gwalior', category:'Temple', lat:26.231, lng:78.169, era:'8th–9th century', note:'A distinctive fusion of north and south Indian temple forms.', accent:'ochre', icon:'✳'},
  {name:'Jahaz Mahal, Chanderi', district:'Ashoknagar', category:'Palace', lat:24.716, lng:78.142, era:'15th century', note:'A palace complex within Chanderi’s historic fortifications.', accent:'clay', icon:'⌂'},
  {name:'Amarkantak — Narmada Udgam', district:'Anuppur', category:'Sacred landscape', lat:22.674, lng:81.760, era:'Sacred site', note:'The source of the Narmada in the Maikal range.', accent:'sage', icon:'≈'},
  {name:'Bandhavgarh Fort', district:'Umaria', category:'Fort', lat:23.701, lng:81.029, era:'Ancient', note:'A forested hill fort within Bandhavgarh Tiger Reserve.', accent:'blue', icon:'▧'},
  {name:'Bhojpur Fort & Temple', district:'Raisen', category:'Temple', lat:23.104, lng:77.574, era:'11th century', note:'Temple ruins and traces of an ambitious medieval dam.', accent:'ochre', icon:'✳'},
  {name:'Rani Durgavati Fort', district:'Jabalpur', category:'Fort', lat:23.130, lng:79.878, era:'16th century', note:'A hilltop site connected with Gond queen Rani Durgavati.', accent:'blue', icon:'▧'},
  {name:'Dhuandhar Falls & Marble Rocks', district:'Jabalpur', category:'Natural heritage', lat:23.132, lng:79.801, era:'Natural landmark', note:'The Narmada narrows through luminous marble cliffs.', accent:'water', icon:'≈'},
  {name:'Tuman Temple Ruins', district:'Katni', category:'Temple', lat:23.931, lng:80.340, era:'Medieval', note:'Stone temple remains in the historic Tripuri region.', accent:'ochre', icon:'✳'},
  {name:'Bharat Bhavan', district:'Bhopal', category:'Museum', lat:23.239, lng:77.399, era:'1982', note:'A multidisciplinary arts centre above Upper Lake.', accent:'plum', icon:'▣'},
  {name:'Tribal Museum, Bhopal', district:'Bhopal', category:'Museum', lat:23.215, lng:77.404, era:'2013', note:'Immersive galleries on the living cultures of MP’s Adivasi communities.', accent:'plum', icon:'▣'},
  {name:'Man Singh Palace', district:'Gwalior', category:'Palace', lat:26.230, lng:78.176, era:'15th century', note:'A Rajput palace with vivid blue and yellow exterior tiles.', accent:'clay', icon:'⌂'},
  {name:'Bhartrihari Caves', district:'Ujjain', category:'Cave', lat:23.191, lng:75.780, era:'Historic', note:'A series of rock-cut caves linked with the poet Bhartrihari.', accent:'sage', icon:'⌁'},
  {name:'Burhanpur Shahi Qila', district:'Burhanpur', category:'Fort', lat:21.310, lng:76.230, era:'16th century', note:'A Mughal-era riverside fort with decorated chambers.', accent:'blue', icon:'▧'},
  {name:'Asirgarh Fort', district:'Burhanpur', category:'Fort', lat:21.470, lng:76.293, era:'Ancient', note:'A strategic hill fort known as the gateway to the Deccan.', accent:'blue', icon:'▧'},
  {name:'Patalpani Waterfall', district:'Indore', category:'Natural heritage', lat:22.505, lng:75.785, era:'Natural landmark', note:'A seasonal cascade in the forested hills southwest of Indore.', accent:'water', icon:'≈'},
  {name:'Acropolis Institute of Technology and Research', district:'Indore', category:'Campus', lat:22.82143, lng:75.94321, era:'Established 2005', note:'A technical education campus on Indore’s bypass near Manglaya Square, with a focus on engineering, research, and innovation.', accent:'blue', icon:'⌂'},
  {name:'Madhav Palace, Shivpuri', district:'Shivpuri', category:'Palace', lat:25.437, lng:77.658, era:'20th century', note:'A palace and hunting lodge overlooking Sakhya Sagar.', accent:'clay', icon:'⌂'},
  {name:'Ajaigarh Fort', district:'Panna', category:'Fort', lat:24.907, lng:80.267, era:'10th century', note:'A Bundela hilltop fort above the Ken valley.', accent:'blue', icon:'▧'},
  {name:'Datiya Palace', district:'Datia', category:'Palace', lat:25.667, lng:78.461, era:'17th century', note:'A seven-storey palace built without timber or iron.', accent:'clay', icon:'⌂'},
  {name:'Ramtirth Temple Complex', district:'Mandsaur', category:'Temple', lat:24.072, lng:75.069, era:'Historic', note:'Historic shrines and step structures on the edge of Mandsaur.', accent:'ochre', icon:'✳'},
  {name:'Bundi Gate, Chanderi', district:'Ashoknagar', category:'Heritage town', lat:24.715, lng:78.136, era:'Medieval', note:'An impressive gateway on the old trade route through Chanderi.', accent:'clay', icon:'▧'},
  {name:'Garhi Padavali', district:'Morena', category:'Temple', lat:26.263, lng:78.069, era:'10th century', note:'A richly carved temple enclosed by fort walls.', accent:'ochre', icon:'✳'},
  {name:'Narsinghgarh Fort', district:'Rajgarh', category:'Fort', lat:23.708, lng:77.099, era:'17th century', note:'A hill fort overlooking the historic Narsinghgarh town.', accent:'blue', icon:'▧'},
  {name:'Sas-Bahu Temples', district:'Gwalior', category:'Temple', lat:26.231, lng:78.175, era:'11th century', note:'Two finely carved temples within Gwalior Fort.', accent:'ochre', icon:'✳'},
  {name:'Kandariya Mahadeva Temple', district:'Chhatarpur', category:'Temple', lat:24.853, lng:79.921, era:'11th century', note:'The largest and most elaborate temple at Khajuraho.', accent:'ochre', icon:'✳'},
  {name:'Raneh Falls', district:'Chhatarpur', category:'Natural heritage', lat:24.925, lng:79.621, era:'Natural landmark', note:'A dramatic canyon cut through multicoloured granite.', accent:'water', icon:'≈'},
];

const allPlaces = [...places.map((place) => ({ ...place, state: 'Madhya Pradesh' })), ...indiaPlaces];
const stateNames = states.features.map((feature) => feature.properties.name).sort((a, b) => a.localeCompare(b));
const categories = ['All categories', 'Fort', 'Temple', 'Cave', 'Palace', 'Museum', 'Mosque', 'Church', 'Campus', 'Buddhist site', 'Jain site', 'Sacred site', 'Natural heritage', 'Sacred landscape', 'Archaeological site', 'Memorial', 'Architecture', 'Monument', 'Heritage town'];
const worshipCategories = ['Temple', 'Mosque', 'Church'];
const fallbackDistricts = ['Agar Malwa','Alirajpur','Anuppur','Ashoknagar','Balaghat','Barwani','Betul','Bhind','Bhopal','Burhanpur','Chhatarpur','Chhindwara','Damoh','Datia','Dewas','Dhar','Dindori','Guna','Gwalior','Harda','Indore','Jabalpur','Jhabua','Katni','Khandwa','Khargone','Mandla','Mandsaur','Morena','Narmadapuram','Narsinghpur','Neemuch','Niwari','Panna','Raisen','Rajgarh','Ratlam','Rewa','Sagar','Satna','Sehore','Seoni','Shahdol','Shajapur','Sheopur','Shivpuri','Sidhi','Singrauli','Tikamgarh','Ujjain','Umaria','Vidisha','Maihar','Mauganj','Pandhurna'];

function distanceKm(origin, destination) {
  const radians = (degrees) => degrees * Math.PI / 180;
  const latDelta = radians(destination.lat - origin.latitude);
  const lngDelta = radians(destination.lng - origin.longitude);
  const a = Math.sin(latDelta / 2) ** 2
    + Math.cos(radians(origin.latitude)) * Math.cos(radians(destination.lat)) * Math.sin(lngDelta / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function guideCue(place) {
  const cues = {
    Temple: 'Take in the approach slowly. Notice the entrance, the way the building meets the surrounding streets or landscape, and the details that catch your eye. This is an active place of worship, so follow local visitor guidance and respect ceremonies.',
    Mosque: 'Pause to take in the approach and the shape of the prayer space. Visitor access and photography rules vary, especially during prayer times, so follow signs and ask before entering restricted areas.',
    Church: 'Notice the exterior first, then look at the light, arches, and decorative details visible from public visitor areas. Respect services and any photography or access guidance.',
    Fort: 'Look for changes in the walls, gates, and views across the surrounding landscape. Stay on marked visitor paths and take care near steep edges or old masonry.',
    Cave: 'Give your eyes a moment to adjust and look for how the rock has been shaped into spaces and details. Stay with marked routes; some cave sites require a local guide.',
    Palace: 'Notice the scale and layout of the complex, then look for visible details in its courtyards, windows, and ornament. Follow the visitor route and photography rules.',
    Museum: 'Move at an unhurried pace and give each gallery or display time to make sense. Check the museum’s current photography and gallery rules.',
    Campus: 'Begin from the campus entrance on the Manglaya Square bypass. Pause only in areas open to visitors and notice the learning spaces and campus layout. This is an active institute: ask reception or security before entering buildings, and follow campus access and photography rules.',
  };
  return cues[place.category] || `Take a moment to look around and notice how this ${place.category.toLowerCase()} sits within its local landscape. Follow on-site signs and current visitor guidance.`;
}

function mapsPlaceUrl(place) {
  const query = `${place.name}, ${place.district}, ${place.state || (place.osm ? 'India' : 'Madhya Pradesh')}, India`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

function mapsDirectionsUrl(place, origin) {
  const params = new URLSearchParams({ api: '1', destination: `${place.lat},${place.lng}`, travelmode: 'driving' });
  if (origin) params.set('origin', `${origin.latitude},${origin.longitude}`);
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

function pinIcon(place, selected = false) {
  return L.divIcon({
    className: 'heritage-marker-wrap',
    html: `<span class="heritage-marker ${place.accent} ${selected ? 'selected' : ''}"><span>${place.icon}</span></span>`,
    iconSize: [30, 36], iconAnchor: [15, 34], popupAnchor: [0, -32],
  });
}

function GuideChat({ place }) {
  const [recording, setRecording] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [lastTurn, setLastTurn] = useState(null);
  const [history, setHistory] = useState([]);
  const [audioUrl, setAudioUrl] = useState('');
  const [draft, setDraft] = useState('');
  const recorderRef = useRef(null);
  const chunksRef = useRef([]);
  const audioRef = useRef(null);
  const placeRef = useRef(place);
  placeRef.current = place;

  useEffect(() => {
    setHistory([]);
    setLastTurn(null);
    setError('');
    setAudioUrl((current) => { if (current) URL.revokeObjectURL(current); return ''; });
  }, [place.name]);

  useEffect(() => () => { recorderRef.current?.stream?.getTracks().forEach((track) => track.stop()); if (audioUrl) URL.revokeObjectURL(audioUrl); }, [audioUrl]);

  const sendRecording = async (blob, mimeType) => {
    if (!blob.size) { setError('No audio was recorded. Please try again.'); return; }
    setBusy(true);
    setError('');
    try {
      const encoded = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = () => reject(new Error('Could not read the recording.'));
        reader.onload = () => resolve(String(reader.result).split(',')[1]);
        reader.readAsDataURL(blob);
      });
      const response = await fetch('/api/guide', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ audio: encoded, mimeType, place: placeRef.current, history }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'The guide is unavailable right now.');
      const nextHistory = [...history, { role: 'user', content: result.question }, { role: 'assistant', content: result.answer }].slice(-8);
      setHistory(nextHistory);
      setLastTurn({ question: result.question, answer: result.answer });
      const binary = atob(result.audio);
      const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
      const nextUrl = URL.createObjectURL(new Blob([bytes], { type: result.mimeType || 'audio/wav' }));
      setAudioUrl((current) => { if (current) URL.revokeObjectURL(current); return nextUrl; });
      window.setTimeout(() => audioRef.current?.play().catch(() => {}), 0);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  };

  const sendText = async (event) => {
    event.preventDefault();
    const question = draft.trim();
    if (!question || busy) return;
    setBusy(true);
    setError('');
    setDraft('');
    try {
      const response = await fetch('/api/guide', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: question, place: placeRef.current, history }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'The guide is unavailable right now.');
      const nextHistory = [...history, { role: 'user', content: result.question || question }, { role: 'assistant', content: result.answer }].slice(-8);
      setHistory(nextHistory);
      setLastTurn({ question: result.question || question, answer: result.answer });
      setAudioUrl((current) => { if (current) URL.revokeObjectURL(current); return ''; });
    } catch (requestError) {
      setDraft(question);
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  };

  const toggleRecording = async () => {
    setError('');
    if (recording && recorderRef.current) {
      recorderRef.current.stop();
      setRecording(false);
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      setError('Microphone recording is not supported in this browser.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mimeType = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4'].find((type) => MediaRecorder.isTypeSupported(type)) || '';
      const recorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
      recorderRef.current = recorder;
      chunksRef.current = [];
      recorder.ondataavailable = (event) => { if (event.data.size) chunksRef.current.push(event.data); };
      recorder.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());
        void sendRecording(new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' }), recorder.mimeType || 'audio/webm');
      };
      recorder.start();
      setRecording(true);
    } catch {
      setError('Allow microphone access to ask the guide a question.');
    }
  };

  return <section className="guide-chat" aria-label="Chat with the English AI guide">
    <div className="guide-chat-title"><span><Mic size={13}/> ASK THE GUIDE</span><span>ENGLISH · GEMINI AI</span></div>
    <p className="guide-chat-copy">Type a question or ask aloud about this place.</p>
    <button className={`guide-mic${recording ? ' is-recording' : ''}`} onClick={toggleRecording} disabled={busy}>
      <Mic size={14}/>{recording ? 'Finish question' : busy ? 'Preparing reply…' : 'Ask in English'}
    </button>
    {recording && <span className="guide-recording-label" aria-live="polite">Listening · tap to finish</span>}
    {error && <p className="guide-chat-error" role="status">{error}</p>}
    {history.length > 0 && <div className="guide-chat-thread" aria-live="polite">{history.map((turn, index) => <p className={`guide-chat-message ${turn.role}`} key={`${index}-${turn.role}`}><b>{turn.role === 'assistant' ? 'Guide' : 'You'}</b>{turn.content}</p>)}{lastTurn && audioUrl && <audio ref={audioRef} controls src={audioUrl} aria-label="Spoken guide reply"/>}</div>}
    <form className="guide-chat-form" onSubmit={sendText}><input aria-label="Ask the AI guide a question" value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Ask about the history…" maxLength={700}/><button type="submit" disabled={busy || !draft.trim()} aria-label="Send question"><Send size={14}/></button></form>
    <p className="guide-chat-footnote">Microphone access is only used when you tap Ask in English. AI answers can be mistaken; confirm visitor details on site.</p>
  </section>;
}

function App() {
  const mapRef = useRef(null);
  const utteranceRef = useRef(null);
  const speechQueueRef = useRef([]);
  const speechDelayRef = useRef(null);
  const locationLayerRef = useRef(null);
  const layerRef = useRef(null);
  const stateLayerRef = useRef(null);
  const viewRef = useRef('India');
  const markerRef = useRef(null);
  const markerByPlace = useRef(new Map());
  const worshipCacheRef = useRef(new Map());
  const wikipediaCacheRef = useRef(new Map());
  const guideRequestRef = useRef(0);
  const autoPlayedStopRef = useRef(null);
  const mapContainer = useRef(null);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All categories');
  const [district, setDistrict] = useState('All districts');
  const [districts, setDistricts] = useState(fallbackDistricts);
  const [worshipPlaces, setWorshipPlaces] = useState([]);
  const [worshipStatus, setWorshipStatus] = useState('idle');
  const [mapViewRevision, setMapViewRevision] = useState(0);
  const [geoError, setGeoError] = useState(false);
  const [selected, setSelected] = useState(null);
  const [audioGuide, setAudioGuide] = useState(null);
  const [wikipediaGuide, setWikipediaGuide] = useState(null);
  const [availableVoices, setAvailableVoices] = useState([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState('');
  const [speechRate, setSpeechRate] = useState(0.9);
  const [locationStatus, setLocationStatus] = useState('idle');
  const [locationError, setLocationError] = useState('');
  const [userLocation, setUserLocation] = useState(null);
  const [tourStops, setTourStops] = useState([]);
  const [tourIndex, setTourIndex] = useState(0);
  const [tourActive, setTourActive] = useState(false);
  const [tourArrivalStatus, setTourArrivalStatus] = useState('');
  const [sitePhoto, setSitePhoto] = useState(null);
  const [photoStatus, setPhotoStatus] = useState('idle');
  const [view, setView] = useState('India');
  const [saved, setSaved] = useState([]);
  const [openMenu, setOpenMenu] = useState(null);
  const [mobilePanel, setMobilePanel] = useState(false);

  useEffect(() => {
    const synthesis = window.speechSynthesis;
    if (!synthesis) return undefined;
    const loadVoices = () => {
      const englishVoices = synthesis.getVoices().filter((voice) => voice.lang.toLowerCase().startsWith('en'));
      englishVoices.sort((left, right) => {
        const score = (voice) => (voice.lang.toLowerCase() === 'en-in' ? 3 : 0)
          + (/natural|online/i.test(voice.name) ? 5 : 0)
          + (/google/i.test(voice.name) ? 2 : 0)
          + (!voice.localService ? 1 : 0);
        return score(right) - score(left);
      });
      setAvailableVoices(englishVoices);
      setSelectedVoiceURI((current) => current || englishVoices[0]?.voiceURI || '');
    };
    loadVoices();
    synthesis.addEventListener?.('voiceschanged', loadVoices);
    return () => synthesis.removeEventListener?.('voiceschanged', loadVoices);
  }, []);

  const filtered = useMemo(() => [...allPlaces, ...worshipPlaces].filter((place) => {
    const matchesQuery = `${place.name} ${place.district} ${place.state} ${place.category} ${place.note}`.toLowerCase().includes(query.toLowerCase().trim());
    const matchesCategory = category === 'All categories' || place.category === category || (category === 'Temple' && place.category === 'Jain site');
    const matchesRegion = view === 'India'
      ? (district === 'All districts' || place.state === district)
      : (place.state === 'Madhya Pradesh' && (district === 'All districts' || place.district === district));
    return matchesQuery && matchesCategory && matchesRegion;
  }), [query, category, district, view, worshipPlaces]);

  useEffect(() => {
    if (!worshipCategories.includes(category)) {
      setWorshipPlaces([]);
      setWorshipStatus('idle');
      return undefined;
    }
    const map = mapRef.current;
    if (!map) return undefined;
    if (map.getZoom() < 9) {
      setWorshipPlaces([]);
      setWorshipStatus('zoom');
      return undefined;
    }

    const bounds = map.getBounds();
    const bbox = [bounds.getSouth(), bounds.getWest(), bounds.getNorth(), bounds.getEast()]
      .map((coordinate) => coordinate.toFixed(4)).join(',');
    const cacheKey = `${category}:${bbox}`;
    const cached = worshipCacheRef.current.get(cacheKey);
    if (cached) {
      setWorshipPlaces(cached);
      setWorshipStatus('ready');
      return undefined;
    }

    const selectors = {
      Temple: `nwr["amenity"="place_of_worship"]["religion"~"^hindu$",i](${bbox}); nwr["amenity"="temple"](${bbox});`,
      Mosque: `nwr["amenity"="place_of_worship"]["religion"~"^muslim$",i](${bbox}); nwr["amenity"="mosque"](${bbox});`,
      Church: `nwr["amenity"="place_of_worship"]["religion"~"^christian$",i](${bbox}); nwr["amenity"="church"](${bbox}); nwr["building"~"^(church|cathedral|chapel)$"]["amenity"="place_of_worship"](${bbox});`,
    };
    const controller = new AbortController();
    setWorshipPlaces([]);
    setWorshipStatus('loading');
    const debounce = window.setTimeout(() => {
      const overpassQuery = `[out:json][timeout:25];(${selectors[category]});out center tags;`;
      const requestMappedPlaces = async (endpoint) => {
        const requestController = new AbortController();
        let timedOut = false;
        const abortWithParent = () => requestController.abort();
        controller.signal.addEventListener('abort', abortWithParent, { once: true });
        const timeoutId = window.setTimeout(() => { timedOut = true; requestController.abort(); }, 12000);
        try {
          const response = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
            body: new URLSearchParams({ data: overpassQuery }),
            signal: requestController.signal,
          });
          if (!response.ok) throw new Error('OpenStreetMap query unavailable');
          return await response.json();
        } catch (error) {
          if (timedOut) throw new Error('OpenStreetMap query timed out');
          throw error;
        } finally {
          window.clearTimeout(timeoutId);
          controller.signal.removeEventListener('abort', abortWithParent);
        }
      };
      requestMappedPlaces('https://overpass-api.de/api/interpreter')
        .catch((error) => {
          if (error.name === 'AbortError') throw error;
          return requestMappedPlaces('https://overpass.kumi.systems/api/interpreter');
        })
        .catch((error) => {
          if (error.name === 'AbortError') throw error;
          return requestMappedPlaces('https://overpass.private.coffee/api/interpreter');
        })
        .then((data) => {
          const accent = category === 'Temple' ? 'ochre' : category === 'Mosque' ? 'blue' : 'plum';
          const icon = category === 'Temple' ? '✳' : category === 'Mosque' ? '☾' : '✝';
          const region = view === 'Madhya Pradesh' ? 'Madhya Pradesh' : district === 'All districts' ? '' : district;
          const placesFromOSM = (data.elements || []).map((element) => {
            const lat = element.lat ?? element.center?.lat;
            const lng = element.lon ?? element.center?.lon;
            if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
            const tags = element.tags || {};
            const hasName = Boolean(tags.name || tags['name:en']);
            const name = tags.name || tags['name:en'] || `Unnamed ${category.toLowerCase()}`;
            const districtName = tags['addr:district'] || tags['addr:city'] || (view === 'Madhya Pradesh' && district !== 'All districts' ? district : 'Map area');
            return {
              id: `osm-${element.type}-${element.id}`, osm: true, hasName, name, district: districtName,
              state: region, category, lat, lng, era: 'OpenStreetMap record',
              note: `A ${category.toLowerCase()} mapped by OpenStreetMap contributors. Site history and visitor access are not confirmed by this map.`,
              accent, icon,
            };
          }).filter(Boolean);
          worshipCacheRef.current.set(cacheKey, placesFromOSM);
          if (worshipCacheRef.current.size > 16) worshipCacheRef.current.delete(worshipCacheRef.current.keys().next().value);
          setWorshipPlaces(placesFromOSM);
          setWorshipStatus('ready');
        })
        .catch((error) => {
          if (error.name !== 'AbortError') {
            setWorshipPlaces([]);
            setWorshipStatus('error');
          }
        });
    }, 350);
    return () => { window.clearTimeout(debounce); controller.abort(); };
  }, [category, mapViewRevision, view, district]);

  useEffect(() => {
    const map = L.map(mapContainer.current, { zoomControl: false, scrollWheelZoom: true, preferCanvas: true }).setView([22.7, 79.4], 4.45);
    mapRef.current = map;
    const onMapMove = () => setMapViewRevision((revision) => revision + 1);
    map.on('moveend', onMapMove);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);
    markerRef.current = L.layerGroup().addTo(map);
    locationLayerRef.current = L.layerGroup().addTo(map);
    stateLayerRef.current = L.geoJSON(states, {
      style: () => ({ color: '#68765f', weight: 1.25, opacity: 0.82, fillColor: '#dce6d3', fillOpacity: 0.08 }),
      onEachFeature(feature, layer) {
        const name = feature.properties.name;
        layer.bindTooltip(name, { sticky: true, className: 'district-tooltip', direction: 'center' });
        layer.on('click', () => { setView('India'); setDistrict(name); setSelected(null); setOpenMenu(null); });
      },
    });

    loadDistricts('Madhya Pradesh', { resolution: 'high' })
      .then((geojson) => {
        const sourceFeatures = Array.isArray(geojson) ? geojson : (geojson.features || []);
        const features = sourceFeatures.map((feature) => ({
          ...feature,
          properties: { ...feature.properties, district: feature.properties.name },
        }));
        const normalizedGeojson = { ...geojson, features };
        const names = [...new Set(features.map((feature) => feature.properties.district).filter(Boolean))];
        if (names.length) setDistricts([...new Set([...names, 'Maihar', 'Mauganj', 'Pandhurna'])].sort((a, b) => a.localeCompare(b)));
        layerRef.current = L.geoJSON(normalizedGeojson, {
          style: () => ({ color: '#596b51', weight: 1.4, opacity: 0.77, fillColor: '#dce6d3', fillOpacity: 0.12 }),
          onEachFeature(feature, layer) {
            const name = feature.properties.district || 'Madhya Pradesh';
            layer.bindTooltip(name, { sticky: true, className: 'district-tooltip', direction: 'center' });
            layer.on('click', () => { setDistrict(name); setOpenMenu(null); });
          },
        });
        if (viewRef.current === 'Madhya Pradesh') layerRef.current.addTo(map);
        if (viewRef.current === 'Madhya Pradesh') map.fitBounds(layerRef.current.getBounds().pad(0.1), {
          paddingTopLeft: [420, 90], paddingBottomRight: [95, 48], maxZoom: 7.1,
        });
      })
      .catch(() => setGeoError(true));

    return () => { map.off('moveend', onMapMove); map.remove(); };
  }, []);

  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  useEffect(() => {
    if (!selected) {
      setSitePhoto(null);
      setPhotoStatus('idle');
      return undefined;
    }
    if (selected.osm && !selected.hasName) {
      setSitePhoto(null);
      setPhotoStatus('unavailable');
      return undefined;
    }
    if (selected.name === 'Acropolis Institute of Technology and Research') {
      setSitePhoto({ url: acropolisCampusPhoto, title: 'Acropolis campus photo', artist: 'Provided by user', provider: 'USER-PROVIDED PHOTO' });
      setPhotoStatus('ready');
      return undefined;
    }
    const controller = new AbortController();
    setSitePhoto(null);
    setPhotoStatus('loading');
    const ignoredPhotoWords = new Set(['group', 'monuments', 'monument', 'temple', 'temples', 'fort', 'complex', 'caves', 'cave', 'palace', 'museum', 'falls', 'rock', 'shelters', 'the']);
    const isAcropolisCampus = selected.name === 'Acropolis Institute of Technology and Research';
    const photoKeyword = isAcropolisCampus ? 'Acropolis Institute of Technology and Research Indore campus' : selected.name
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .split(/[^\p{L}\p{N}]+/u)
      .find((word) => word.length > 3 && !ignoredPhotoWords.has(word.toLowerCase())) || selected.district;
    const params = new URLSearchParams({
      action: 'query', generator: 'search', gsrnamespace: '6',
      gsrsearch: photoKeyword,
      gsrlimit: '8', prop: 'imageinfo', iiprop: 'url|extmetadata', iiurlwidth: '1400',
      format: 'json', origin: '*',
    });
    fetch(`https://commons.wikimedia.org/w/api.php?${params}`, { signal: controller.signal })
      .then((response) => { if (!response.ok) throw new Error('Photo search unavailable'); return response.json(); })
      .then((data) => {
        const pages = Object.values(data.query?.pages || {}).sort((left, right) => (left.index || 0) - (right.index || 0));
        const relevantPages = pages.filter((page) => {
          const title = page.title || '';
          const isCampusPhoto = !isAcropolisCampus || (/acropolis/i.test(title) && /(indore|institute|campus)/i.test(title));
          return isCampusPhoto && !/(airport|hotel|railway|logo|map|route|signboard)/i.test(title);
        });
        const suitable = relevantPages.find((page) => page.imageinfo?.[0]?.thumburl && true)
          || pages.find((page) => page.imageinfo?.[0]?.thumburl && true);
        if (!suitable) throw new Error('No matching photo found');
        const image = suitable.imageinfo[0];
        const metadata = image.extmetadata || {};
        const decode = (value = '') => new DOMParser().parseFromString(value, 'text/html').body.textContent.trim();
        setSitePhoto({
          url: image.thumburl,
          title: suitable.title.replace(/^File:/, ''),
          page: `https://commons.wikimedia.org/wiki/${encodeURIComponent(suitable.title.replaceAll(' ', '_'))}`,
          artist: decode(metadata.Artist?.value || metadata.Credit?.value || ''),
          license: decode(metadata.LicenseShortName?.value || ''),
        });
        setPhotoStatus('ready');
      })
      .catch((error) => {
        if (error.name !== 'AbortError') {
          setSitePhoto(null);
          setPhotoStatus('unavailable');
        }
      });
    return () => controller.abort();
  }, [selected]);

  useEffect(() => {
    if (!markerRef.current || !mapRef.current) return;
    markerRef.current.clearLayers();
    markerByPlace.current.clear();
    filtered.forEach((place) => {
      const marker = L.marker([place.lat, place.lng], { icon: pinIcon(place, selected?.name === place.name) });
      marker.on('click', () => setSelected(place));
      markerRef.current.addLayer(marker);
      markerByPlace.current.set(place.id || place.name, marker);
    });
  }, [filtered, selected, worshipPlaces]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    viewRef.current = view;
    if (view === 'India') {
      if (selected) {
        if (layerRef.current && map.hasLayer(layerRef.current)) map.removeLayer(layerRef.current);
        if (stateLayerRef.current && !map.hasLayer(stateLayerRef.current)) stateLayerRef.current.addTo(map);
        map.flyTo([selected.lat, selected.lng], 9, { duration: 0.75 });
        return;
      }
      if (layerRef.current && map.hasLayer(layerRef.current)) map.removeLayer(layerRef.current);
      if (stateLayerRef.current && !map.hasLayer(stateLayerRef.current)) stateLayerRef.current.addTo(map);
      const stateLayers = stateLayerRef.current?.getLayers() || [];
      const selectedStateLayer = district === 'All districts'
        ? null
        : stateLayers.find((featureLayer) => featureLayer.feature.properties.name === district) || null;
      const countryBounds = selectedStateLayer?.getBounds() || stateLayerRef.current?.getBounds();
      if (countryBounds?.isValid()) map.flyToBounds(countryBounds.pad(selectedStateLayer ? 0.15 : 0.04), { duration: 0.8, paddingTopLeft: [420, 90], paddingBottomRight: [90, 45], maxZoom: selectedStateLayer ? 7 : 5.2 });
      else map.flyTo([22.7, 79.4], 4.45, { duration: 0.8 });
      return;
    }
    if (stateLayerRef.current && map.hasLayer(stateLayerRef.current)) map.removeLayer(stateLayerRef.current);
    if (layerRef.current && !map.hasLayer(layerRef.current)) layerRef.current.addTo(map);
    if (selected) {
      map.flyTo([selected.lat, selected.lng], 10, { duration: 0.75 });
    } else if (district !== 'All districts' && layerRef.current) {
      const match = layerRef.current.getLayers().find((featureLayer) => featureLayer.feature.properties.district === district);
      if (match) map.flyToBounds(match.getBounds().pad(0.9), { duration: 0.7, maxZoom: 9 });
      else {
        const place = allPlaces.find((candidate) => candidate.district === district && candidate.state === 'Madhya Pradesh');
        if (place) map.flyTo([place.lat, place.lng], 8, { duration: 0.7 });
      }
    } else if (view === 'Madhya Pradesh' && layerRef.current) {
      map.flyToBounds(layerRef.current.getBounds().pad(0.1), { duration: 0.8, maxZoom: 7.1, paddingTopLeft: [420, 90], paddingBottomRight: [95, 48] });
    } else {
      map.flyTo([23.55, 78.55], 6.35, { duration: 0.8 });
    }
  }, [view, district, selected]);

  const goToPlace = (place) => {
    setSelected(place);
    setView(place.state === 'Madhya Pradesh' ? 'Madhya Pradesh' : 'India');
    setDistrict(place.state === 'Madhya Pradesh' ? place.district : place.state || 'All districts');
    mapRef.current?.flyTo([place.lat, place.lng], 10, { duration: 0.75 });
    setMobilePanel(false);
  };

  const toggleSave = (name) => setSaved((old) => old.includes(name) ? old.filter((item) => item !== name) : [...old, name]);

  const getNearbyStops = (origin) => allPlaces
    .map((place) => ({ ...place, distance: distanceKm(origin, place) }))
    .sort((left, right) => left.distance - right.distance)
    .slice(0, 5);

  const requestLocation = (startTour = false) => {
    if (!navigator.geolocation) {
      setLocationStatus('error');
      setLocationError('GPS location is not available in this browser.');
      return;
    }
    setLocationStatus('locating');
    setLocationError('');
    navigator.geolocation.getCurrentPosition((position) => {
      const origin = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        accuracy: position.coords.accuracy || 0,
      };
      setUserLocation(origin);
      setLocationStatus('ready');
      const stops = getNearbyStops(origin);
      setTourStops(stops);
      setTourIndex(0);
      if (locationLayerRef.current) {
        locationLayerRef.current.clearLayers();
        L.circle([origin.latitude, origin.longitude], {
          radius: Math.max(30, Math.min(origin.accuracy, 2500)),
          color: '#557760', weight: 1, fillColor: '#7fa78b', fillOpacity: 0.12,
        }).addTo(locationLayerRef.current);
        L.circleMarker([origin.latitude, origin.longitude], {
          radius: 8, color: '#fff', weight: 3, fillColor: '#436856', fillOpacity: 1,
        }).bindTooltip('Your location').addTo(locationLayerRef.current);
      }
      if (startTour && stops.length) {
        setTourActive(true);
        autoPlayedStopRef.current = null;
        setTourArrivalStatus(`Your guide will start automatically when you arrive within 150 m of ${stops[0].name}.`);
        setSelected(stops[0]);
        setView(stops[0].state === 'Madhya Pradesh' ? 'Madhya Pradesh' : 'India');
        setDistrict(stops[0].state === 'Madhya Pradesh' ? stops[0].district : stops[0].state);
        mapRef.current?.flyTo([stops[0].lat, stops[0].lng], 9, { duration: 0.8 });
      }
      if (!startTour) mapRef.current?.flyTo([origin.latitude, origin.longitude], 8, { duration: 0.8 });
    }, (error) => {
      setLocationStatus('error');
      if (error.code === error.PERMISSION_DENIED) setLocationError('Location permission was denied. Allow location for this site in your browser settings to start the tour.');
      else if (error.code === error.TIMEOUT) setLocationError('Could not get a GPS fix in time. Try again where you have a clearer signal.');
      else setLocationError('Your location could not be determined. Check device location and try again.');
    }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 });
  };

  const startNearbyTour = () => {
    if (userLocation) {
      const stops = getNearbyStops(userLocation);
      setTourStops(stops);
      setTourIndex(0);
      setTourActive(true);
      if (stops[0]) {
        autoPlayedStopRef.current = null;
        setTourArrivalStatus(`Your guide will start automatically when you arrive within 150 m of ${stops[0].name}.`);
        setSelected(stops[0]);
        setView(stops[0].state === 'Madhya Pradesh' ? 'Madhya Pradesh' : 'India');
        setDistrict(stops[0].state === 'Madhya Pradesh' ? stops[0].district : stops[0].state);
        mapRef.current?.flyTo([stops[0].lat, stops[0].lng], 9, { duration: 0.8 });
      }
      return;
    }
    requestLocation(true);
  };

  const advanceTour = () => {
    if (tourIndex >= tourStops.length - 1) {
      setTourActive(false);
      setTourIndex(0);
      setTourArrivalStatus('Tour finished. Start again whenever you are ready.');
      stopAudioGuide();
      return;
    }
    stopAudioGuide();
    const nextIndex = tourIndex + 1;
    setTourIndex(nextIndex);
    autoPlayedStopRef.current = null;
    setTourArrivalStatus(`Your guide will start automatically when you arrive within 150 m of ${tourStops[nextIndex].name}.`);
    setSelected(tourStops[nextIndex]);
    setView(tourStops[nextIndex].state === 'Madhya Pradesh' ? 'Madhya Pradesh' : 'India');
    setDistrict(tourStops[nextIndex].state === 'Madhya Pradesh' ? tourStops[nextIndex].district : tourStops[nextIndex].state);
    mapRef.current?.flyTo([tourStops[nextIndex].lat, tourStops[nextIndex].lng], 9, { duration: 0.8 });
  };

  const formatDistance = (kilometers) => kilometers < 1
    ? `${Math.round(kilometers * 1000)} m`
    : `${kilometers.toFixed(kilometers < 10 ? 1 : 0)} km`;

  const stopAudioGuide = () => {
    guideRequestRef.current += 1;
    utteranceRef.current = null;
    speechQueueRef.current = [];
    window.clearTimeout(speechDelayRef.current);
    window.speechSynthesis?.cancel();
    setAudioGuide(null);
  };

  const loadWikipediaGuide = async (place) => {
    const cacheKey = place.name;
    if (wikipediaCacheRef.current.has(cacheKey)) return wikipediaCacheRef.current.get(cacheKey);
    const search = new URL('https://en.wikipedia.org/w/api.php');
    search.search = new URLSearchParams({ action: 'query', list: 'search', srsearch: `${place.name} ${place.district}`, srlimit: '5', format: 'json', origin: '*' });
    const searchResponse = await fetch(search);
    if (!searchResponse.ok) throw new Error('Wikipedia search failed');
    const searchData = await searchResponse.json();
    const candidates = searchData.query?.search || [];
    const normalizedName = place.name.toLowerCase().replace(/[^a-z0-9 ]/g, '').trim();
    const match = candidates.find((item) => {
      const title = item.title.toLowerCase().replace(/[^a-z0-9 ]/g, '').trim();
      return title.includes(normalizedName) || normalizedName.includes(title);
    }) || candidates[0];
    if (!match) throw new Error('No Wikipedia article found');
    const articleUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(match.title.replaceAll(' ', '_'))}`;
    const articleResponse = await fetch(articleUrl);
    if (!articleResponse.ok) throw new Error('Wikipedia article unavailable');
    const article = await articleResponse.json();
    const summary = { title: article.title || match.title, extract: article.extract, url: article.content_urls?.desktop?.page || `https://en.wikipedia.org/wiki/${encodeURIComponent(match.title.replaceAll(' ', '_'))}` };
    if (!summary.extract) throw new Error('Wikipedia summary unavailable');
    wikipediaCacheRef.current.set(cacheKey, summary);
    return summary;
  };

  const playAudioGuide = async (place) => {
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
      setAudioGuide({ place: place.name, status: 'unavailable' });
      return;
    }

    const player = window.speechSynthesis;
    if (audioGuide?.place === place.name && audioGuide.status === 'speaking') {
      player.pause();
      setAudioGuide({ place: place.name, status: 'paused' });
      return;
    }
    if (audioGuide?.place === place.name && audioGuide.status === 'paused') {
      player.resume();
      setAudioGuide({ place: place.name, status: 'speaking' });
      return;
    }
    if (audioGuide?.place === place.name && audioGuide.status === 'loading') return;

    const requestId = ++guideRequestRef.current;
    utteranceRef.current = null;
    speechQueueRef.current = [];
    window.clearTimeout(speechDelayRef.current);
    player.cancel();
    const location = `${place.district}, ${place.state || (place.osm ? 'India' : 'Madhya Pradesh')}, India`;
    setAudioGuide({ place: place.name, status: 'loading' });
    setWikipediaGuide({ place: place.name, status: 'loading' });
    let wiki = null;
    try {
      wiki = await loadWikipediaGuide(place);
      setWikipediaGuide({ place: place.name, status: 'ready', ...wiki });
    } catch {
      setWikipediaGuide({ place: place.name, status: 'unavailable' });
    }
    if (requestId !== guideRequestRef.current) return;
    speechQueueRef.current = [
      `Welcome to ${place.name}. This ${place.category.toLowerCase()} is in ${location}.`,
      `${place.note} The site dates to or is associated with ${place.era}.`,
      ...(wiki ? [`For more historical context, Wikipedia describes ${wiki.title}. ${wiki.extract}`] : []),
      guideCue(place),
      'For the route, use the Google Maps directions on this page. Opening hours, entry rules, and access can change, so check local information before you travel.',
    ];
    const voice = availableVoices.find((candidate) => candidate.voiceURI === selectedVoiceURI) || availableVoices[0] || null;
    const speakNext = () => {
      const text = speechQueueRef.current.shift();
      if (!text) {
        utteranceRef.current = null;
        setAudioGuide(null);
        return;
      }
      const narration = new SpeechSynthesisUtterance(text);
      narration.lang = voice?.lang || 'en-IN';
      narration.rate = speechRate;
      narration.pitch = 1;
      narration.volume = 1;
      narration.voice = voice;
      narration.onstart = () => {
        if (utteranceRef.current === narration) setAudioGuide({ place: place.name, status: 'speaking' });
      };
      narration.onend = () => {
        if (utteranceRef.current === narration) speechDelayRef.current = window.setTimeout(speakNext, 140);
      };
      narration.onerror = (event) => {
        if (utteranceRef.current === narration && !['interrupted', 'canceled'].includes(event.error)) {
          utteranceRef.current = null;
          speechQueueRef.current = [];
          setAudioGuide({ place: place.name, status: 'error' });
        }
      };
      utteranceRef.current = narration;
      player.speak(narration);
    };
    speakNext();
  };

  useEffect(() => {
    const stop = tourStops[tourIndex];
    if (!tourActive || !navigator.geolocation || !stop) return undefined;
    const watchId = navigator.geolocation.watchPosition((position) => {
      const origin = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        accuracy: position.coords.accuracy || 0,
      };
      setUserLocation(origin);
      if (distanceKm(origin, stop) <= 0.15 && autoPlayedStopRef.current !== stop.name) {
        autoPlayedStopRef.current = stop.name;
        setTourArrivalStatus(`You’ve arrived at ${stop.name}. Starting its audio guide.`);
        setSelected(stop);
        playAudioGuide(stop);
      }
    }, () => setTourArrivalStatus('GPS signal was lost. The guide will start when your location is available.'), {
      enableHighAccuracy: true, maximumAge: 10000, timeout: 20000,
    });
    return () => navigator.geolocation.clearWatch(watchId);
  }, [tourActive, tourStops, tourIndex]);

  return <main className="app-shell">
    <header className="topbar">
      <a className="brand" href="#" aria-label="Heritage Hop home" onClick={(event) => { event.preventDefault(); setView('India'); setDistrict('All districts'); setSelected(null); }}>
        <span className="brand-mark"><MapIcon size={18} strokeWidth={1.7}/><i /></span>
        <span className="brand-copy"><strong>HERITAGE HOP</strong><span>MADE FOR THE CURIOUS</span></span>
      </a>
      <div className="topbar-center"><span className="live-dot" /> FIELD GUIDE <span className="topbar-divider">/</span> {view === 'India' ? 'INDIA' : 'MADHYA PRADESH'}</div>
      <div className="topbar-actions"><button className="top-link" onClick={() => { setCategory('All categories'); setDistrict('All districts'); setQuery(''); setSelected(null); setView('India'); }}>Explore</button><button className="icon-button help-button" title="About this map" onClick={() => setOpenMenu(openMenu === 'about' ? null : 'about')}><CircleHelp size={18}/></button><button className="menu-button" aria-label="Open places" onClick={() => setMobilePanel(!mobilePanel)}><Menu size={18}/></button></div>
    </header>

    <section className="map-stage">
      <div ref={mapContainer} className="map-canvas" aria-label="Interactive map of heritage places in India and Madhya Pradesh" />

      <div className="map-heading"><div className="overline"><span>{view === 'India' ? 'INCREDIBLE INDIA' : '22°58′ N · 78°39′ E'}</span><span className="heading-rule"/><span>{view === 'India' ? '36 STATES & UTs' : 'HEART OF INDIA'}</span></div><h1>Stories carved<br/>into <em>the land.</em></h1><p>{view === 'India' ? 'Explore remarkable heritage across every state and union territory.' : 'Explore the living heritage of Madhya Pradesh, one remarkable place at a time.'}</p></div>

      <div className="view-switcher" aria-label="Map view">
        <button className={view === 'India' ? 'active' : ''} onClick={() => { setSelected(null); setDistrict('All districts'); setView('India'); }}><span>01</span> INDIA</button>
        <button className={view === 'Madhya Pradesh' ? 'active' : ''} onClick={() => { setSelected(null); setView('Madhya Pradesh'); setDistrict('All districts'); }}><span>02</span> MADHYA PRADESH</button>
      </div>

      <aside className={`explorer-panel ${mobilePanel ? 'mobile-open' : ''}`}>
        <div className="panel-topline"><span className="overline">YOUR FIELD GUIDE</span><button className="panel-close" onClick={() => setMobilePanel(false)} aria-label="Close panel"><X size={17}/></button></div>
        <label className="search-box"><Search size={17}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a place, story, or district"/><kbd>⌘ K</kbd></label>
        <div className="filter-row">
          <div className="select-wrap"><button className="filter-select" onClick={() => setOpenMenu(openMenu === 'category' ? null : 'category')}><SlidersHorizontal size={14}/><span>{category}</span><ChevronDown size={15}/></button>{openMenu === 'category' && <div className="dropdown">{categories.map((item) => <button key={item} className={item === category ? 'chosen' : ''} onClick={() => { setCategory(item); setOpenMenu(null); }}><span>{item}</span>{item === category && <Check size={14}/>}</button>)}</div>}</div>
          <div className="select-wrap"><button className="filter-select" onClick={() => setOpenMenu(openMenu === 'district' ? null : 'district')}><MapPin size={14}/><span>{district === 'All districts' ? (view === 'India' ? 'All states & UTs' : 'All districts') : district}</span><ChevronDown size={15}/></button>{openMenu === 'district' && <div className="dropdown district-dropdown"><button className={district === 'All districts' ? 'chosen' : ''} onClick={() => { setSelected(null); setDistrict('All districts'); setView(view); setOpenMenu(null); }}>{view === 'India' ? 'All states & UTs' : 'All districts'} <span className="count-pill">{view === 'India' ? 'IN' : 'MP'}</span></button>{(view === 'India' ? stateNames : districts).map((item) => <button key={item} className={item === district ? 'chosen' : ''} onClick={() => { setSelected(null); setDistrict(item); setView(view === 'India' ? 'India' : 'Madhya Pradesh'); setOpenMenu(null); }}><span>{item}</span>{item === district && <Check size={14}/>}</button>)}</div>}</div>
        </div>
        {worshipCategories.includes(category) && <div className="worship-status" aria-live="polite">{worshipStatus === 'zoom' ? 'Zoom to a city (level 9+) to find mapped sites here. Pan the map to explore another area.' : worshipStatus === 'loading' ? `Searching OpenStreetMap for mapped ${category.toLowerCase()}s in this area…` : worshipStatus === 'error' ? 'Could not load this area. Check your connection, then zoom or pan to retry.' : worshipStatus === 'ready' ? `${worshipPlaces.length} mapped ${category.toLowerCase()}s in this area · Community mapped, so coverage is incomplete.` : 'Choose Temple, Mosque, or Church to find mapped places around India.'}</div>}

        <section className={`tour-card ${tourActive ? 'tour-active' : ''}`} aria-label="GPS guided tour">
          <div className="tour-card-top"><span><Route size={14}/> GPS GUIDED TOUR</span>{locationStatus === 'ready' && <span className="gps-ready"><i/> GPS READY</span>}</div>
          {tourActive && tourStops[tourIndex] ? <>
            <div className="tour-progress"><div className="tour-stop-count">STOP {String(tourIndex + 1).padStart(2, '0')} <span>/ {String(tourStops.length).padStart(2, '0')}</span></div><div className="tour-progress-actions"><button className="tour-refresh" onClick={() => requestLocation(false)}><LocateFixed size={13}/> Update GPS</button><button className="tour-refresh" onClick={() => { setTourActive(false); setTourArrivalStatus('Tour paused. Start again whenever you are ready.'); stopAudioGuide(); }}>Stop tour</button></div></div>
            <div className="tour-stop-name">{tourStops[tourIndex].name}</div>
            <div className="tour-stop-meta">{tourStops[tourIndex].district}, {tourStops[tourIndex].state} <b>·</b> {formatDistance(userLocation ? distanceKm(userLocation, tourStops[tourIndex]) : tourStops[tourIndex].distance)} from you</div>
            <div className="tour-message" aria-live="polite">{tourArrivalStatus}</div>
            <div className="tour-actions"><button className="tour-next" onClick={advanceTour}>{tourIndex === tourStops.length - 1 ? 'Finish tour' : 'Next stop'} <ArrowRight size={14}/></button><a className="tour-directions" href={mapsDirectionsUrl(tourStops[tourIndex], userLocation)} target="_blank" rel="noreferrer" title="Opens Google Maps with your location and this stop"><Navigation size={13}/> Directions</a></div>
          </> : locationStatus === 'locating' ? <div className="tour-message">Finding your location to plan nearby stops…</div>
            : locationStatus === 'error' ? <><div className="tour-message tour-error">{locationError}</div><button className="tour-start" onClick={startNearbyTour}><LocateFixed size={14}/> Try GPS again</button></>
              : <><div className="tour-message">Start a five-stop GPS tour. Each place’s audio guide begins when you arrive nearby.</div><button className="tour-start" onClick={startNearbyTour}><LocateFixed size={14}/> Use my location &amp; start</button>{tourArrivalStatus && <div className="tour-privacy">{tourArrivalStatus}</div>}<div className="tour-privacy">Location is used only while the tour is active.</div></>}
        </section>

        <div className="results-heading"><div><span className="overline">THE LAY OF THE LAND</span><h2>{district === 'All districts' ? 'Places worth the journey' : district}</h2></div><span className="result-count">{filtered.length.toString().padStart(2,'0')} PLACES</span></div>
        <div className="results-list">
          {filtered.length ? filtered.map((place, index) => <button key={place.id || place.name} className={`place-card ${selected?.name === place.name ? 'is-selected' : ''}`} onClick={() => goToPlace(place)}>
            <span className={`place-symbol ${place.accent}`}>{place.icon}</span><span className="place-copy"><span className="place-meta">{place.category.toUpperCase()} <b>·</b> {view === 'India' ? (place.state || place.district || 'INDIA').toUpperCase() : place.district.toUpperCase()}</span><strong>{place.name}</strong><span className="place-era">{place.era}</span></span><span className="card-arrow"><ArrowRight size={16}/></span>
          </button>) : <div className="empty-state"><span>⌕</span><strong>No places found</strong><p>Try another search or clear a filter to discover somewhere new.</p><button onClick={() => { setQuery(''); setCategory('All categories'); setDistrict('All districts'); }}>Reset filters <ArrowRight size={14}/></button></div>}
        </div>
        <div className="panel-footer"><span><Sparkles size={14}/> A LITTLE WONDER, EVERYWHERE</span><span>01 — {filtered.length.toString().padStart(2,'0')}</span></div>
      </aside>

      <div className="map-tools"><div className="zoom-tools"><button aria-label="Zoom in" onClick={() => mapRef.current?.zoomIn()}><ZoomIn size={17}/></button><button aria-label="Zoom out" onClick={() => mapRef.current?.zoomOut()}><span className="zoom-out">−</span></button></div><button className="locate-button" aria-label={view === 'India' ? 'Show India' : 'Show Madhya Pradesh'} onClick={() => {setSelected(null);setDistrict('All districts');if(view === 'India') mapRef.current?.flyTo([22.7,79.4],4.45);else if(layerRef.current) mapRef.current?.fitBounds(layerRef.current.getBounds().pad(0.1),{paddingTopLeft:[420,90],paddingBottomRight:[95,48],maxZoom:7.1})}}><Crosshair size={17}/></button></div>

      {selected && <div className="place-popover"><button className="popover-close" onClick={() => setSelected(null)} aria-label="Close details"><X size={15}/></button><div className={`popover-image${selected.category === 'Campus' ? ' campus-popover-image' : ''}`}>{sitePhoto ? <img className="monument-photo" src={sitePhoto.url} alt={"Photo of " + selected.name} onError={() => { setSitePhoto(null); setPhotoStatus('unavailable'); }} /> : <div className="photo-placeholder"><span>{photoStatus === 'loading' ? 'FINDING A PHOTO ON COMMONS' : photoStatus === 'unavailable' ? 'NO PHOTO FOUND' : ''}</span></div>}<div className="popover-coordinate">{selected.lat.toFixed(3)}° N &nbsp; / &nbsp; {selected.lng.toFixed(3)}° E</div><span className={`popover-icon ${selected.accent}`}>{selected.icon}</span><span className="image-label">FIELD NOTE &nbsp; 0{Math.max(1, allPlaces.findIndex((place) => place.name === selected.name) + 1)}</span></div><div className="popover-content"><div className="overline">{selected.category.toUpperCase()} &nbsp; · &nbsp; {selected.district.toUpperCase()} · {(selected.state || 'India').toUpperCase()}</div><h3>{selected.name}</h3><p>{selected.note}</p>{photoStatus === 'loading' && <div className="photo-status">Finding a real site photo…</div>}{photoStatus === 'unavailable' && <a className="photo-status photo-search-link" href={`https://commons.wikimedia.org/w/index.php?search=${encodeURIComponent(selected.name + ' ' + selected.district)}&title=Special:MediaSearch&type=image`} target="_blank" rel="noreferrer">No image was found automatically · browse Commons photos <ExternalLink size={11}/></a>}{sitePhoto && (sitePhoto.page ? <a className="photo-credit" href={sitePhoto.page} target="_blank" rel="noreferrer">PHOTO: {sitePhoto.artist || sitePhoto.title}{sitePhoto.license ? ' · ' + sitePhoto.license : ''} · {sitePhoto.provider || 'WIKIMEDIA COMMONS'}</a> : <span className="photo-credit">PHOTO: {sitePhoto.artist || sitePhoto.title}{sitePhoto.license ? ' · ' + sitePhoto.license : ''}</span>)}<a className="google-place-link" href={mapsPlaceUrl(selected)} target="_blank" rel="noreferrer"><MapPin size={14}/> Open place in Google Maps <ExternalLink size={13}/></a>{userLocation && <p className="site-distance">{formatDistance(distanceKm(userLocation, selected))} from your current location</p>}<section className="audio-guide" aria-label={`Audio guide for ${selected.name}`}><div className="audio-guide-heading"><span><Volume2 size={14}/> AUDIO GUIDE</span><span>ENGLISH · INDIA</span></div><div className="audio-guide-controls"><button className="audio-play" onClick={() => playAudioGuide(selected)} aria-label={audioGuide?.place === selected.name && audioGuide.status === 'speaking' ? 'Pause audio guide' : audioGuide?.place === selected.name && audioGuide.status === 'paused' ? 'Resume audio guide' : `Play audio guide for ${selected.name}`}>{audioGuide?.place === selected.name && audioGuide.status === 'speaking' ? <><Pause size={14} fill="currentColor"/> Pause guide</> : audioGuide?.place === selected.name && audioGuide.status === 'paused' ? <><Play size={14} fill="currentColor"/> Resume guide</> : <><Play size={14} fill="currentColor"/> Listen to guide</>}</button>{audioGuide?.place === selected.name && audioGuide.status !== 'unavailable' && <button className="audio-stop" onClick={stopAudioGuide} aria-label="Stop audio guide"><Square size={12} fill="currentColor"/></button>}</div><div className="audio-preferences">{availableVoices.length > 1 && <label>VOICE<select aria-label="Narration voice" value={selectedVoiceURI} onChange={(event) => setSelectedVoiceURI(event.target.value)}>{availableVoices.map((voice) => <option key={voice.voiceURI} value={voice.voiceURI}>{voice.name} · {voice.lang}</option>)}</select></label>}<label>PACE<select aria-label="Narration pace" value={speechRate} onChange={(event) => setSpeechRate(Number(event.target.value))}><option value={0.82}>Relaxed</option><option value={0.9}>Natural</option><option value={0.98}>Brisk</option></select></label></div><p className="audio-status" aria-live="polite">{audioGuide?.place === selected.name ? ({ loading: 'Loading Wikipedia facts and preparing narration…', speaking: 'Now playing · Includes Wikipedia context', paused: 'Narration paused', error: 'Audio could not be played. Try again.', unavailable: 'Audio guidance is not supported in this browser.' }[audioGuide.status] || 'Narrated site story and visitor tips') : 'Narrated site story and visitor tips'}</p>{wikipediaGuide?.place === selected.name && (wikipediaGuide.status === 'loading' ? <p className="wikipedia-status">Loading a Wikipedia article…</p> : wikipediaGuide.status === 'ready' ? <a className="wikipedia-source" href={wikipediaGuide.url} target="_blank" rel="noreferrer">Narration includes: {wikipediaGuide.title} · Wikipedia <ExternalLink size={11}/></a> : <p className="wikipedia-status">Wikipedia context unavailable; playing the site guide.</p>)}</section><GuideChat key={selected.name} place={selected}/><div className="popover-bottom"><span><Compass size={14}/> {selected.era}</span><button onClick={() => toggleSave(selected.name)} className={saved.includes(selected.name) ? 'saved' : ''}><Bookmark size={15} fill={saved.includes(selected.name) ? 'currentColor' : 'none'}/>{saved.includes(selected.name) ? 'SAVED' : 'SAVE PLACE'}</button></div></div></div>}

      <div className="map-caption"><span className="caption-mark">✳</span><span>{view === 'India' ? <>DISCOVER <strong>{stateNames.length} STATES & UTs</strong></> : <>DISCOVER <strong>55 DISTRICTS</strong></>}<br/>AND {allPlaces.length} CURATED PLACES</span><ArrowDownUp size={15}/></div>
      {geoError && <div className="data-note">District boundaries could not be loaded. Check your connection to the public map data source.</div>}
      {openMenu === 'about' && <div className="about-card"><button className="popover-close" onClick={() => setOpenMenu(null)} aria-label="Close"><X size={15}/></button><span className="overline">A NOTE ON THE MAP</span><p>Place locations are curated guide pins. Temple, mosque, and church searches show OpenStreetMap records for the visible area when you zoom in. OpenStreetMap is community maintained and does not contain every place; verify site details and access before travelling. India’s base map and Madhya Pradesh district outlines use open map data and are best-effort references, not survey maps.</p><span className="about-source">MAP DATA: © OPENSTREETMAP CONTRIBUTORS · ODbL</span></div>}
    </section>
  </main>;
}

createRoot(document.getElementById('root')).render(<App/>);
