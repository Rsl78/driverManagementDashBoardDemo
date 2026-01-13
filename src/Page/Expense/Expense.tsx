import React from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import PageHeading from "../../components/PageHeading";

type Expense = {
    id: string;
    date: string;
    amount: number;
    purpose: string;
    reference: string;
    remark: string;
    carNumber?: string;
};

// Assuming an Expense interface exists:
// interface Expense {
//     id: string;
//     date: string; // YYYY-MM-DD
//     amount: number; // In BDT
//     purpose: string;
//     reference: string; // Expense reference/receipt number
//     remark?: string;
//     carNumber?: string; // Optional: Link to a specific car if applicable
// }

export const expenses: Expense[] = [
    {
        id: "1",
        date: "2024-06-01",
        amount: 2800, // For a long trip, fuel amount is higher
        purpose: "Fuel",
        reference: "F-GJ-2024-001",
        remark: "Full tank for Dhaka-Chittagong trip (Toyota Allion)",
        carNumber: "DHAKA METRO-GA-18-9876", // Linked to vehicle 1
    },
    {
        id: "2",
        date: "2024-06-02",
        amount: 1500,
        purpose: "Driver Allowance",
        reference: "DA-GJ-2024-001",
        remark: "Allowance for Abdul Karim (Dhaka-Chittagong)",
    },
    {
        id: "3",
        date: "2024-06-03",
        amount: 750,
        purpose: "Toll",
        reference: "T-GJ-2024-001",
        remark: "Padma Bridge Toll (Khulna-Jessore trip, Honda Civic)",
        carNumber: "CHITTAGONG METRO-GA-14-1234", // Linked to vehicle 3 (assuming its trip)
    },
    {
        id: "4",
        date: "2024-06-04",
        amount: 6500,
        purpose: "Maintenance",
        reference: "M-GJ-2024-001",
        remark: "Oil change and filter replacement (Toyota Premio)",
        carNumber: "DHAKA METRO-GHA-17-5432", // Linked to vehicle 2
    },
    {
        id: "5",
        date: "2024-06-05",
        amount: 3200,
        purpose: "Fuel",
        reference: "F-GJ-2024-002",
        remark: "Diesel for Barisal-Sylhet trip (Nissan X-Trail)",
        carNumber: "BARISAL METRO-CHA-15-6677", // Linked to vehicle 8
    },
    {
        id: "6",
        date: "2024-06-06",
        amount: 400,
        purpose: "Car Wash",
        reference: "CW-GJ-2024-001",
        remark: "Exterior and interior cleaning (Hyundai Creta)",
        carNumber: "RAJSHAHI METRO-GA-13-2233", // Linked to vehicle 6
    },
    {
        id: "7",
        date: "2024-06-07",
        amount: 8000,
        purpose: "Vehicle License Renewal",
        reference: "LR-GJ-2024-001",
        remark: "Annual fitness certificate and road tax token renewal (Mitsubishi Lancer)",
        carNumber: "KHULNA METRO-KA-11-6789", // Linked to vehicle 4 (expired license in data)
    },
    {
        id: "8",
        date: "2024-06-08",
        amount: 1800,
        purpose: "Tyre Puncture Repair",
        reference: "R-GJ-2024-001",
        remark: "Two tyres repaired after small incident (Suzuki Ciaz)",
        carNumber: "MYMENSINGH METRO-GHA-12-8899", // Linked to vehicle 9
    },
    {
        id: "9",
        date: "2024-06-09",
        amount: 2200,
        purpose: "Driver Accommodation",
        reference: "DA-GJ-2024-002",
        remark: "Overnight stay for driver Rahim Uddin in Khulna",
    },
    {
        id: "10",
        date: "2024-06-10",
        amount: 900,
        purpose: "Toll",
        reference: "T-GJ-2024-002",
        remark: "Multiple tolls for Dhaka-Sylhet route (Toyota Hiace)",
        carNumber: "DHAKA METRO-JA-20-1122", // Linked to vehicle 10
    },
];

export default function ExpensePage() {
    return (
        <div className="card">
            <PageHeading title={"Expense"} />
            <DataTable
                value={expenses } // Cast to Expense[] if TypeScript complains
                paginator
                rows={10}
                stripedRows
                className={'pt-2'}
                // Optional: Add global filter for search functionality
                // globalFilterFields={['date', 'amount', 'purpose', 'reference', 'remark', 'carNumber']}
            >
                <Column field="date" header="Date" sortable /> {/* Added sortable */}
                <Column field="amount" header="Amount (BDT)" sortable /> {/* Added BDT and sortable */}
                <Column field="purpose" header="Purpose" sortable /> {/* Added sortable */}
                <Column field="carNumber" header="Car No." sortable /> {/* New Column for Car Number */}
                <Column field="reference" header="Reference" sortable /> {/* Added sortable */}
                <Column field="remark" header="Remark" />
            </DataTable>
        </div>
    );
}
