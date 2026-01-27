import { Routes } from '@angular/router';
import { RoomsComponent } from './components/rooms/rooms';
import { App } from './app';
import { DisplayRoomsComponent } from './components/rooms/display-rooms/display-rooms';

export const routes: Routes = [
    {
        path:'',
        component:App
    },
    {
        path:'rooms',
        component:RoomsComponent
    },
    {
        path:'displayRooms',
        component:DisplayRoomsComponent
    }
];
