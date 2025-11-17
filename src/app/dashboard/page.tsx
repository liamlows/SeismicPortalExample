import SeismicRealtime from "@/components/modules/seismic-realtime";
import SeismicTable from "@/components/modules/seismic-table";

export default function DashboardPage() {
  return (
    <div className="mt-12 p-4 grid grid-cols-2 gap-4">
      <SeismicRealtime className="col-span-2" />
      <SeismicTable className="col-span-2" />
    </div>
  );
}
