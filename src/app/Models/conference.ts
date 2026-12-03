//organizer of a conference
export class Organizer {
  id: number;
  name: string;
  email: string;
  picture: string;
  university: string;
}

//conference is dto class declared on the backend
export class Conference {
  id: number;
  title: string;
  description: string;
  picture: string;
  address: string;
  nbr_Max: number;
  nbr_Participation: number;
  date: string;
  organizers?: Organizer[];
}
