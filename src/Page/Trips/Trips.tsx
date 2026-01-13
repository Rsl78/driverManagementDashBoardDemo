import React from 'react';
import PageHeading from "../../components/PageHeading";
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Tag } from 'primereact/tag';

type Trip = {
    id: string;
    tripDate: string;
    driver: string;
    vehicle: string;
    origin: string;
    destination: string;
    distanceKm: number;
    status: 'Running' | 'Completed' | 'Booking';
    rent: number;
    remarks?: string;
};

// Assuming a Trip interface exists:
// interface Trip {
//     id: string;
//     tripDate: string; // YYYY-MM-DD
//     driver: string; // Driver's name
//     vehicle: string; // Vehicle's model
//     origin: string;
//     destination: string;
//     distanceKm: number;
//     status: 'Completed' | 'Running' | 'Booking';
//     rent: number; // In BDT
//     remarks?: string;
// }

export const trips: Trip[] = [
    {
        id: '1',
        tripDate: '2024-06-01', // Completed
        driver: 'Abdul Karim', // From updated drivers list
        vehicle: 'Toyota Allion', // From updated vehicles list
        origin: 'Dhaka',
        destination: 'Chittagong',
        distanceKm: 255, // Realistic distance
        status: 'Completed',
        // Rent Calculation: (255 km * BDT 38/km) + BDT 500 (tolls/buffer) = 9690 + 500 = 10190
        rent: 10200, // Realistic rent
        remarks: 'No traffic issues, reached on time',
    },
    {
        id: '2',
        tripDate: '2024-06-10', // Around current date, 'Running'
        driver: 'Rahim Uddin', // From updated drivers list
        vehicle: 'Honda Civic', // From updated vehicles list
        origin: 'Chittagong',
        destination: 'Khulna',
        distanceKm: 310, // Realistic distance for this route
        status: 'Running',
        // Rent Calculation: (310 km * BDT 40/km) + BDT 700 (tolls/buffer) = 12400 + 700 = 13100
        rent: 13100,
        remarks: 'Currently en route, expected slight delay due to fog',
    },
    {
        id: '3',
        tripDate: '2024-06-20', // Future date, 'Booking'
        driver: 'Abul Kashem', // From updated drivers list
        vehicle: 'Toyota Noah', // From updated vehicles list (7-seater, good for groups)
        origin: 'Khulna',
        destination: 'Rajshahi',
        distanceKm: 205, // Realistic distance
        status: 'Booking',
        // Rent Calculation: (205 km * BDT 42/km for group vehicle) + BDT 400 (tolls/buffer) = 8610 + 400 = 9010
        rent: 9000,
        remarks: 'Booking confirmed for a family tour. Special request for child seat.',
    },
    {
        id: '4',
        tripDate: '2024-06-04', // Completed
        driver: 'Ahmed Kamal', // From updated drivers list
        vehicle: 'Hyundai Creta', // From updated vehicles list
        origin: 'Rajshahi',
        destination: 'Barisal',
        distanceKm: 240, // Realistic distance (might involve ferry/bridge)
        status: 'Completed',
        // Rent Calculation: (240 km * BDT 38/km) + BDT 600 (tolls/ferry/buffer) = 9120 + 600 = 9720
        rent: 9750,
        remarks: 'Had to take a detour, minor delay. Ferry crossed smoothly.',
    },
    {
        id: '5',
        tripDate: '2024-06-05', // Running
        driver: 'Aminul Islam', // From updated drivers list
        vehicle: 'Nissan X-Trail', // From updated vehicles list
        origin: 'Barisal',
        destination: 'Sylhet',
        distanceKm: 400, // Long distance
        status: 'Running',
        // Rent Calculation: (400 km * BDT 40/km) + BDT 800 (tolls/buffer) = 16000 + 800 = 16800
        rent: 16800,
        remarks: 'Driver reported heavy rain near Comilla, proceeding cautiously.',
    },
    {
        id: '6',
        tripDate: '2024-06-15', // Future, Booking
        driver: 'Sultan Mahmud',
        vehicle: 'Toyota Corolla Axio',
        origin: 'Sylhet',
        destination: 'Dhaka',
        distanceKm: 260,
        status: 'Booking',
        // Rent Calculation: (260 km * BDT 38/km) + BDT 500 = 9880 + 500 = 10380
        rent: 10400,
        remarks: 'Client requested specific pickup time 6:00 AM.',
    },
    {
        id: '7',
        tripDate: '2024-05-28', // Completed
        driver: 'Kamal Ahmed',
        vehicle: 'Mitsubishi Lancer', // Expired license vehicle - good for checks
        origin: 'Dhaka',
        destination: 'Mymensingh',
        distanceKm: 120,
        status: 'Completed',
        // Rent Calculation: (120 km * BDT 35/km) + BDT 300 = 4200 + 300 = 4500
        rent: 4500,
        remarks: 'Vehicle license expired. Needs urgent renewal before next trip.', // Flagged for attention
    },
    {
        id: '8',
        tripDate: '2024-06-12', // Future, Booking
        driver: 'Jahid Hasan',
        vehicle: 'Toyota Hiace (Commuter)', // Group vehicle
        origin: 'Dhaka',
        destination: 'Cox\'s Bazar',
        distanceKm: 390,
        status: 'Booking',
        // Rent Calculation: (390 km * BDT 45/km for Hiace) + BDT 1000 = 17550 + 1000 = 18550
        rent: 18600,
        remarks: 'Booking for a large group. Confirmed extra luggage space.',
    },
    {
        id: '9',
        tripDate: '2024-06-08', // Running (example of a short local/nearby trip)
        driver: 'Shahidul Islam',
        vehicle: 'Suzuki Ciaz',
        origin: 'Comilla',
        destination: 'Feni',
        distanceKm: 60,
        status: 'Running',
        // Rent Calculation: (60 km * BDT 40/km) + BDT 200 = 2400 + 200 = 2600
        rent: 2600,
        remarks: 'Short inter-district transfer. Expected to finish soon.',
    },
    {
        id: '10',
        tripDate: '2024-06-25', // Future, Booking
        driver: 'Imran Khan',
        vehicle: 'Toyota Premio',
        origin: 'Narayanganj',
        destination: 'Dhaka',
        distanceKm: 30, // Very short, local trip
        status: 'Booking',
        // Rent Calculation: (30 km * BDT 50/km for short local) + BDT 500 (minimum fare) = 1500 + 500 = 2000
        rent: 2000,
        remarks: 'Local transfer within Dhaka region. Minimum fare applied.',
    },
];

const statusBodyTemplate = (rowData: Trip) => {
    let severity: 'success' | 'info' | 'warning' = 'info';
    if (rowData.status === 'Completed') severity = 'success';
    else if (rowData.status === 'Running') severity = 'info';
    else if (rowData.status === 'Booking') severity = 'warning';

    return (
        <Tag value={rowData.status} severity={severity} className="p-mr-2" />
    );
};

const Trips = () => {
    return (
        <div className="card">
            <PageHeading title={"Trips"} />
            <DataTable value={trips} paginator rows={10} className="pt-2" stripedRows>
                <Column field="tripDate" header="Trip Date" />
                <Column field="driver" header="Driver" />
                <Column field="vehicle" header="Vehicle" />
                <Column field="origin" header="Origin" />
                <Column field="destination" header="Destination" />
                <Column field="distanceKm" header="Distance (km)" />
                <Column header="Status" body={statusBodyTemplate} />
                <Column field="rent" header="Rent" />
                <Column field="remarks" header="Remarks" />
            </DataTable>
        </div>
    );
};

export default Trips;
