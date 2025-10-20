import  Swal  from 'sweetalert2';
import { useEffect, useState } from "react";
import Modal from "react-modal";
import "react-datepicker/dist/react-datepicker.css";
import { addHours, differenceInSeconds } from "date-fns";
import DatePicker , { registerLocale } from "react-datepicker";
import es from 'date-fns/locale/es';
import 'sweetalert2/dist/sweetalert2.min.css';
import { useCalendarStore, useUiStore } from '../../hooks';
// import { useUiStore } from "../../hooks";
// import { useCalendarStore } from "../../hooks";
// import { useMemo } from "react";

registerLocale('es', es);

// const initialFormErrors = {
//   title: "",
//   notes: "",
//   start: "",
//   end: "",
// };

const customStyles = {
  content: {
    top: "50%",
    left: "50%",
    right: "auto",
    bottom: "auto",
    marginRight: "-50%",
    transform: "translate(-50%, -50%)",
  },
};

Modal.setAppElement("#root");

export const CalendarModal = () => {


  const { isDateModalOpen, closeDateModal } = useUiStore();

  const [isOpen, setisOpen] = useState(true);

  const { activeEvent, startSavingEvent } = useCalendarStore();

  const [formValue, setformValue] = useState({
    title: "Rodrigo",
    notes: "Jeldes",
    start: new Date(),
    end: addHours(new Date(), 2),
  });

  // const [formError, setformError] = useState(initialFormErrors);
  const [formSubmit, setformSubmit] = useState(false);


  useEffect(() => {
    if(activeEvent !== null){
      setformValue({
        ...activeEvent,
      });
    }

  }, [activeEvent])
  


  const onInputChange = ({ target }) => {
    const { name, value } = target;
    setformValue({
      ...formValue,
      [name]: value,
    });
  }

    const onCloseModal = () => {
      console.log("cerrando modal");
      closeDateModal();
    };

    const onDateChanged = ( event, changing ) => {
      setformValue({
        ...formValue,
        [changing]: event,
      });
    }

    const onSubmit = async ( event ) => {
      event.preventDefault();
      const difference = differenceInSeconds(formValue.end, formValue.start);

      if (isNaN(difference) || difference <= 0) {
        Swal.fire('Fechas incorrectas', 'Revisar las fechas ingresadas', 'error');
        return;
      }

      if (formValue.title.length <= 0) {
        Swal.fire('Titulo requerido', 'Ingrese un titulo', 'error');
        return;
      }

      await startSavingEvent( formValue ); 

      //  setformSubmit(true);
      // console.log(formValue);
      onCloseModal();
      setformSubmit(false);
    }

    return (
      <Modal
        isOpen={isDateModalOpen }
        onRequestClose={onCloseModal}
        style={customStyles}
        className="modal"
        overlayClassName="modal-fondo"
        closeTimeoutMS={200}
      >
        <h1> Nuevo evento </h1>
        <hr />
        <form className="container"  onSubmit={ onSubmit }>
          <div className="form-group mb-2">
            <label>Fecha y hora inicio</label>
            <DatePicker 
            selected={formValue.start} 
            onChange={(event) => onDateChanged(event, 'start')} 
            className="form-control" 
            wrapperClassName="w-100"
            showTimeSelect
            dateFormat="Pp"
            locale={es}
            timeCaption="Hora"
             />
          </div>

          <div className="form-group mb-2">
            <label>Fecha y hora fin</label>
            <DatePicker 
            minDate={formValue.start}
            selected={formValue.end} 
            onChange={(event) => onDateChanged(event, 'end')} 
            className="form-control" 
            wrapperClassName="w-100"
            dateFormat="Pp"
            showTimeSelect
            locale={es}
            timeCaption="Hora"
             />
          </div>

          <hr />
          <div className="form-group mb-2">
            <label>Titulo y notas</label>
            <input
              type="text"
              className="form-control"
              placeholder="Título del evento"
              name="title"
              autoComplete="off"
              value={formValue.title}
              onChange={onInputChange}
            />
            <small id="emailHelp" className="form-text text-muted">
              Una descripción corta
            </small>
          </div>

          <div className="form-group mb-2">
            <textarea
              type="text"
              className="form-control"
              placeholder="Notas"
              rows="5"
              name="notes"
              value={formValue.notes}
              onChange={onInputChange}
            ></textarea>
            <small id="emailHelp" className="form-text text-muted">
              Información adicional
            </small>
          </div>

          <button type="submit" className="btn btn-outline-primary btn-block">
            <i className="far fa-save"></i>
            <span> Guardar</span>
          </button>
        </form>
      </Modal>
    );
  };

