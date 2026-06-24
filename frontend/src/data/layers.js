// Catálogo de capas organizado por líneas temáticas y submenús

// URL base de GeoServer (usa variable de entorno en producción, localhost en desarrollo)
const GEOSERVER_URL = import.meta.env.VITE_GEOSERVER_URL || 'http://localhost:8080';
const WMS_URL = `${GEOSERVER_URL}/geoserver/wms`;

export const layerCategories = [
  {
    id: 'datos_satelitales',
    title: 'Datos Satelitales',
    description: 'Sistema satelital de monitoreo oceánico y terrestre (SATMO)',
    subcategories: [
      {
        id: 'sentinel1',
        title: 'Sentinel 1',
        layers: [
          { id: 'sat_sentinel1', name: 'Mosaico Sentinel-1', wmsUrl: WMS_URL, layers: 'cuatroconceptos:sentinel1', format: 'image/png', opacity: 1.0, type: 'wms', dataType: 'raster' }
        ]
      },
      {
        id: 'sentinel2',
        title: 'Sentinel 2',
        layers: [
          { id: 'sat_sentinel2', name: 'Mosaico Sentinel-2', wmsUrl: WMS_URL, layers: 'cuatroconceptos:sentinel2', format: 'image/png', opacity: 1.0, type: 'wms', dataType: 'raster' }
        ]
      },
      {
        id: 'landsat',
        title: 'Landsat',
        layers: [
          { id: 'sat_landsat', name: 'Mosaico Landsat', wmsUrl: WMS_URL, layers: 'cuatroconceptos:landsat', format: 'image/png', opacity: 1.0, type: 'wms', dataType: 'raster' }
        ]
      },
      {
        id: 'planet',
        title: 'Planet',
        layers: [
          { id: 'sat_planet', name: 'Mosaico Planet', wmsUrl: WMS_URL, layers: 'cuatroconceptos:planet', format: 'image/png', opacity: 1.0, type: 'wms', dataType: 'raster' }
        ]
      }
    ]
  },
  {
    id: 'cartografia_tematica',
    title: 'Cartografía Temática',
    description: 'Bases Cartográficas y Temáticas (GEOdat)',
    subcategories: [
      {
        id: 'geomorfologia',
        title: 'Geomorfología',
        layers: [
          { id: 'geo_formas', name: 'Unidades Geomorfológicas', wmsUrl: WMS_URL, layers: 'cuatroconceptos:geomorfologia', format: 'image/png', opacity: 0.8, type: 'wms', dataType: 'vector' }
        ]
      },
      {
        id: 'escorrentia',
        title: 'Escorrentía',
        layers: [
          { id: 'esc_superficial', name: 'Escorrentía Superficial', wmsUrl: WMS_URL, layers: 'cuatroconceptos:escorrentia', format: 'image/png', opacity: 0.7, type: 'wms', dataType: 'vector' }
        ]
      },
      {
        id: 'dinamica_fluvial',
        title: 'Dinámica Fluvial',
        layers: [
          { id: 'hidro_inundacion', name: 'Manchas de Inundación', wmsUrl: WMS_URL, layers: 'cuatroconceptos:inundacion', format: 'image/png', opacity: 0.6, type: 'wms', dataType: 'vector' },
          { id: 'hidro_profundidad', name: 'Profundidad', wmsUrl: WMS_URL, layers: 'cuatroconceptos:profundidad', format: 'image/png', opacity: 0.8, type: 'wms', dataType: 'raster' }
        ]
      }
    ]
  },
  {
    id: 'topobatimetria',
    title: 'Topobatimetría',
    description: 'Modelos de elevación y batimetría',
    subcategories: [
      {
        id: 'elevacion',
        title: 'Elevación y Profundidad',
        layers: [
          { id: 'topo_dem', name: 'Modelo de Elevación Digital (DEM)', wmsUrl: WMS_URL, layers: 'cuatroconceptos:dem', format: 'image/png', opacity: 1.0, type: 'wms', dataType: 'raster' },
          { id: 'topo_batimetria', name: 'Topobatimetría', wmsUrl: WMS_URL, layers: 'cuatroconceptos:topobatimetria', format: 'image/png', opacity: 0.9, type: 'wms', dataType: 'raster' }
        ]
      }
    ]
  },
  {
    id: 'fotos_aereas',
    title: 'Fotos Aéreas',
    description: 'Mosaicos fotográficos históricos',
    subcategories: [
      {
        id: 'mosaicos_historicos',
        title: 'Mosaicos Históricos',
        layers: [
          { id: 'mosaico_1955', name: 'Mosaico 1955', wmsUrl: WMS_URL, layers: 'cuatroconceptos:mosaico_1955', format: 'image/png', opacity: 1.0, type: 'wms', dataType: 'raster' },
          { id: 'mosaico_1965', name: 'Mosaico 1965', wmsUrl: WMS_URL, layers: 'cuatroconceptos:mosaico_1965', format: 'image/png', opacity: 1.0, type: 'wms', dataType: 'raster' },
          { id: 'mosaico_1975', name: 'Mosaico 1975', wmsUrl: WMS_URL, layers: 'cuatroconceptos:mosaico_1975', format: 'image/png', opacity: 1.0, type: 'wms', dataType: 'raster' }
        ]
      }
    ]
  }
];
