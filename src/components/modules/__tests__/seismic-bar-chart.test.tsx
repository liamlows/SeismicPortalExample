import { render, screen } from "@testing-library/react";
import SeismicBarChart from "../seismic-bar-chart";
import * as seismicApi from "@/lib/api/seismic";

// Mock the seismic API hook
jest.mock("@/lib/api/seismic");

const mockRegionCounts = [
  { name: "Region 1", value: 100 },
  { name: "Region 2", value: 90 },
  { name: "Region 3", value: 80 },
  { name: "Region 4", value: 70 },
  { name: "Region 5", value: 60 },
  { name: "Region 6", value: 50 },
  { name: "Region 7", value: 40 },
  { name: "Region 8", value: 30 },
  { name: "Region 9", value: 20 },
  { name: "Region 10", value: 10 },
];

describe("SeismicBarChart", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders chart with correct data when data is available", () => {
    // Mock successful data fetch
    (seismicApi.useFetchRegionCounts as jest.Mock).mockReturnValue({
      regionCounts: mockRegionCounts,
      regionCountsIsError: false,
    });

    const { container } = render(<SeismicBarChart />);

    // Verify chart is rendered
    const chart = container.querySelector(".recharts-wrapper");
    expect(chart).toBeInTheDocument();

    // Verify chart SVG surface is rendered
    const chartSvg = container.querySelector(".recharts-surface");
    expect(chartSvg).toBeInTheDocument();

    // Verify title and description are present
    expect(
      screen.getByText("Seismic Activity Region Counts")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Top ten most active regions in the last week")
    ).toBeInTheDocument();

    // Verify error message is not displayed
    expect(
      screen.queryByText("An error occured while fetching data")
    ).not.toBeInTheDocument();
  });

  it("displays an error message when data fetching fails", () => {
    // Mock error state
    (seismicApi.useFetchRegionCounts as jest.Mock).mockReturnValue({
      regionCounts: [],
      regionCountsIsError: true,
    });

    render(<SeismicBarChart />);

    // Verify error message is displayed
    expect(
      screen.getByText("An error occured while fetching data")
    ).toBeInTheDocument();

    // Verify chart is not rendered
    const chart = document.querySelector(".recharts-wrapper");
    expect(chart).not.toBeInTheDocument();
  });

  it("should render with the new inline style and responsive props", () => {
    // Mock successful data fetch
    (seismicApi.useFetchRegionCounts as jest.Mock).mockReturnValue({
      regionCounts: mockRegionCounts,
      regionCountsIsError: false,
    });

    const { container } = render(<SeismicBarChart />);

    // Find the ComposedChart element
    const chart = container.querySelector(".recharts-wrapper");
    expect(chart).toBeInTheDocument();

    // Verify the chart has inline styles applied
    const chartSvg = container.querySelector(".recharts-surface");
    expect(chartSvg).toBeInTheDocument();

    // Verify the parent div has the correct wrapper styles
    const chartWrapper = container.querySelector(".w-full.h-full");
    expect(chartWrapper).toBeInTheDocument();

    // Verify responsive prop is applied (chart should render)
    expect(chart).toHaveAttribute("style");
  });

  it("should maintain responsiveness without ResponsiveContainer", () => {
    // Mock successful data fetch
    (seismicApi.useFetchRegionCounts as jest.Mock).mockReturnValue({
      regionCounts: mockRegionCounts,
      regionCountsIsError: false,
    });

    const { container } = render(<SeismicBarChart />);

    // Verify the chart wrapper has full width and height classes
    const chartWrapper = container.querySelector(".w-full.h-full");
    expect(chartWrapper).toBeInTheDocument();

    // Verify ComposedChart is present (not wrapped in ResponsiveContainer)
    const chart = container.querySelector(".recharts-wrapper");
    expect(chart).toBeInTheDocument();

    // Verify no ResponsiveContainer is used
    const responsiveContainer = container.querySelector(
      ".recharts-responsive-container"
    );
    expect(responsiveContainer).not.toBeInTheDocument();

    // Verify the chart has inline style attributes for responsiveness
    expect(chart).toHaveAttribute("style");
    const style = chart?.getAttribute("style") || "";
    expect(style).toContain("width");
    expect(style).toContain("height");
  });

  it("should render error state", () => {
    // Mock error state
    (seismicApi.useFetchRegionCounts as jest.Mock).mockReturnValue({
      regionCounts: [],
      regionCountsIsError: true,
    });

    render(<SeismicBarChart />);

    expect(
      screen.getByText("An error occured while fetching data")
    ).toBeInTheDocument();
  });

  it("should render chart with correct title", () => {
    (seismicApi.useFetchRegionCounts as jest.Mock).mockReturnValue({
      regionCounts: mockRegionCounts,
      regionCountsIsError: false,
    });

    render(<SeismicBarChart />);

    expect(
      screen.getByText("Seismic Activity Region Counts")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Top ten most active regions in the last week")
    ).toBeInTheDocument();
  });

  it("should apply custom className when provided", () => {
    (seismicApi.useFetchRegionCounts as jest.Mock).mockReturnValue({
      regionCounts: mockRegionCounts,
      regionCountsIsError: false,
    });

    const { container } = render(<SeismicBarChart className="custom-class" />);

    const card = container.querySelector(".custom-class");
    expect(card).toBeInTheDocument();
  });
});
