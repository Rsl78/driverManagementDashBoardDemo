import React, {useContext, useRef, useState} from 'react';
import {Toast} from "primereact/toast";
import PageHeading from "../../components/PageHeading";
import {ConfirmPopup, confirmPopup} from "primereact/confirmpopup";
import {useFetch} from "../../layout/hooks/useFetch";
import {DataTable} from "primereact/datatable";
import {Column} from "primereact/column";
import {formattedDateTime, handleDelete} from "../../utils/helper";
import {useNavigate} from "react-router-dom";
import {LayoutContext} from "../../layout/context/LayoutContext";
import {usePagination} from "../../layout/hooks/usePagination";


const ContactUs = () => {

    const toast = useRef<Toast | null>(null);
    const [selectedEvents, setSelectedEvents] = useState<contactUs[]>([])
    const [refresh, setRefresh] = useState(false)
    const [expandedRows, setExpandedRows] = useState<any | undefined>(undefined);
    const {accessToken} = useContext(LayoutContext)

    // url start
    const deleteTableDataEndpointUrl = "/contact-us/bulk-delete"
    const tableDataEndpointUrl = "/contact-us"
    //url end

    const navigate = useNavigate();
    const {page, setPage, limitData, handlePageChange} = usePagination()

    // pagination start
    // const [limitData, setLimitData] = useState<number>(10);
    // const [page, setPage] = useState<number>(1);
    // const [searchParams, setSearchParams] = useSearchParams();
    // const navigate = useNavigate();
    //
    // useEffect(() => {
    //     const pageParams = searchParams.get('page');
    //     if (pageParams) {
    //         const pageNum = parseInt(pageParams, 10);
    //         setPage(pageNum);
    //     } else {
    //         setSearchParams({page: '1'});
    //         setPage(1);
    //     }
    // }, [searchParams, setSearchParams]);
    //
    // const handlePageChange = (e: DataTableStateEvent) => {
    //     setLimitData(e.rows);
    //     let pages = e.first / e.rows + 1;
    //     setSearchParams({page: pages.toString()});
    // };
    // pagination end


    // expandable templates start
    const allowExpansion = (rowData: contactUs) => {
        return rowData?.message!.length > 0;
    };

    const rowExpansionTemplate = (data: contactUs) => {
        // console.log("row data",data)
        return (
            <div className="p-4  rounded-md shadow-sm">
                <h6 className="text-lg font-semibold mb-2 text-gray-700 flex items-center gap-2">
                    Message
                </h6>
                <p className="text-gray-600 text-base">{data?.message}</p>
            </div>
        );
    };


    // expandable templates end
    const accept = () => {
        const deleteParams: deleteParams = {
            id: selectedEvents,
            endPoint: deleteTableDataEndpointUrl,
            name: "Contact Us messages",
            toast: toast,
            token: accessToken,
            data: tableDataList,
            update: refresh,
            setUpdate: setRefresh,
            currentPage: page,
            setCurrentPage: setPage,
            router: navigate
        }
        handleDelete(deleteParams).then()
    }
    // delete end


    const {data: tableDataList, totalData, loading} = useFetch(`${tableDataEndpointUrl}?page=${page}&limit=${limitData}`, [refresh])
    // console.log(tableDataList, totalData)
    return (
        <div className="card">
            <Toast ref={toast}/>
            <ConfirmPopup/>
            <PageHeading
                title={"Contact Us"}
                isDelete={selectedEvents?.length > 0}
                // deleteDisabled={selectedEvents?.length === 0}
                // isDelete={true}
                deleteFunction={(event: any) => {
                    confirmPopup({
                        target: event.currentTarget,
                        message: 'Do you want to delete this message?',
                        icon: 'pi pi-info-circle',
                        acceptClassName: 'p-button-danger',
                        accept,
                        onHide() {
                            setSelectedEvents([])
                        }
                    })
                }}
            />

            <DataTable
                value={tableDataList}
                dataKey="id"
                tableStyle={{minWidth: '50rem'}}
                selectionMode={'multiple'}
                stripedRows
                selection={selectedEvents!}
                onSelectionChange={(e) => setSelectedEvents(e.value)}
                // paginator={tableDataList?.length > 0}
                paginator = {totalData> limitData}
                lazy
                first={(page - 1) * limitData}
                rows={limitData}
                totalRecords={totalData}
                loading={loading}
                onPage={handlePageChange}
                //expand
                expandedRows={expandedRows}
                onRowToggle={(e) => setExpandedRows(e.data)}
                rowExpansionTemplate={rowExpansionTemplate}
                //filter
                // filterDisplay="row"
            >
                <Column expander={allowExpansion} style={{width: '3rem'}}/>
                <Column selectionMode="multiple" headerStyle={{width: '3rem'}}/>
                <Column
                    field="name"
                    header="Name"
                    style={{width: '30%'}}
                    // body={fundTypeBodyTemplate}
                    // filter
                    // showFilterMenu={false}
                    // filterElement={fundTypeFilterDropdownTemplate}
                    headerClassName={"white-space-nowrap"}
                />
                <Column
                    field="email"
                    header="Email"
                    style={{width: '30%'}}
                    // body={fundTypeBodyTemplate}
                    // filter
                    // showFilterMenu={false}
                    // filterElement={fundTypeFilterDropdownTemplate}
                    headerClassName={"white-space-nowrap"}
                />
                <Column
                    field={"modified_at"}
                    header={"Time"}
                    style={{width: '30%'}}
                    headerClassName={"white-space-nowrap"}
                    body={(rowData) => formattedDateTime(rowData?.created_at, true)}
                />
            </DataTable>
        </div>
    );
};

export default ContactUs;