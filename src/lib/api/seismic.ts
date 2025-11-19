import useSWR from "swr";

import { fetcher } from "./fetcher";
import { SeismicEvent } from "@/types/api";
import { getNowAndWeekAgoUtc } from "@/lib/utils";

interface APISeismicData {
  type: string;
  metadata: { count: number; totalCount: number };
  features: SeismicEvent[];
}

export const useFetchEvents = (limit = 10, offset = 0) => {
  const queryURL = `https://www.seismicportal.eu/fdsnws/event/1/query?limit=${limit}&offset=${offset}&format=json&orderby=time`;
  const countURL = `https://www.seismicportal.eu/fdsnws/event/1/count?limit=${limit}&offset=${offset}&format=json&orderby=time`;

  const { data, error, isLoading } = useSWR<APISeismicData>(queryURL, fetcher);
  const {
    data: countData,
    error: countIsError,
    isLoading: countIsLoading,
  } = useSWR<{ count: number }>(countURL, fetcher);

  return {
    events: {
      ...data,
      metadata: { ...data?.metadata, totalCount: countData?.count },
    },
    eventsIsError: error || countIsError,
    eventsIsLoading: isLoading || countIsLoading,
  };
};

export const useFetchMagCounts = () => {
  const greatURL = `https://www.seismicportal.eu/fdsnws/event/1/count?format=json&minmagnitude=8&maxmagnitude=10`;
  const majorURL = `https://www.seismicportal.eu/fdsnws/event/1/count?format=json&minmagnitude=7&maxmagnitude=7.9`;
  const strongURL = `https://www.seismicportal.eu/fdsnws/event/1/count?format=json&minmagnitude=6&maxmagnitude=6.9`;
  const moderateURL = `https://www.seismicportal.eu/fdsnws/event/1/count?format=json&minmagnitude=5&maxmagnitude=5.9`;
  const lightURL = `https://www.seismicportal.eu/fdsnws/event/1/count?format=json&minmagnitude=4&maxmagnitude=4.9`;
  const minorURL = `https://www.seismicportal.eu/fdsnws/event/1/count?format=json&minmagnitude=3&maxmagnitude=3.9`;

  const {
    data: magGreat,
    error: magGreatIsError,
    isLoading: magGreatIsLoading,
  } = useSWR<{ count: number }>(greatURL, fetcher);

  const {
    data: magMajor,
    error: magMajorIsError,
    isLoading: magMajorIsLoading,
  } = useSWR<{ count: number }>(majorURL, fetcher);

  const {
    data: magStrong,
    error: magStrongIsError,
    isLoading: magStrongIsLoading,
  } = useSWR<{ count: number }>(strongURL, fetcher);

  const {
    data: magModerate,
    error: magModerateIsError,
    isLoading: magModerateIsLoading,
  } = useSWR<{ count: number }>(moderateURL, fetcher);

  const {
    data: magLight,
    error: magLightIsError,
    isLoading: magLightIsLoading,
  } = useSWR<{ count: number }>(lightURL, fetcher);

  const {
    data: magMinor,
    error: magMinorIsError,
    isLoading: magMinorIsLoading,
  } = useSWR<{ count: number }>(minorURL, fetcher);

  return {
    magnitudes: [
      { name: "Great (8+)", value: magGreat?.count },
      { name: "Major (7-7.9)", value: magMajor?.count },
      { name: "Strong (6-6.9)", value: magStrong?.count },
      { name: "Moderate (5-5.9)", value: magModerate?.count },
      { name: "Light (4-4.9)", value: magLight?.count },
      { name: "Minor (3-3.9)", value: magMinor?.count },
    ],
    magnitudesIsError:
      magGreatIsError ||
      magMajorIsError ||
      magStrongIsError ||
      magModerateIsError ||
      magLightIsError ||
      magMinorIsError,
    magnitudesIsLoading:
      magGreatIsLoading ||
      magMajorIsLoading ||
      magStrongIsLoading ||
      magModerateIsLoading ||
      magLightIsLoading ||
      magMinorIsLoading,
  };
};

export const useFetchRegionCounts = () => {
  const dates = getNowAndWeekAgoUtc();
  const queryURL = `https://www.seismicportal.eu/fdsnws/event/1/query?format=json&orderby=time&start=${dates.weekAgo}&end=${dates.now}`;

  const { data, error, isLoading } = useSWR<APISeismicData>(queryURL, fetcher);

  const counts = data?.features.reduce((acc, item) => {
    const region = item.properties?.flynn_region;
    if (!region) return acc;

    acc[region] = (acc[region] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const listOfRegions = Object.entries(counts ?? {})
    .map(([name, value]) => ({
      name,
      value,
    }))
    .sort((a, b) => b.value - a.value);

  return {
    regionCounts: listOfRegions,
    regionCountsIsError: error,
    regionCountsIsLoading: isLoading,
  };
};
