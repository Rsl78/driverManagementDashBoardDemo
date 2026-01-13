import type { MenuModel } from "../types";
import AppSubMenu from "./AppSubMenu";

const AppMenu = () => {
    const model: MenuModel[] = [
        {
            label: "Dashboards",
            icon: "pi pi-home",
            items: [
                {
                    label: "Home",
                    icon: "pi pi-fw pi-home",
                    to: "/",
                },
                {
                    label: "Drivers",
                    icon: "pi pi-fw pi-user",
                    to: "/drivers",
                },
                {
                    label:"Vehicles",
                    icon: "pi pi-fw pi-car",
                    to: "/vehicles",
                },
                {
                    label: "Trips",
                    icon: "pi pi-fw pi-calendar",
                    to: "/trips",
                },
                {
                    label:"Income",
                    icon: "pi pi-fw pi-credit-card",
                    to: "/income",
                },
                {
                    label:"Expense",
                    icon: "pi pi-fw pi-money-bill",
                    to: "/expense",
                }

                // {
                //     label: "Contact Us",
                //     icon: "pi pi-fw pi-envelope",
                //     to: "/contact-us",
                // }
                // {
                //     label: "Banking",
                //     icon: "pi pi-fw pi-image",
                //     to: "/dashboard-banking",
                // },
                // {
                //     label: "Registration",
                //     icon: "pi pi-fw pi-user-plus",
                //     to: "/registration",
                // }
            ],
        },

    ];

    return <AppSubMenu model={model} />;
};

export default AppMenu;
