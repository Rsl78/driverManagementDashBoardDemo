import React from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import PageHeading from "../../components/PageHeading";

type Income = {
    id: string;
    tripNumber: string;
    date: string;
    amount: number;
    paidBy: string;
    reference: string;
    carNumber: string;
    paymentType: 'Advance' | 'Full Payment' | 'Due Payment';
};

// Assuming an updated Income interface exists:
// interface Income {
//     id: string;
//     tripNumber: string;
//     date: string; // YYYY-MM-DD
//     amount: number; // In BDT
//     paidBy: string; // Customer's name
//     reference: string; // Invoice or transaction reference
//     carNumber: string; // Registration number of the car
//     paymentType: 'Advance' | 'Full Payment' | 'Due Payment'; // New field
// }

export const incomes: Income[] = [
    {
        id: "1",
        tripNumber: "TRIP-1",
        date: "2024-06-01",
        amount: 10200,
        paidBy: "Mr. Hasan Mahmud",
        reference: "INV-GJ-2024-001",
        carNumber: "DHAKA METRO-GA-18-9876",
        paymentType: 'Full Payment',
    },
    {
        id: "2",
        tripNumber: "TRIP-4",
        date: "2024-06-04",
        amount: 9750,
        paidBy: "Mrs. Nabila Akter",
        reference: "INV-GJ-2024-002",
        carNumber: "RAJSHAHI METRO-GA-13-2233",
        paymentType: 'Full Payment',
    },
    {
        id: "3",
        tripNumber: "TRIP-7",
        date: "2024-05-28",
        amount: 4500,
        paidBy: "Engineer Firoz Khan",
        reference: "INV-GJ-2024-003",
        carNumber: "SYLHET METRO-KHA-16-4455",
        paymentType: 'Full Payment',
    },
    {
        id: "4",
        tripNumber: "TRIP-3",
        date: "2024-06-20",
        amount: 4500, // 50% advance from trips[2].rent (9000 * 0.5)
        paidBy: "Dr. Alim Rahman",
        reference: "ADV-GJ-2024-004",
        carNumber: "DHAKA METRO-CHA-19-0011",
        paymentType: 'Advance',
    },
    {
        id: "5",
        tripNumber: "TRIP-6",
        date: "2024-06-15",
        amount: 10400,
        paidBy: "Mr. Shafiqul Islam",
        reference: "INV-GJ-2024-005",
        carNumber: "SYLHET METRO-KHA-16-4455",
        paymentType: 'Full Payment',
    },
    {
        id: "6",
        tripNumber: "TRIP-9",
        date: "2024-06-08",
        amount: 2600,
        paidBy: "Ms. Nazma Begum",
        reference: "INV-GJ-2024-006",
        carNumber: "MYMENSINGH METRO-GHA-12-8899",
        paymentType: 'Full Payment',
    },
    {
        id: "7",
        tripNumber: "TRIP-10",
        date: "2024-06-25",
        amount: 2000,
        paidBy: "Engineer Farhad Hossen",
        reference: "INV-GJ-2024-007",
        carNumber: "DHAKA METRO-JA-20-1122",
        paymentType: 'Full Payment',
    },
    {
        id: "8",
        tripNumber: "TRIP-2",
        date: "2024-06-10",
        amount: 13100,
        paidBy: "Mrs. Shahnaz Parvin",
        reference: "INV-GJ-2024-008",
        carNumber: "CHITTAGONG METRO-GA-14-1234",
        paymentType: 'Full Payment',
    },
    {
        id: "9",
        tripNumber: "TRIP-5",
        date: "2024-06-05",
        amount: 16800,
        paidBy: "Mr. Rafiqul Islam",
        reference: "INV-GJ-2024-009",
        carNumber: "BARISAL METRO-CHA-15-6677",
        paymentType: 'Full Payment',
    },
    {
        id: "10",
        tripNumber: "TRIP-8",
        date: "2024-06-12",
        amount: 5580, // 30% advance from trips[7].rent (18600 * 0.3)
        paidBy: "Ms. Tania Sultana",
        reference: "ADV-GJ-2024-010",
        carNumber: "DHAKA METRO-JA-20-1122",
        paymentType: 'Advance',
    },
];

export default function IncomePage() {
    return (
        <div className=" card">
            {/*<h3>Income Records</h3>*/}
            <PageHeading title={"Income"} />
            <DataTable className={"pt-2"} value={incomes} paginator rows={10} stripedRows>
                <Column field="tripNumber" header="Trip Number" />
                <Column field="date" header="Date" />
                <Column field="amount" header="Amount" />
                <Column field="paymentType" header="Payment Type" />
                <Column field="paidBy" header="Paid By" />
                <Column field="reference" header="Reference" />
                <Column field="carNumber" header="Car Number" />
            </DataTable>
        </div>
    );
}
