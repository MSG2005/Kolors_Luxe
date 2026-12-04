import { Button } from "@/sections/travel/components/Button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const treatmentOnlyData = [
  {
    feature: "Starting Price",
    slimming: "Custom Quote",
    skin: "Custom Quote",
    hair: "Custom Quote",
  },
  {
    feature: "Initial Consultation",
    slimming: "Included",
    skin: "Included",
    hair: "Included",
  },
  {
    feature: "Treatment Focus",
    slimming: "Fat Reduction & Body Contouring",
    skin: "Skin Rejuvenation & Correction",
    hair: "Hair Transplantation",
  },
  {
    feature: "Procedures Included",
    slimming: "Based on Assessment",
    skin: "Based on Assessment",
    hair: "Based on Assessment",
  },
  {
    feature: "Customization Level",
    slimming: "High",
    skin: "High",
    hair: "High",
  },
  {
    feature: "Treatment Duration",
    slimming: "1-4 Weeks",
    skin: "1-2 Weeks",
    hair: "1-3 Days",
  },
  {
    feature: "Monitoring & Tracking",
    slimming: "Weekly Progress",
    skin: "During Treatment",
    hair: "Post-Procedure",
  },
  {
    feature: "Post-Treatment Care",
    slimming: "Detailed Guidelines",
    skin: "Skincare Regimen",
    hair: "Recovery Protocol",
  },
  {
    feature: "Follow-Ups",
    slimming: "Virtual Sessions",
    skin: "Virtual Sessions",
    hair: "Virtual Sessions",
  },
  {
    feature: "Ideal For",
    slimming: "Long-term Transformation",
    skin: "Targeted Skin Goals",
    hair: "Permanent Solutions",
  },
];

const treatmentTravelData = [
  {
    feature: "Starting Price",
    slimming: "Custom Quote",
    skin: "Custom Quote",
    hair: "Custom Quote",
  },
  {
    feature: "Treatment Included",
    slimming: "Full Program",
    skin: "Full Program",
    hair: "Full Program",
  },
  {
    feature: "Accommodation Duration",
    slimming: "7-28 Nights",
    skin: "5-14 Nights",
    hair: "3-7 Nights",
  },
  {
    feature: "Meals",
    slimming: "Diet Plan Included",
    skin: "Breakfast Included",
    hair: "Breakfast Included",
  },
  {
    feature: "Airport Transfers",
    slimming: "Round Trip",
    skin: "Round Trip",
    hair: "Round Trip",
  },
  {
    feature: "Local Assistance",
    slimming: "Dedicated Coordinator",
    skin: "Dedicated Coordinator",
    hair: "Dedicated Coordinator",
  },
  {
    feature: "Language Support",
    slimming: "English & More",
    skin: "English & More",
    hair: "English & More",
  },
  {
    feature: "Recovery & Wellness",
    slimming: "Wellness Activities",
    skin: "Relaxation Options",
    hair: "Comfort Stay",
  },
  {
    feature: "City Experience",
    slimming: "Available",
    skin: "Available",
    hair: "Available",
  },
  {
    feature: "Follow-Ups",
    slimming: "In-Person + Virtual",
    skin: "In-Person + Virtual",
    hair: "In-Person + Virtual",
  },
  {
    feature: "Ideal For",
    slimming: "Complete Transformation Journey",
    skin: "Wellness Retreat",
    hair: "Quick & Comprehensive",
  },
];

interface ComparisonTableProps {
  title: string;
  subtitle: string;
  data: typeof treatmentOnlyData;
  columns: { key: string; label: string }[];
}

const ComparisonTable = ({
  title,
  subtitle,
  data,
  columns,
}: ComparisonTableProps) => {
  return (
    <div className="bg-card rounded-2xl border border-border shadow-card overflow-hidden">
      <div className="p-8 border-b border-border bg-secondary/30">
        <h3 className="font-display text-2xl font-bold text-foreground">
          {title}
        </h3>
        <p className="text-muted-foreground mt-2">{subtitle}</p>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-primary hover:bg-primary">
              <TableHead className="text-primary-foreground font-semibold py-4 px-6 min-w-[200px]">
                Feature
              </TableHead>
              {columns.map((col) => (
                <TableHead
                  key={col.key}
                  className="text-primary-foreground font-semibold py-4 px-6 text-center min-w-[180px]"
                >
                  {col.label}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((row, idx) => (
              <TableRow
                key={row.feature}
                className={idx % 2 === 0 ? "bg-background" : "bg-secondary/20"}
              >
                <TableCell className="font-medium text-foreground py-4 px-6">
                  {row.feature}
                </TableCell>
                {columns.map((col) => (
                  <TableCell
                    key={col.key}
                    className="text-muted-foreground py-4 px-6 text-center"
                  >
                    {row[col.key as keyof typeof row]}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

const ComparisonTables = () => {
  return (
    <section id="compare" className="py-20 bg-background">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Compare Our Packages
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Detailed comparison to help you make the right choice
          </p>
        </div>

        <div className="space-y-12 max-w-6xl mx-auto">
          <ComparisonTable
            title="🩺 Treatment-Only Comparison"
            subtitle="Core medical treatments without travel assistance"
            data={treatmentOnlyData}
            columns={[
              { key: "slimming", label: "Slimming" },
              { key: "skin", label: "Skin Treatments" },
              { key: "hair", label: "Hair Transplantation" },
            ]}
          />

          <ComparisonTable
            title="✈️ Treatment + Travel Comparison"
            subtitle="Complete end-to-end medical tourism packages"
            data={treatmentTravelData}
            columns={[
              { key: "slimming", label: "Slimming + Travel" },
              { key: "skin", label: "Skin + Travel" },
              { key: "hair", label: "Hair Transplantation + Travel" },
            ]}
          />
        </div>
      </div>
    </section>
  );
};

export default ComparisonTables;
