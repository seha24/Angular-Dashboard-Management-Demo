import { Component, input, output, signal } from '@angular/core';
import { Ticket } from '../ticket.model';

@Component({
  selector: 'app-ticket',
  standalone: true,
  imports: [],
  templateUrl: './ticket.component.html',
  styleUrl: './ticket.component.css',
})
export class TicketComponent {
  // data = input.required<Ticket>({ alias: 'data' });

  //   data = input.required({
  //   transform: (value: Ticket): Ticket => {
  //     return value;
  //   },
  // });

  data = input.required<Ticket>();

  close = output();

  detailsVisible = signal(false);

  onToggleDetails() {
    this.detailsVisible.set(this.detailsVisible() === false ? true : false);

    // this.detailsVisible.set(!this.detailsVisible());
    // this.detailsVisible.update((wasVisible) => !wasVisible);
  }

  onMarkAscompleted() {
    this.close.emit();
  }
}
