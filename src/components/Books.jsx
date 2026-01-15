import React from 'react'
import { useParams } from 'react-router'
import { getAllBooks, getBooksByTitle } from '../../utils'
import { useQuery } from '@tanstack/react-query'
import { Im500Px } from 'react-icons/im'
import { useViewportSize } from '@mantine/hooks'
import { Affix, Box, Flex, Loader, Title } from '@mantine/core'
import { MyCard } from './MyCard'

export const Books = () => {    
    const { isLoading, status, data, error, isError } = useQuery({ queryKey: ["books"], queryFn: getAllBooks })
    const xIcon = <Im500Px size={30} />
    console.log(data);
    

    return (
        <>
        <Flex pt="100px" direction="column" justify="flex-start" gap="md" align="center" >
            
            {isLoading && <Loader color='blue' />}
            {isError && <Notification icon={xIcon} color='red' title="Something went wrong">{error.message}</Notification>}
            
            {data&&<Title style={{textAlign:"center", color:"red",marginBottom:"50px"}}>Könyvek</Title>}
            {data && data.data.map(obj=> <Box key={obj.id}><MyCard {...obj}/>
            </Box>)}    
        </Flex>
            </>
  )
}

