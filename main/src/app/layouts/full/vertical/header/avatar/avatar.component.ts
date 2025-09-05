import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-avatar',
  templateUrl: './avatar.component.html',
  styleUrls: ['./avatar.component.css']
})
export class AvatarComponent {
  @Input() firstName: string = '';
  @Input() lastName: string = '';

  getInitials(first: string, last: string): string {
    const firstInitial = first?.trim()[0]?.toUpperCase() || '';
    const lastInitial = last?.trim()[0]?.toUpperCase() || '';
    return `${firstInitial}${lastInitial}`;
  }
}
