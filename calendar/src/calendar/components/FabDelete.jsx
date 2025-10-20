import { useCalendarStore, useUiStore } from "../../hooks";


export const FabDelete = () => {

    const { startDeleteEvent, hasEventSelected  } = useCalendarStore();
     

  const handleDelete = () => {
    startDeleteEvent();
    debugger
  }
  

  return (
    <button 
    className="btn btn-denger fab-danger"
    onClick={ handleDelete }
    style={{
        display: hasEventSelected ? '' : 'none'
    }}
    >
      <i className="fas fa-trash-alt"></i>
    </button>
  )
}
