import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Flex, Button, Affix, Title } from '@mantine/core';
import { Text, Paper } from '@mantine/core';
import {useMediaQuery, useViewportSize} from "@mantine/hooks"  
import { Categories } from './components/Categories';
import { BrowserRouter, Route, Routes } from 'react-router';
import {Books} from './components/Books';
import { BooksByCateg } from './components/BooksByCateg';
import { SearchResult } from './components/SearchResult';
import { MyMenu } from './components/MyMenu';

function App() {
  const {height, width} = useViewportSize();
  const isMobile = useMediaQuery("(max-width:520px)")        
  return (
    <BrowserRouter>
    <Flex mih={height} bg="var(--mantine-color-blue-light)" gap="xs" justify="center" align="center" direction="row" wrap="wrap"
    >
      <Affix position={{top:0}} h="80" w={width} bg={"lightblue"}><Title style={{textAlign:"center", color:"red",marginBottom:"50px"}}>Válogass a címek között</Title></Affix>
      <Affix position={{top: isMobile ? 100 : 20, right:10}}>
        <MyMenu/>
      </Affix>
      
    

    <Routes>
      <Route path="/" element={<Categories/>}/>
      <Route path="/books" element={<Books/>}/> 
      <Route path="/books/categ/:categId" element={<BooksByCateg/>}/> 
      <Route path="/books/search/:txt" element={<SearchResult/>}/> 
    </Routes>
    </Flex> 
   </BrowserRouter>
  );
}
  


export default App
