export interface Coordinate {
  lat: number;
  lng: number;
}

export interface Spot {
  id: string;
  nameBangla: string;
  nameEnglish: string;
  type: string; // 'town' | 'waterfall' | 'hill' | 'lake' | 'cave' | 'cultural'
  coordinates: Coordinate;
  distanceFromSadarKm: string;
  elevationFeet?: string;
  entryFeeBangla: string;
  descriptionBangla: string;
  tipBangla?: string;
  transportBangla: string;
  permitRequired: boolean;
  permitLocationBangla?: string;
}

export interface RouteSegment {
  id: string;
  fromId: string;
  toId: string;
  path: Coordinate[];
  mode: 'bus' | 'chander_gari' | 'boat' | 'foot';
  distanceKm: number;
  timeLabelBangla: string;
  costLabelBangla: string;
}

export interface GuidePDFInfo {
  transportDhaka: {
    operatorBangla: string;
    typeBangla: string;
    fareBangla: string;
    timeBangla: string;
  }[];
  accommodation: {
    id: string;
    nameBangla: string;
    nameEnglish: string;
    typeBangla: string;
    locationBangla: string;
    phone: string;
    rentBangla: string;
    specialityBangla: string;
  }[];
  restaurants: {
    nameBangla: string;
    locationBangla: string;
    phone: string;
  }[];
  emergencyContacts: {
    nameBangla: string;
    phone: string;
  }[];
  packingListBangla: string[];
}

export interface TourPlanDay {
  dayNo: number;
  titleBangla: string;
  activitiesBangla: string[];
  routeSpotIds: string[]; // List of spot IDs visited in sequence
}

export interface TourPlan {
  id: string;
  titleBangla: string;
  titleEnglish: string;
  subtitleBangla: string;
  durationDays: number;
  days: TourPlanDay[];
}
