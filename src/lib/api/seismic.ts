import useSWR from "swr";

import { fetcher } from "./fetcher";
import { SeismicEvent } from "@/types/api";
import { metadata } from "@/app/layout";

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
