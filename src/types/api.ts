interface Properties {
  auth: string;
  depth: number;
  evtype: string;
  flynn_region: string;
  lastupdate: string;
  lat: number;
  lon: number;
  mag: number;
  magtype: string;
  source_catalog: string;
  source_id: string;
  time: string;
  unid: string;
}

interface Geometry {
  coordinates: Array<number>;
  type: string;
}

export interface SeismicEvent {
  id?: string;
  type?: string;
  properties?: Properties;
  geometry?: Geometry;
}

export interface WSSeismicMessage {
  action: string;
  data: SeismicEvent;
}
