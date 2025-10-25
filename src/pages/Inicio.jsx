import React from 'react'
import Herobanner from '../components/Herobanner.jsx'
import Table from '../components/Table.jsx'

// Desestructuramos la prop `datos` para pasar el array directamente a Table
const Inicio = ({ datos }) => {
  return (
    <>
      <Herobanner />
      <Table datos={datos} />
    </>
  )
}

export default Inicio
