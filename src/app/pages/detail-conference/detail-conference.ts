import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ConferencesService } from '../../services/conferences-service';
import { Conference } from '../../Models/conference';

@Component({
  selector: 'app-detail-conference',
  imports: [RouterLink],
  templateUrl: './detail-conference.html',
  styleUrl: './detail-conference.css',
})
export class DetailConference {
  conference: Conference | undefined;

  constructor(
    private confService: ConferencesService,
    private currentRoute: ActivatedRoute,
  ) {}

  ngOnInit() {
    // récupérer l'id depuis l'URL : /conference/:id
    const id = Number(this.currentRoute.snapshot.params['id']);

    // rechercher la conférence
    this.conference = this.confService.list.find((conf) => conf.id == id);
  }
}
