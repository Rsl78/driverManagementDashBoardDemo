import React from 'react';
import PageHeading from "../../components/PageHeading";
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';

type Vehicle = {
    id: string;
    model: string;
    registrationNumber: string;
    buyingDate: string;
    licenseExpiry: string;
    engineCC: number;
    color: string;
    owner: string;
    remarks?: string;
};

// Assuming a Vehicle interface exists:
// interface Vehicle {
//     id: string;
//     model: string;
//     registrationNumber: string;
//     buyingDate: string; // YYYY-MM-DD
//     licenseExpiry: string; // YYYY-MM-DD (Fitness/Tax token expiry for BD context)
//     engineCC: number;
//     color: string;
//     owner: string; // Company name or individual if it's a partner vehicle
//     remarks?: string;
// }

export const vehicles: Vehicle[] = [
    {
        id: '1',
        model: 'Toyota Allion', // Very popular for rentals
        registrationNumber: 'DHAKA METRO-GA-18-9876', // Realistic BD plate
        buyingDate: '2020-08-20',
        licenseExpiry: '2025-08-20',
        engineCC: 1500,
        color: 'White',
        owner: 'Global Journeys Rentals',
        remarks: 'Excellent condition, premium sedan',
    },
    {
        id: '2',
        model: 'Toyota Premio', // Another popular option
        registrationNumber: 'DHAKA METRO-GHA-17-5432',
        buyingDate: '2019-11-10',
        licenseExpiry: '2024-11-10', // Nearing expiry
        engineCC: 1500,
        color: 'Pearl White',
        owner: 'Global Journeys Rentals',
        remarks: 'Regularly serviced',
    },
    {
        id: '3',
        model: 'Honda Civic',
        registrationNumber: 'CHITTAGONG METRO-GA-14-1234',
        buyingDate: '2021-03-25',
        licenseExpiry: '2026-03-25',
        engineCC: 1800,
        color: 'Black',
        owner: 'Global Journeys Rentals',
        remarks: 'Sports trim, good for corporate clients',
    },
    {
        id: '4',
        model: 'Mitsubishi Lancer', // Common in BD
        registrationNumber: 'KHULNA METRO-KA-11-6789',
        buyingDate: '2018-05-01',
        licenseExpiry: '2023-05-01', // Expired license - good for testing!
        engineCC: 1600,
        color: 'Silver',
        owner: 'Global Journeys Rentals',
        remarks: 'Older model, due for renewal/replacement',
    },
    {
        id: '5',
        model: 'Toyota Noah', // Popular microbus/van for family/group trips
        registrationNumber: 'DHAKA METRO-CHA-19-0011',
        buyingDate: '2022-01-05',
        licenseExpiry: '2027-01-05',
        engineCC: 2000,
        color: 'Gray',
        owner: 'Global Journeys Rentals',
        remarks: '7-seater, ideal for group travel',
    },
    {
        id: '6',
        model: 'Hyundai Creta', // Popular compact SUV
        registrationNumber: 'RAJSHAHI METRO-GA-13-2233',
        buyingDate: '2021-09-12',
        licenseExpiry: '2026-09-12',
        engineCC: 1500,
        color: 'Red',
        owner: 'Global Journeys Rentals',
        remarks: 'Comfortable SUV, recent minor service',
    },
    {
        id: '7',
        model: 'Toyota Corolla Axio', // Another popular compact sedan
        registrationNumber: 'SYLHET METRO-KHA-16-4455',
        buyingDate: '2020-04-30',
        licenseExpiry: '2025-04-30',
        engineCC: 1300,
        color: 'Blue',
        owner: 'Global Journeys Rentals',
        remarks: 'Fuel-efficient, reliable',
    },
    {
        id: '8',
        model: 'Nissan X-Trail', // Common SUV
        registrationNumber: 'BARISAL METRO-CHA-15-6677',
        buyingDate: '2019-02-14',
        licenseExpiry: '2024-02-14', // Nearing expiry
        engineCC: 2000,
        color: 'Brown',
        owner: 'Global Journeys Rentals',
        remarks: 'Spacious, 4x4 capability',
    },
    {
        id: '9',
        model: 'Suzuki Ciaz', // Mid-range sedan
        registrationNumber: 'MYMENSINGH METRO-GHA-12-8899',
        buyingDate: '2022-07-01',
        licenseExpiry: '2027-07-01',
        engineCC: 1400,
        color: 'Silver',
        owner: 'Global Journeys Rentals',
        remarks: 'Newer addition to the fleet',
    },
    {
        id: '10',
        model: 'Toyota Hiace (Commuter)', // Very common for larger groups/commercial
        registrationNumber: 'DHAKA METRO-JA-20-1122',
        buyingDate: '2021-10-20',
        licenseExpiry: '2026-10-20',
        engineCC: 2500,
        color: 'White',
        owner: 'Global Journeys Rentals',
        remarks: '12-seater, ideal for tour groups',
    },
];

const Vehicles = () => {
    return (
        <div className={'card'}>
            <PageHeading title={"Vehicles"} />
            <DataTable value={vehicles} paginator rows={10} className="pt-2" stripedRows>
                <Column field="model" header="Model" />
                <Column field="registrationNumber" header="Registration No." />
                <Column field="buyingDate" header="Buying Date" />
                <Column field="licenseExpiry" header="License Expiry" />
                <Column field="engineCC" header="Engine CC" />
                <Column field="color" header="Color" />
                {/*<Column field="owner" header="Owner" />*/}
                <Column field="remarks" header="Remarks" />
            </DataTable>
        </div>
    );
};

export default Vehicles;
