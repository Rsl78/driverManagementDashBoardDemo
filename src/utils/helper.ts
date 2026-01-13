import {Toast} from "primereact/toast";
import React from "react";
import moment from "moment";
import {baseUrl} from "./webinfo";

export  function callToast(
    toast: React.RefObject<Toast | null>,
    type: boolean | string,
    msg: string,
    life: number = 3000,
    isHtml: boolean = false
) {
    if (toast?.current) {
        toast.current.show({
            severity: type === "warn" ? "warn" : type ? "success" : "error",
            summary: type === "warn" ? "Warning" : type ? "Successful" : "Error",
            detail: isHtml ? React.createElement("span", {dangerouslySetInnerHTML: {__html: msg}}) : msg,
            life
        });
    }
}


export const formattedDateTime = (date: string | Date, isTime: boolean = false) => {
    return moment(date).format(`${isTime ? `h:mm A,` : ""} DD MMM YYYY`)
}

// export const hidePopup = (ref: { current: number }) => {
//     ref.current = 0
// }



//Delete function
export const handleDelete = async (params: deleteParams) => {
    const {
        id, endPoint, name, data = [], setData, token,
        toast, setUpdate, currentPage, setCurrentPage, router
    } = params
    const url = `${baseUrl?.url}${endPoint}`;
    const payload = {
        ids  : id?.map((item: any) => item.id)
    }

    const options: RequestInit = {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${token}`,
            "content-type": 'application/json',
        },

        body: JSON.stringify(payload),
    };

    try {
        const res = await fetch(url, options);
        const responseData = await res.json();


        if (res.ok) {
            if (data.length === 1 && currentPage && setCurrentPage) {
                const newPage = Math.max(currentPage - 1, 1);
                setCurrentPage(newPage);
                if (router) {
                    router(`?page=${newPage}`, {replace: true});
                }
                if (setUpdate) {
                    setUpdate((previous: boolean) => !previous);
                }
            }
            if (data?.length > 0 && setData) {
                const tempArray = id?.map((item: any) => item.id)
                const filteredData =data.filter((item: any) => !tempArray.includes(item?.id))
                setData(filteredData);
            }
            if (setUpdate) {
                setUpdate((previous: boolean) => !previous);
            }
            callToast(toast, true, `${name}${id.length>0 ? 's' : ''} deleted successfully`);

        } else {
            callToast(toast, false, responseData?.message || 'Deletion failed');
        }
    } catch (error: any) {
        callToast(toast, false, error?.message || 'An error occurred');
    }
};



// Capitalize first letter
export const capitalize = (text: string): string =>
    text.charAt(0).toUpperCase() + text.slice(1);
