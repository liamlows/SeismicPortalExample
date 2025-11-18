import SeismicPieChart from "@/components/modules/seismic-pie-chart";
import SeismicRealtime from "@/components/modules/seismic-realtime";
import SeismicTable from "@/components/modules/seismic-table";
import SeismicBarChart from "@/components/modules/seismic-bar-chart";

export default function DashboardPage() {
  return (
    <div className="mt-12 p-4 grid grid-cols-2 gap-4">
      <SeismicRealtime className="col-span-2" />
      <SeismicPieChart className="col-span-2 lg:col-span-1" />
      <SeismicBarChart className="col-span-2 lg:col-span-1" />
      <SeismicTable className="col-span-2" />
    </div>
  );
}
