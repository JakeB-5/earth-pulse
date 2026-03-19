export interface ApodData {
  date: string;
  title: string;
  explanation: string;
  url: string;
  hdurl?: string;
  media_type: string;
  copyright?: string;
}

export interface EarthquakeFeature {
  id: string;
  type: "Feature";
  geometry: {
    type: "Point";
    coordinates: [number, number, number];
  };
  properties: {
    mag: number | null;
    place: string;
    time: number;
    title: string;
  };
}

export interface EarthquakeData {
  type: "FeatureCollection";
  features: EarthquakeFeature[];
}

export interface IssData {
  latitude: number;
  longitude: number;
  timestamp: number;
}

export interface EpicData {
  image_url: string;
  caption: string;
  date: string;
  centroid_coordinates: {
    lat: number;
    lon: number;
  };
}
