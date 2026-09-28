'use client'
import { useEffect } from "react";

export default function Dashboard() {
  useEffect(() => {

    try {
      console.log('fetching...')
      const response =  fetch('http://localhost:3000/api/test');
      response.then(response => response.json()).then(data => console.log(data))
    } catch (e) {
      console.log('error => ',e)
    }
  }, [])
return(<>
<h1>test</h1></>)
}