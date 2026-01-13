interface deleteParams{
    id: number[] | any[],
    endPoint: string,
    name: string,
    data?: any[],
    setData?: Function,
    update?: boolean,
    setUpdate?: Function,
    refetch?: Function
    toast: Toast | any,
    token: string,
    currentPage?: number,
    setCurrentPage?: Function,
    router?: any
}


interface contactUs{
    id: number,
    name: string,
    email: string,
    message?: string,
    createdAt: Date | string,
    updatedAt: Date | string,
}