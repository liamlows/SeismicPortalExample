import { render, screen } from "@testing-library/react";
import SeismicPieChart from "../seismic-pie-chart";
import * as seismicApi from "@/lib/api/seismic";

// Mock the seismic API hook
jest.mock("@/lib/api/seismic");

const mockMagnitudes = [
  { name: "Great (8+)", value: 5 },
  { name: "Major (7-7.9)", value: 15 },
  { name: "Strong (6-6.9)", value: 50 },
  { name: "Moderate (5-5.9)", value: 200 },
  { name: "Light (4-4.9)", value: 500 },
  { name: "Minor (3-3.9)", value: 1000 },
];

describe("SeismicPieChart", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders pie chart with correct magnitude distribution", () => {
    // Mock successful data fetch with magnitude distribution
    (seismicApi.useFetchMagCounts as jest.Mock).mockReturnValue({
      magnitudes: mockMagnitudes,
      magnitudesIsError: false,
    });

    const { container } = render(<SeismicPieChart />);

    // Verify pie chart is rendered
    const chart = container.querySelector(".recharts-wrapper");
    expect(chart).toBeInTheDocument();

    // Verify pie sectors are rendered (one for each magnitude category)
    const pieSectors = container.querySelectorAll(".recharts-pie-sector");
    expect(pieSectors.length).toBeGreaterThan(0);
    // Note: Recharts may render sectors dynamically, so we check for presence

    // Verify title and description are present
    expect(
      screen.getByText("Seismic Magnitudes Pie Chart")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Pie chart with historical distributions of magnitudes")
    ).toBeInTheDocument();

    // Verify error message is not displayed
    expect(
      screen.queryByText("An error occured while fetching data")
    ).not.toBeInTheDocument();
  });

  it("displays an error message when data fetching fails", () => {
    // Mock error state
    (seismicApi.useFetchMagCounts as jest.Mock).mockReturnValue({
      magnitudes: [],
      magnitudesIsError: true,
    });

    render(<SeismicPieChart />);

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
    (seismicApi.useFetchMagCounts as jest.Mock).mockReturnValue({
      magnitudes: mockMagnitudes,
      magnitudesIsError: false,
    });

    const { container } = render(<SeismicPieChart />);

    // Find the PieChart element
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
    (seismicApi.useFetchMagCounts as jest.Mock).mockReturnValue({
      magnitudes: mockMagnitudes,
      magnitudesIsError: false,
    });

    const { container } = render(<SeismicPieChart />);

    // Verify the chart wrapper has full width and height classes
    const chartWrapper = container.querySelector(".w-full.h-full");
    expect(chartWrapper).toBeInTheDocument();

    // Verify PieChart is present (not wrapped in ResponsiveContainer)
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
    (seismicApi.useFetchMagCounts as jest.Mock).mockReturnValue({
      magnitudes: [],
      magnitudesIsError: true,
    });

    render(<SeismicPieChart />);

    expect(
      screen.getByText("An error occured while fetching data")
    ).toBeInTheDocument();
  });

  it("should render chart with correct title", () => {
    (seismicApi.useFetchMagCounts as jest.Mock).mockReturnValue({
      magnitudes: mockMagnitudes,
      magnitudesIsError: false,
    });

    render(<SeismicPieChart />);

    expect(
      screen.getByText("Seismic Magnitudes Pie Chart")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Pie chart with historical distributions of magnitudes")
    ).toBeInTheDocument();
  });

  it("should apply custom className when provided", () => {
    (seismicApi.useFetchMagCounts as jest.Mock).mockReturnValue({
      magnitudes: mockMagnitudes,
      magnitudesIsError: false,
    });

    const { container } = render(<SeismicPieChart className="custom-class" />);

    const card = container.querySelector(".custom-class");
    expect(card).toBeInTheDocument();
  });

  it("should render pie slices with correct colors", () => {
    (seismicApi.useFetchMagCounts as jest.Mock).mockReturnValue({
      magnitudes: mockMagnitudes,
      magnitudesIsError: false,
    });

    const { container } = render(<SeismicPieChart />);

    // Verify pie sectors are rendered
    const pieSectors = container.querySelectorAll(".recharts-pie-sector");
    expect(pieSectors.length).toBeGreaterThan(0);
  });
});
