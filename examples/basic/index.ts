import {Deck} from '@deck.gl/core';
import {ScatterplotLayer} from '@deck.gl/layers';
import {EdgeBundleLayer} from '../../src';

type FlowEdge = {
  source: string;
  target: string;
  sourcePosition: [number, number];
  targetPosition: [number, number];
  group: 'northwest' | 'central' | 'italian';
  weight: number;
};

const edges: FlowEdge[] = [
  {
    source: 'Paris',
    target: 'London',
    sourcePosition: [2.3522, 48.8566],
    targetPosition: [-0.1276, 51.5072],
    group: 'northwest',
    weight: 3
  },
  {
    source: 'Amsterdam',
    target: 'London',
    sourcePosition: [4.9041, 52.3676],
    targetPosition: [-0.1276, 51.5072],
    group: 'northwest',
    weight: 2
  },
  {
    source: 'Brussels',
    target: 'Paris',
    sourcePosition: [4.3517, 50.8503],
    targetPosition: [2.3522, 48.8566],
    group: 'northwest',
    weight: 1
  },
  {
    source: 'Berlin',
    target: 'Vienna',
    sourcePosition: [13.405, 52.52],
    targetPosition: [16.3738, 48.2082],
    group: 'central',
    weight: 2
  },
  {
    source: 'Prague',
    target: 'Vienna',
    sourcePosition: [14.4378, 50.0755],
    targetPosition: [16.3738, 48.2082],
    group: 'central',
    weight: 2
  },
  {
    source: 'Munich',
    target: 'Vienna',
    sourcePosition: [11.582, 48.1351],
    targetPosition: [16.3738, 48.2082],
    group: 'central',
    weight: 1
  },
  {
    source: 'Rome',
    target: 'Paris',
    sourcePosition: [12.4964, 41.9028],
    targetPosition: [2.3522, 48.8566],
    group: 'italian',
    weight: 2
  },
  {
    source: 'Milan',
    target: 'Paris',
    sourcePosition: [9.19, 45.4642],
    targetPosition: [2.3522, 48.8566],
    group: 'italian',
    weight: 1
  },
  {
    source: 'Florence',
    target: 'Vienna',
    sourcePosition: [11.2558, 43.7696],
    targetPosition: [16.3738, 48.2082],
    group: 'italian',
    weight: 1
  }
];

const endpoints = edges.flatMap((edge) => [
  {name: edge.source, position: edge.sourcePosition},
  {name: edge.target, position: edge.targetPosition}
]);

new Deck({
  canvas: 'deck-canvas',
  width: '100%',
  height: '100%',
  initialViewState: {
    longitude: 7.5,
    latitude: 48.5,
    zoom: 4,
    pitch: 0,
    bearing: 0
  },
  controller: true,
  layers: [
    new EdgeBundleLayer<FlowEdge>({
      id: 'edge-bundle',
      data: edges,
      getSourcePosition: (d) => d.sourcePosition,
      getTargetPosition: (d) => d.targetPosition,
      getBundleKey: (d) => d.group,
      getWeight: (d) => d.weight,
      bundlingAlgorithm: 'force-gpu',
      bundleStrength: 0.86,
      subdivisionCount: 18,
      getColor: [34, 113, 179, 220],
      getWidth: (d) => d.weight,
      widthMinPixels: 1.5,
      widthMaxPixels: 6
    }),
    new ScatterplotLayer({
      id: 'endpoints',
      data: endpoints,
      getPosition: (d) => d.position,
      getRadius: 35000,
      getFillColor: [231, 92, 69, 220],
      getLineColor: [255, 255, 255, 230],
      lineWidthMinPixels: 1,
      stroked: true,
      radiusMinPixels: 4,
      radiusMaxPixels: 9
    })
  ]
});
