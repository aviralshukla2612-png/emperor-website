import IndustryPageContent from '../../../components/services/IndustryPageContent';

export const metadata = {
  title: 'GIS & Spatial Software Solutions | Emperor Smart Solutions',
  description: 'Enterprise GIS mapping platforms, ESRI ArcGIS integrations, spatial analytics, and real-time geolocation tracking backends.',
};

const GIS_SERVICES = [
  {
    icon: 'MapPin',
    title: 'Custom GIS & Spatial Analytics Platforms',
    subtitle: 'Geospatial Intelligence Systems',
    description: 'Develop custom web mapping solutions using Mapbox GL, Leaflet, OpenLayers, and ESRI ArcGIS API.'
  },
  {
    icon: 'Database',
    title: 'PostGIS & Spatial Database Tuning',
    subtitle: 'High-Performance Spatial Queries',
    description: 'Optimize complex spatial indexing (R-Tree), boundary polygon checks, and multi-layered spatial queries.'
  },
  {
    icon: 'Zap',
    title: 'Real-Time Telemetry & Fleet Tracking',
    subtitle: 'GPS & Geofencing Automation',
    description: 'Build sub-second GPS tracking pipelines, automated geofence alerts, and vehicle route optimization algorithms.'
  },
  {
    icon: 'Cpu',
    title: 'Satellite & Drone Imagery Processing',
    subtitle: 'Remote Sensing & Raster Analysis',
    description: 'Process satellite remote sensing data, drone orthomosaics, and elevation raster files with GDAL/OGR.'
  },
  {
    icon: 'ShieldCheck',
    title: 'Enterprise GIS Security & Role Access',
    subtitle: 'Multi-Layer Spatial Permission',
    description: 'Enforce granular spatial permission controls restricting spatial data views by department or territory boundaries.'
  },
  {
    icon: 'Server',
    title: 'Cloud Vector Tile Server Infrastructure',
    subtitle: 'High-Throughput Map Tile Servers',
    description: 'Deploy auto-scaling vector tile servers (Tegola, Martin) backed by Redis spatial caches for millions of map requests.'
  }
];

const GIS_FAQS = [
  {
    question: 'What open-source or proprietary GIS technologies do you support?',
    answer: 'We build with PostGIS, PostgreSQL, QGIS, Mapbox GL JS, Leaflet, OpenLayers, GDAL/OGR, Python GeoPandas, and ESRI ArcGIS Online / Enterprise APIs.'
  },
  {
    question: 'How do custom GIS systems scale for high-traffic mobile mapping?',
    answer: 'We generate pre-rendered vector tiles (MVT) and deploy CDN edge caching, allowing maps to render at 60 FPS even with millions of active map points.'
  }
];

export default function GisPage() {
  return (
    <IndustryPageContent 
      industryKey="gis"
      industryTitle="GIS & Spatial Solutions"
      eyebrowBadge="GEOSPATIAL INTELLIGENCE SOLUTIONS"
      heroSpan1="High-Precision "
      heroSpan2="GIS & Spatial Analytics"
      heroDescription="Architect custom GIS mapping platforms, real-time GPS fleet tracking systems, satellite imagery processors, and spatial database pipelines."
      services={GIS_SERVICES}
      faqs={GIS_FAQS}
    />
  );
}
