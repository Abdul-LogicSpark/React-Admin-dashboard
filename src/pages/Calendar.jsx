import React from 'react'
import { ScheduleComponent, ViewsDirective, ViewDirective, Day, Week, WorkWeek, Agenda, Month, Inject, Resize, dragStop, DragAndDrop } from '@syncfusion/ej2-react-schedule'

import Header from '../components/Header'
import { scheduleData } from '../data/dummy'

const Calendar = () => {
  return (
    <div className='m-2 md:m-10 mt-24 p-2 md:p-10 rounded-3xl bg-white'>
      <Header category='App' title='Calendar'/>
      <ScheduleComponent
      height='650px'
      eventSettings={{dataSource: scheduleData}}
      selectedDate={new Date(2021, 0 ,10)}>
        <Inject services={[Day, Week ,WorkWeek, Agenda, Month, Resize, DragAndDrop]}/>
      </ScheduleComponent>
    </div>
  )
}

export default Calendar
