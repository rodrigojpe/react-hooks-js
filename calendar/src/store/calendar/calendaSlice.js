import { createSlice } from '@reduxjs/toolkit'
import { addHours } from 'date-fns';

const tempEvent = {
    _id: new Date().getTime(),
    title: 'Cumpleaños de Martin',
    notes: 'Comprar el pastel',
    start: new Date(),
    end:  addHours( new Date(), 2 ),
    bgColor: '#fafafa',
    user: {
        _id: 'XXX',
        name: 'Martin'
    }
}

export const calendaSlice = createSlice({
    name: 'calendar',
    initialState: {
        events: [tempEvent],
        activeEvent: null
    },
    reducers: {
        onSelectActiveEvent: (state, {payload}) => {
            state.activeEvent = payload;
        },
        onNewEvent: (state, {payload}) => {
            state.events.push(payload);
            state.activeEvent = null;
        },
        onUpdateEvent: (state, {payload}) => {
            state.events = state.events.map( event => {
                if(event._id === payload._id) {
                    return payload;
                }
                return event;
            })
        },
        onDeleteEvent: (state) => {
            if(state.activeEvent) {
                state.events = state.events.filter( event => event._id !== state.activeEvent._id);
                state.activeEvent = null;
            }
        }
      
    }
})


export const { onSelectActiveEvent, onNewEvent, onUpdateEvent,onDeleteEvent } = calendaSlice.actions;