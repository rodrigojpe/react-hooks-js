import { useSelector } from "react-redux"
import { useDispatch } from 'react-redux'
import { onNewEvent, onSelectActiveEvent, onUpdateEvent,onDeleteEvent } from "../store/calendar/calendaSlice";



export const useCalendarStore = () => {

  const dispatch = useDispatch();

  const { events, activeEvent } = useSelector(state => state.calendar)

  const setActiveEvent = (calendarEvent) => {
    dispatch(onSelectActiveEvent(calendarEvent))
  }

  const startSavingEvent = async(calendarEvent) => {
    if(calendarEvent._id) {
      // Actualizar
      dispatch(onUpdateEvent({...calendarEvent}))
    } else {
      dispatch(onNewEvent({ ...calendarEvent, _id: new Date().getTime() }))
    }
  }

  const startDeleteEvent = () => {
    // llegar del backend
    dispatch(onDeleteEvent())
  }

  return ({
    //* properties
    activeEvent,
    events,
    hasEventSelected: !!activeEvent,

    //* method
    setActiveEvent,
    startSavingEvent,
    startDeleteEvent

  })


}
