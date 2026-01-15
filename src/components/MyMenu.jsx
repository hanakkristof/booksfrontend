import { Menu, Button, TextInput, Burger } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconSearch } from '@tabler/icons-react';
import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router';

export const MyMenu=()=> {
        const  [value, setValue] = useState("")
        const navigate = useNavigate()
         const [opened, { toggle }] = useDisclosure()
  return (      
    <Menu opened={opened} onChange={toggle}>
      <Menu.Target>
        <Burger lineSize={2} size="xl" opened={opened} onClick={toggle} aria-label="Toggle navigation" color='var(--mantine-color-blue-3)' />
      </Menu.Target>

      <Menu.Dropdown>
        <Menu.Item onClick={()=>navigate("/")}>Kategóriák</Menu.Item>    
        <Menu.Item onClick={()=>navigate("/books")}>Összes könyv</Menu.Item>    
        <TextInput value={value} onChange={(event)=>setValue(event.currentTarget.value)} placeholder="Keresés a címben" leftSection={<IconSearch size={14} style={{cursor:"pointer"}} onClick={()=>navigate("/books/search/"+value)}/>}/>
      </Menu.Dropdown>
    </Menu>
  );
}