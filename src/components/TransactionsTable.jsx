import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { useTransactions } from "@/hooks/useTransactions";



export function TransactionsTable() {
  const {transactions}= useTransactions()
  return (
    <Table>
      <TableCaption>A list of your recent transactions.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[100px]">Mpesa Receipt Number</TableHead>
          <TableHead>Transaction date</TableHead>
          <TableHead>Phone Number</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {transactions?.map((transaction) => (
          <TableRow key={transaction.MpesaReceiptNumber}>
            <TableCell className="font-medium">{transaction.MpesaReceiptNumber}</TableCell>
            <TableCell>{transaction.TransactionDate}</TableCell>
            <TableCell>{transaction.Number}</TableCell>
            <TableCell className="text-right">{transaction.Amount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell className="text-right">$2,500.00</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  )
}
