import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Conference } from '../../Models/conference';
import { ConferencesService } from '../../services/conferences-service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  //attribute
  title: string;
  listConferences: Conference[];
  searchTitle: string;

  //1- 1 method() to be executed in order
  //to create an instance Home
  constructor(private confService: ConferencesService) {}
  //2- Second method() to be executed
  ngOnInit() {
    this.title = 'Home 4DAS 9';
    // la liste vient du service (même source que la page détail)
    this.listConferences = this.confService.list;
  }

  participate(conference: Conference): void {
    conference.nbr_Participation++;
  }
}
