import React from 'react';
import PageHeading from "../../components/PageHeading";
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';

type Driver = {
    id: string;
    name: string;
    picture: string;
    joinDate: string;
    dateOfBirth: string;
    licenseNumber: string;
    licenseExpiry: string;
    permanentAddress: string;
};



export const drivers: Driver[] = [
    {
        id: '1',
        name: 'Abdul Karim',
        picture: 'https://randomuser.me/api/portraits/men/11.jpg',
        joinDate: '2022-03-10',
        dateOfBirth: '1988-07-25',
        licenseNumber: 'BDL-A1-234567',
        licenseExpiry: '2025-03-10',
        permanentAddress: 'Road 5, House 10, Mirpur, Dhaka',
    },
    {
        id: '2',
        name: 'Rahim Uddin',
        picture: 'https://randomuser.me/api/portraits/men/12.jpg', // Changed to male portrait
        joinDate: '2021-06-15',
        dateOfBirth: '1990-02-18',
        licenseNumber: 'BDL-B2-890123',
        licenseExpiry: '2024-06-15',
        permanentAddress: 'New Bridge Rd, Halishahar, Chittagong',
    },
    {
        id: '3',
        name: 'Abul Kashem',
        picture: 'https://randomuser.me/api/portraits/men/13.jpg',
        joinDate: '2020-09-01',
        dateOfBirth: '1985-11-03',
        licenseNumber: 'BDL-C3-456789',
        licenseExpiry: '2026-09-01',
        permanentAddress: 'KDA Avenue, Rupsha, Khulna',
    },
    {
        id: '4',
        name: 'Ahmed Kamal',
        picture: 'https://randomuser.me/api/portraits/men/14.jpg', // Changed to male portrait
        joinDate: '2019-11-20',
        dateOfBirth: '1992-04-01',
        licenseNumber: 'BDL-D4-012345',
        licenseExpiry: '2025-11-20',
        permanentAddress: 'Shaheb Bazar, Boalia, Rajshahi',
    },
    {
        id: '5',
        name: 'Aminul Islam',
        picture: 'https://randomuser.me/api/portraits/men/15.jpg',
        joinDate: '2023-01-25',
        dateOfBirth: '1994-09-12',
        licenseNumber: 'BDL-E5-678901',
        licenseExpiry: '2027-01-25',
        permanentAddress: 'Band Road, Sadar, Barisal',
    },
    {
        id: '6',
        name: 'Sultan Mahmud',
        picture: 'https://randomuser.me/api/portraits/men/16.jpg', // Changed to male portrait
        joinDate: '2022-04-05',
        dateOfBirth: '1991-01-30',
        licenseNumber: 'BDL-F6-234567',
        licenseExpiry: '2026-04-05',
        permanentAddress: 'Ambarkhana, Zindabazar, Sylhet',
    },
    {
        id: '7',
        name: 'Kamal Ahmed',
        picture: 'https://randomuser.me/api/portraits/men/17.jpg',
        joinDate: '2020-08-08',
        dateOfBirth: '1987-10-07',
        licenseNumber: 'BDL-G7-890123',
        licenseExpiry: '2025-08-08',
        permanentAddress: 'Station Road, Mominpur, Rangpur',
    },
    {
        id: '8',
        name: 'Jahid Hasan',
        picture: 'https://randomuser.me/api/portraits/men/18.jpg', // Changed to male portrait
        joinDate: '2021-05-12',
        dateOfBirth: '1993-03-22',
        licenseNumber: 'BDL-H8-456789',
        licenseExpiry: '2024-05-12',
        permanentAddress: 'Charpara More, Sadar, Mymensingh',
    },
    {
        id: '9',
        name: 'Shahidul Islam',
        picture: 'https://randomuser.me/api/portraits/men/19.jpg',
        joinDate: '2018-10-10',
        dateOfBirth: '1984-06-05',
        licenseNumber: 'BDL-I9-012345',
        licenseExpiry: '2023-10-10', // This driver's license would be expired as of now
        permanentAddress: 'Kandirpar, Sadar, Comilla',
    },
    {
        id: '10',
        name: 'Imran Khan',
        picture: 'https://randomuser.me/api/portraits/men/20.jpg', // Changed to male portrait
        joinDate: '2019-07-01',
        dateOfBirth: '1996-02-14',
        licenseNumber: 'BDL-J0-678901',
        licenseExpiry: '2024-07-01',
        permanentAddress: 'Chasara, Sadar, Narayanganj',
    },
];



const nameBodyTemplate = (rowData: Driver) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <img src={rowData.picture} alt={rowData.name} width={32} height={32} style={{ borderRadius: '50%' }} />
        <span>{rowData.name}</span>
    </div>
);

const Drivers = () => {
    return (
        <div className={'card'}>
            <PageHeading title={"Drivers"} />
            <DataTable  value={drivers} paginator rows={10} className="pt-2" stripedRows>
                <Column header="Name" body={nameBodyTemplate} />
                <Column field="joinDate" header="Join Date" />
                <Column field="dateOfBirth" header="Date of Birth" />
                <Column field="licenseNumber" header="License Number" />
                <Column field="licenseExpiry" header="License Expiry" />
                <Column field="permanentAddress" header="Permanent Address" />
            </DataTable>
        </div>
    );
};

export default Drivers;
