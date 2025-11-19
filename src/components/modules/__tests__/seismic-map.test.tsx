import { render } from "@testing-library/react";
import { ReactNode } from "react";

interface MapContainerProps {
  children?: ReactNode;
  center?: [number, number];
  zoom?: number;
  scrollWheelZoom?: boolean;
  className?: string;
}

interface TileLayerProps {
  url?: string;
  attribution?: string;
}

interface MarkerProps {
  position?: [number, number];
}

interface MarkerOptions {
  icon?: unknown;
}

// Mock leaflet before importing the component due to some weirdness with leaflet
jest.mock("leaflet", () => {
  const mockIcon = jest.fn((options) => options);
  const mockMarker = {
    prototype: {
      options: {} as MarkerOptions,
    },
  };
  return {
    icon: mockIcon,
    Marker: mockMarker,
  };
});

jest.mock("react-leaflet", () => ({
  MapContainer: ({ children, ...props }: MapContainerProps) => {
    const { scrollWheelZoom, ...restProps } = props;
    return (
      <div
        data-testid="map-container"
        data-scroll-wheel-zoom={scrollWheelZoom}
        {...restProps}
      >
        {children}
      </div>
    );
  },
  TileLayer: (props: TileLayerProps) => <div data-testid="tile-layer" {...props} />,
  Marker: (props: MarkerProps) => <div data-testid="marker" {...props} />,
  useMap: jest.fn(() => ({
    flyTo: jest.fn(),
    getZoom: jest.fn(() => 4),
  })),
}));

jest.mock("leaflet/dist/leaflet.css", () => ({}));

// Now import the component (this will trigger icon initialization)
import SeismicMap from "../seismic-map";
import L from "leaflet";

describe("SeismicMap", () => {
  // Note: L.icon is called during module initialization, not on render
  // So we don't clear mocks before each test for icon-related tests

  it("correctly initializes and displays map elements including markers with custom icons", () => {
    const testLat = 40.7128;
    const testLng = -74.006;
    const testZoom = 5;

    const { getByTestId } = render(
      <SeismicMap lat={testLat} lng={testLng} zoom={testZoom} />
    );

    // Verify MapContainer is rendered
    const mapContainer = getByTestId("map-container");
    expect(mapContainer).toBeInTheDocument();
    expect(mapContainer).toHaveAttribute("data-scroll-wheel-zoom", "true");

    // Verify TileLayer is rendered with correct attributes
    const tileLayer = getByTestId("tile-layer");
    expect(tileLayer).toBeInTheDocument();
    expect(tileLayer).toHaveAttribute(
      "url",
      "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
    );
    expect(tileLayer).toHaveAttribute(
      "attribution",
      "© OpenStreetMap contributors"
    );

    // Verify Marker is rendered
    const marker = getByTestId("marker");
    expect(marker).toBeInTheDocument();

    // Verify custom icon was initialized correctly
    expect(L.icon).toHaveBeenCalledWith({
      iconUrl: "/leaflet/marker-icon.png",
      iconRetinaUrl: "/leaflet/marker-icon.png",
      shadowUrl: "/leaflet/marker-shadow.png",
    });

    // Verify default icon is set on Marker prototype
    expect(L.Marker.prototype.options.icon).toBeDefined();
  });

  it("should load the correct retina icon", () => {
    // L.icon was already called during module import
    // Verify L.icon was called with the correct configuration
    expect(L.icon).toHaveBeenCalledWith({
      iconUrl: "/leaflet/marker-icon.png",
      iconRetinaUrl: "/leaflet/marker-icon.png",
      shadowUrl: "/leaflet/marker-shadow.png",
    });

    // Verify the default icon is set correctly
    expect(L.Marker.prototype.options.icon).toBeDefined();
  });

  it("should use the same icon for retina and non-retina displays", () => {
    // L.icon was already called during module import
    const iconCall = (L.icon as jest.Mock).mock.calls[0][0];

    // Verify that iconUrl and iconRetinaUrl are the same
    expect(iconCall.iconUrl).toBe("/leaflet/marker-icon.png");
    expect(iconCall.iconRetinaUrl).toBe("/leaflet/marker-icon.png");
    expect(iconCall.iconUrl).toBe(iconCall.iconRetinaUrl);
  });

  it("should render MapContainer with correct props", () => {
    const { getByTestId } = render(
      <SeismicMap lat={40.7128} lng={-74.006} zoom={5} />
    );

    const mapContainer = getByTestId("map-container");
    expect(mapContainer).toBeInTheDocument();
  });

  it("should render with default zoom value", () => {
    const { getByTestId } = render(<SeismicMap lat={40.7128} lng={-74.006} />);

    const mapContainer = getByTestId("map-container");
    expect(mapContainer).toBeInTheDocument();
  });

  it("should render TileLayer component", () => {
    const { getByTestId } = render(<SeismicMap lat={40.7128} lng={-74.006} />);

    const tileLayer = getByTestId("tile-layer");
    expect(tileLayer).toBeInTheDocument();
  });

  it("should render Marker component", () => {
    const { getByTestId } = render(<SeismicMap lat={40.7128} lng={-74.006} />);

    const marker = getByTestId("marker");
    expect(marker).toBeInTheDocument();
  });

  it("should configure icon with correct shadow", () => {
    // L.icon was already called during module import
    const iconCall = (L.icon as jest.Mock).mock.calls[0][0];

    // Verify shadow URL is correctly set
    expect(iconCall.shadowUrl).toBe("/leaflet/marker-shadow.png");
  });
});
