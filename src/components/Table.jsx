import React from 'react'

// Recibimos la prop `datos` como array (por defecto arreglo vacío)
const Table = ({ datos = [] }) => {
  if (!Array.isArray(datos)) {
    return <div className="p-4">No hay datos disponibles</div>
  }

  return (
    <>
      <div className="overflow-x-auto">
        <table className="table table-xs">
          <thead>
            <tr>
              <th></th>
              <th>pais</th>
              <th>abreviacion</th>
              <th>prefijo telf.</th>
              <th>continente</th>
              <th>grupo</th>
            </tr>
          </thead>
          <tbody>
            {datos.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center">No hay datos</td>
              </tr>
            ) : (
              datos.map((item, index) => (
                <tr key={index}>
                  <th>{index + 1}</th>
                  <td>{item.nombre}</td>
                  <td>{item.abreviacion}</td>
                  <td>{item.prefijo_telf}</td>
                  <td>{item.continente.nombres}</td>
                  <td>{item.grupo.numero}</td>
                </tr>
              ))
            )}

          </tbody>
        </table>
      </div>
    </>
  )
}

export default Table
