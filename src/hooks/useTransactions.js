import { getTransactions } from "@/services/apiTransactions";
import { useQuery } from "@tanstack/react-query";

 export function  useTransactions(){
    const {data,isLoading,isError} = useQuery({
        queryKey:["transactions"],
        queryFn:getTransactions
    })
    return{transactions:data,isLoading,isError}
 }