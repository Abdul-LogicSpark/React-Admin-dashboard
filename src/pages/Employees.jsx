import React from 'react'
import {Inject, GridComponent, ColumnsDirective, ColumnDirective, Search, ContextMenu, Filter, Page ,ExcelExport, PdfExport, Edit, Resize, Toolbar}  from '@syncfusion/ej2-react-grids'
import {employeesData, employeesGrid} from '../data/dummy'
import Header from '../components/Header'

const Employees = () => {
  return (
    <div className='m-2 md:m-10 p-2 md:p-10 bg-white rounded-3xl'>
      <Header category='Pages' title='Employees'/>
      <GridComponent
      id='gridcomp'
      dataSource={employeesData}
      allowPaging
      allowSorting
      toolbar={['Search']}
      width='auto'>
        <ColumnsDirective>
        {employeesGrid.map((item, index) => (
          <ColumnDirective key={index} {...item}/>
        ))}
        </ColumnsDirective>
        <Inject services={[ Page, Search, Toolbar]}/>
      </GridComponent>
    </div>
  )
}

export default Employees
