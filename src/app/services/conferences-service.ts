import { Injectable } from '@angular/core';
import { Conference } from '../Models/conference';

@Injectable({
  providedIn: 'root',
})
export class ConferencesService {
  list: Conference[] = [
    {
      id: 1,
      title: 'Angular Conference',
      description: 'Angular Conference Developer',
      address: 'ESPRIT-Tunisia',
      nbr_Max: 50,
      nbr_Participation: 48,
      date: '10-12-2026',
      picture:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSv8Q9Y17iP9yV07pJQIuBtfKqoy5nKcP_GiIamFG9udg&s=10',
      organizers: [
        {
          id: 1,
          name: 'Organizer 1',
          email: 'organizer1@esprit.tn',
          picture: '/organizers/o1.jpg',
          university: 'ESPRIT',
        },
        {
          id: 3,
          name: 'Organizer 3',
          email: 'organizer3@esprit.tn',
          picture: '/organizers/o3.jpg',
          university: 'ESPRIT',
        },
      ],
    },
    {
      id: 2,
      title: 'Angular React',
      description: 'Angular Conference Developer',
      address: 'ESPRIT-Tunisia',
      nbr_Max: 50,
      nbr_Participation: 50,
      date: '10-11-2026',
      picture:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5agxXUSsI3J6nJYssKdxaZEO5xpTCsh4P6U4qKGXH2w&s=10',
      organizers: [],
    },
  ];




}
