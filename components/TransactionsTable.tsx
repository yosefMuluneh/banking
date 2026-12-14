import React from 'react'
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table"
import { cn, formatAmount, formatDateTime, getTransactionStatus, removeSpecialCharacters } from '@/lib/utils'
import { transactionCategoryStyles } from '@/constants'

const CategoryBadge = ({ category } : CategoryBadgeProps) => {
    const { 
        borderColor,
        backgroundColor,
        textColor,
        chipBackgroundColor
    } = transactionCategoryStyles[category as keyof typeof transactionCategoryStyles] || transactionCategoryStyles.default
    return (
        <div className={cn('category-badge', borderColor, chipBackgroundColor)}>
         <div className={cn('size-2 rounded-full', backgroundColor)}/>
         <p className={cn('text-[12px] font-medium', textColor)}>{category}</p>
        </div>
    
    )
}

const TransactionsTable = ({transactions}:TransactionTableProps) => {
  return (
    <Table>
        <TableHeader className='bg-[#f9fafb]'>
            <TableRow>
            <TableHead className="px-2">Transaction</TableHead>
            <TableHead className="px-2">Amount</TableHead>
            <TableHead className="px-2">Status</TableHead>
            <TableHead className="px-2">Date</TableHead>
            <TableHead className="px-2 max-md:hidden">Channel</TableHead>
            <TableHead className="px-2 max-md:hidden">Category</TableHead>            
            </TableRow>
        </TableHeader>
        <TableBody>
            {
               transactions.length > 0 ? transactions.map((tra: Transaction)=>{
                    const status = getTransactionStatus(new Date(tra.date))
                    const amount = formatAmount(tra.amount)
                    const isDebit = tra.type === 'debit'
                    const isCredit = tra.type === 'credit'

                    return (
                        <TableRow className={`${isDebit || amount[0] === '-' ? 'bg-[#FFFBFA]' : 'bg-[#F6FEF9]'} !over:bg-none !border-b-DEFAULT `} key={tra.id}>
                            <TableCell className='max-w-[250px] pl-2 pr-10'>
                                <div className='fle item-center gap-3'>
                                    <h1 className='text-14 truncate font-semibold tect-[#344054]'>
                                        { removeSpecialCharacters(tra.name)}
                                    </h1>
                                </div>
                            </TableCell>
                            <TableCell className={`pl-2 pr-10 font-semibold ${isDebit || amount[0] === '-' ? 'text-[#f04438]' : 'text-[#039855]'}`}>
                                {isDebit ? `-${amount}` : isCredit ? amount : amount}
                            </TableCell>
                            <TableCell className='pl-2 pr-10'>
                                <CategoryBadge category={status} />
                            </TableCell>
                            <TableCell className='min-w-32 pl-2 pr-10'>
                                {formatDateTime(new Date(tra.date)).dateTime}
                            </TableCell>
                            <TableCell className='capitalize min-w-24 pl-2 pr-10'>
                                {tra.paymentChannel}
                            </TableCell>
                            <TableCell className='max-md:hidden pl-2 pr-10'>
                                <CategoryBadge category={tra.category} />
                            </TableCell>
                        </TableRow>
                    )
                })
                : <div className='flex h-[200px] w-full items-center justify-center'>
                    <p>No transactions found</p>
                    </div>
            }
        </TableBody>
    </Table>

  )
}

export default TransactionsTable