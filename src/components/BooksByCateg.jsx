import { useQuery } from '@tanstack/react-query'
import React from 'react'
import { useParams } from 'react-router'
import { getBooksByCateg } from '../../utils'
import { Affix, Box, Flex, Loader, Title } from '@mantine/core'
import { Im500Px } from 'react-icons/im'
import { MyCard } from './MyCard'
import { useViewportSize } from '@mantine/hooks'

export const BooksByCateg = () => {
    const { categId } = useParams()
    const { isLoading, status, data, error, isError } = useQuery({ queryKey: ["booksbycateg",categId], queryFn: getBooksByCateg })
    const xIcon = <Im500Px size={30} />
    data && console.log(data.data[0].category);


    return (
        <>
        <Flex pt="100px" direction="column" justify="flex-start" gap="md" align="center" >
            
            {isLoading && <Loader color='blue' />}
            {isError && <Notification icon={xIcon} color='red' title="Something went wrong">{error.message}</Notification>}
            {data &&<Title style={{textAlign:"center", color:"red",marginBottom:"50px"}}>{data.data[0].category}</Title>}
            {data && data.data.map(obj=> <Box key={obj.id}><MyCard {...obj}/>
            
            </Box>)}
        </Flex>
            </>
    )
}

