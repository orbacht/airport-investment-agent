import { type Bottleneck, diagnose, LIMIT_INFO } from '@airport-agent/scoring';
import type { FeatureCollection, Point } from 'geojson';
import * as maplibre from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';
import { use, useMemo, useRef, useState } from 'react';
import { Layer, Map, type MapLayerMouseEvent, type MapRef, NavigationControl, Popup, Source } from 'react-map-gl/maplibre';
import { count, limitColor } from '../shared.tsx';
import { ThemeContext } from '../theme.ts';
import type { PanelAirport, PanelData } from './model.ts';
import outlines from './states.json';

const VIEWS: { label: string; bounds: [number, number, number, number] }[] = [
  { label: 'Lower 48', bounds: [-125, 24, -66.5, 49.8] },
  { label: 'Alaska', bounds: [-170, 53, -130, 71.5] },
  { label: 'Hawaii', bounds: [-160.6, 18.7, -154.6, 22.5] },
  { label: 'Puerto Rico', bounds: [-67.6, 17.6, -64.4, 18.8] },
];
const TYPES = Object.keys(LIMIT_INFO) as Bottleneck[];
const NO_TILES = { version: 8 as const, sources: {}, layers: [] };

/** The map draws on a canvas, which cannot use the page's color names, so their values are read here. */
function pageColors() {
  const styles = getComputedStyle(document.documentElement);
  const read = (name: string) => styles.getPropertyValue(`--${name}`).trim();
  return {
    water: read('sunken'), land: read('surface'), border: read('line-strong'), reliever: read('muted'), selected: read('ink'),
    limits: Object.fromEntries(TYPES.map((t) => [t, read(`limit-${t}`)])) as Record<Bottleneck, string>,
  };
}

interface Hover {
  lon: number;
  lat: number;
  title: string;
  text: string;
}

