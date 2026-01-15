import { Paper, Text, Box, Loader, Notification, Title, Flex } from '@mantine/core'
import { useQuery } from '@tanstack/react-query'
import React from 'react'
import { Im500Px } from 'react-icons/im'
import { getCategories } from '../../utils'
import "./categories.css"
import { useNavigate } from 'react-router'

export const Categories = () => {

  const {isLoading, status, data, error, isError} = useQuery({queryKey:["categories"], queryFn:getCategories  })
  const xIcon = <Im500Px size={30} />
  const navigate=useNavigate()
  return (
    <>
    <Flex direction="column" justify="flex-start" gap="md" align="center">
    {isLoading && <Loader color='blue' />}
    {isError && <Notification icon={xIcon} color='red' title="Something went wrong">{error.message}</Notification>}
    {data && data.data.map(obj=> <Box key={obj.id}>
      <Paper className='categories' shadow='lg' radius="xl" withBorder p="xl" style={{width:"300px", textAlign:"center"}}>
          <Title order={3} style={{textAlign:"center"}} onClick={()=>navigate("/books/categ/  "+obj.id)}>{obj.name}</Title>
      </Paper>
    </Box>)}
    </Flex>
    </>
  )
}


