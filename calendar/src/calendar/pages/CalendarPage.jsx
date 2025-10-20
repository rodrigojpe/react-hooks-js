import { useState } from "react";
import { NavBar, CalendarEvent, CalendarModal, FabAddNew, FabDelete } from "../";
import { Calendar } from "react-big-calendar";

import { localizer, getMessageEs } from "../../helpers";

import 'react-big-calendar/lib/css/react-big-calendar.css';
import { useUiStore, useCalendarStore } from "../../hooks";



export const CalendarPage = () => {

  const { events, activeEvent , setActiveEvent } = useCalendarStore();
  console.log({events})

  const { openDateModal } = useUiStore()

  const [lastView, setLastView] = useState(localStorage.getItem('lastView') || 'week' )


  const eventPropGetter = ( event, start, end, isSelected ) => {
    const style = {
      backgroundColor: "#347CF7",
      borderRadius: "0px",
      opacity: 0.8,
      color: "white",
    };
    return {
      style
    }
  } 

  const onDoubleClick = (event) => {
    // console.log({doubleClick: event});
    openDateModal();
    getEventStore();
  }
  const onSelect = (event) => {
     console.log({click: event });
    setActiveEvent(event);
  }
  const onViewChange = (event) => {

    localStorage.setItem('lastView', event);
    setLastView(event);
  }

 



  return (
    <>
      <NavBar />
      <Calendar
      culture="es"
        localizer={localizer}
        events={events}
        defaultView={lastView}
        startAccessor="start"
        endAccessor="end"
        style={{ height: 500 }}
        messages={ getMessageEs()}
        eventPropGetter={ eventPropGetter }
        components={{
          event: CalendarEvent
        }}
        onDoubleClickEvent={ onDoubleClick }
        onSelectEvent={ onSelect }
        onView={ onViewChange }
        />


        <CalendarModal/>
        <FabAddNew  /> 
        <FabDelete />
    </>
  );
};