export default function AirportMap(props: { data: PanelData; selected: PanelAirport | undefined; onSelect: (code: string) => void }) {
  const { data, selected, onSelect } = props;
  const map = useRef<MapRef>(null);
  const [shown, setShown] = useState<readonly Bottleneck[]>(TYPES);
  const [hover, setHover] = useState<Hover>();
  const [failed, setFailed] = useState(false);

  const theme = use(ThemeContext);
  // The theme is not used inside, but the values change with it.
  const colors = useMemo(pageColors, [theme]);
  const airports = useMemo(() => airportPoints(data, colors.limits), [data, colors]);
  const relievers = useMemo(() => relieverPoints(data), [data]);

  const onMove = (e: MapLayerMouseEvent) => {
    const f = e.features?.[0];
    setHover(f?.geometry.type === 'Point' ? { lon: f.geometry.coordinates[0] ?? 0, lat: f.geometry.coordinates[1] ?? 0, title: f.properties.title, text: f.properties.text } : undefined);
  };
  const onClick = (e: MapLayerMouseEvent) => {
    onMove(e);
    const f = e.features?.[0];
    if (f?.layer.id === 'airports') onSelect(String(f.properties.code));
  };
  const toggle = (t: Bottleneck) => setShown(shown.includes(t) ? shown.filter((s) => s !== t) : [...shown, t]);
  const chip = 'min-h-9 rounded-lg border border-line-strong px-2.5 text-sm hover:bg-hover';

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {VIEWS.map((v) => (
          <button key={v.label} type="button" className={chip} onClick={() => map.current?.fitBounds(v.bounds, { padding: 12, duration: 0 })}>{v.label}</button>
        ))}
      </div>
      <div className="h-80 overflow-hidden lg:h-[55dvh] rounded-xl border border-line" role="region" aria-label="Map of US airports">
        {failed ? (
          <p role="alert" className="p-4 text-sm">The map cannot be shown in this browser. The ranking has the same airports.</p>
        ) : (
          <Map ref={map} mapLib={maplibre} workerUrl={workerUrl} mapStyle={NO_TILES} initialViewState={{ bounds: VIEWS[0]?.bounds ?? [-125, 24, -66.5, 49.8], fitBoundsOptions: { padding: 12 } }}
            minZoom={1} maxZoom={9} dragRotate={false} touchPitch={false} cursor={hover ? 'pointer' : 'grab'}
            interactiveLayerIds={['airports', 'relievers']} onMouseMove={onMove} onMouseLeave={() => setHover(undefined)} onClick={onClick}
            onError={(e) => {
              console.error(e.error);
              if (!map.current) setFailed(true);
            }}
            attributionControl={{ compact: false, customAttribution: 'Outlines: US Census Bureau' }}>
            <NavigationControl showCompass={false} />
            <Layer id="water" type="background" paint={{ 'background-color': colors.water }} />
            <Source id="states" type="geojson" data={outlines as FeatureCollection}>
              <Layer id="land" type="fill" paint={{ 'fill-color': colors.land }} />
              <Layer id="borders" type="line" paint={{ 'line-color': colors.border, 'line-width': 1 }} />
            </Source>
            <Source id="relievers" type="geojson" data={relievers}>
              <Layer id="relievers" type="circle" paint={{ 'circle-radius': ['interpolate', ['linear'], ['zoom'], 3, 1.5, 6, 4], 'circle-color': colors.reliever, 'circle-opacity': 0.7 }} />
            </Source>
            <Source id="airports" type="geojson" data={airports}>
              <Layer id="airports" type="circle" filter={['in', ['get', 'limit'], ['literal', shown]]}
                layout={{ 'circle-sort-key': ['-', 0, ['get', 'radius']] }}
                paint={{ 'circle-radius': ['get', 'radius'], 'circle-color': ['get', 'color'], 'circle-opacity': 0.85, 'circle-stroke-width': 1, 'circle-stroke-color': colors.land }} />
              <Layer id="selected" type="circle" filter={['==', ['get', 'code'], selected?.metrics.code ?? '']}
                paint={{ 'circle-radius': ['+', ['get', 'radius'], 3], 'circle-color': 'transparent', 'circle-stroke-width': 2.5, 'circle-stroke-color': colors.selected }} />
            </Source>
            {hover && (
              <Popup longitude={hover.lon} latitude={hover.lat} closeButton={false} closeOnClick={false} offset={10}>
                <strong>{hover.title}</strong><br />{hover.text}
              </Popup>
            )}
          </Map>
        )}
      </div>
      <fieldset>
        <legend className="mb-1 text-sm font-semibold">What limits growth</legend>
        <div className="flex flex-wrap gap-2">
          {TYPES.map((t) => (
            <button key={t} type="button" aria-pressed={shown.includes(t)} onClick={() => toggle(t)}
              className={`${chip} inline-flex items-center gap-1.5 ${shown.includes(t) ? '' : 'text-muted line-through'}`}>
              <span aria-hidden="true" className="size-2.5 rounded-full" style={{ backgroundColor: limitColor(t), opacity: shown.includes(t) ? 1 : 0.3 }} />
              {LIMIT_INFO[t].label}
            </button>
          ))}
        </div>
      </fieldset>
      <p className="text-sm text-muted">
        A larger dot means more departing passengers. Zoom in to see small gray dots: reliever airports, which can take private flights. Select a dot for details.
      </p>
    </div>
  );
}

function airportPoints({ airports }: PanelData, colors: Record<Bottleneck, string>): FeatureCollection<Point> {
  const largest = Math.max(...airports.map((a) => a.metrics.passengers ?? 0));
  return {
    type: 'FeatureCollection',
    features: airports.flatMap(({ metrics: m, lat, lon }) => {
      if (lat === null || lon === null) return [];
      const limit = diagnose(m).bottleneck;
      return [{
        type: 'Feature' as const,
        geometry: { type: 'Point' as const, coordinates: [lon, lat] },
        properties: {
          code: m.code,
          limit,
          color: colors[limit],
          // The area, not the width, follows the number of passengers.
          radius: 3 + 15 * Math.sqrt((m.passengers ?? 0) / largest),
          title: `${m.code} ${m.city ?? m.name}`,
          text: `${LIMIT_INFO[limit].label}. Departing passengers: ${count(m.passengers)}`,
        },
      }];
    }),
  };
}

const relieverPoints = ({ relievers }: PanelData): FeatureCollection<Point> => ({
  type: 'FeatureCollection',
  features: relievers.map((r) => ({
    type: 'Feature',
    geometry: { type: 'Point', coordinates: [r.lon, r.lat] },
    properties: { title: `${r.code} ${r.name}`, text: 'Reliever airport' },
  })),
});
