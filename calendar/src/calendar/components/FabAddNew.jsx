import { addHours } from "date-fns";
import { useCalendarStore, useUiStore } from "../../hooks";


export const FabAddNew = () => {

    const { openDateModal } =  useUiStore();
    const { setActiveEvent } = useCalendarStore();
    //  *  onClickNewNote
    //  *  Agrega una nueva nota
     

  const onClickNewNote = () => {
    setActiveEvent({
      title: "",
      notes: "",
      start: new Date(),
      end: addHours(new Date(), 2),
      bgColor: "#347CF7",
      user: {
        _id: "XXX",
        name: "Rodrigo",
      },
    });
    openDateModal();
  }

  
  




  return (
    <button 
    className="btn btn-primary fab"
    onClick={ onClickNewNote }
    >
      <i className="fas fa-plus"></i>
    </button>
  )
}
