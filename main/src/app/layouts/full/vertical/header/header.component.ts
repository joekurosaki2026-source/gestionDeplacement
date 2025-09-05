import {
  Component,
  Output,
  EventEmitter,
  Input,
  signal,
  ViewEncapsulation,
  OnInit,
} from '@angular/core';
import { CoreService } from 'src/app/services/core.service';
import { MatDialog } from '@angular/material/dialog';
import { navItems } from '../sidebar/sidebar-data';
import { TranslateService } from '@ngx-translate/core';
import { TablerIconsModule } from 'angular-tabler-icons';
import { MaterialModule } from 'src/app/material.module';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgScrollbarModule } from 'ngx-scrollbar';
import { AppSettings } from 'src/app/config';
import { MatDividerModule } from '@angular/material/divider';
import { KeycloakService } from 'src/app/services/security/keycloak/keyacloak.service';
import { UserProfile } from 'src/app/services/security/keycloak/user-profile';
import { AvatarComponent } from "./avatar/avatar.component";

interface notifications {
  id: number;
  icon: string;
  color: string;
  title: string;
  time: string;
  subtitle: string;
}

interface profiledd {
  id: number;
  title: string;
  link: string;
  new?: boolean;
}

interface apps {
  id: number;
  icon: string;
  color: string;
  title: string;
  subtitle: string;
  link: string;
}

@Component({
  selector: 'app-header',
  imports: [
    RouterModule,
    CommonModule,
    NgScrollbarModule,
    TablerIconsModule,
    MaterialModule,
    AvatarComponent,
  ],
  templateUrl: './header.component.html',
  encapsulation: ViewEncapsulation.None,
})
export class HeaderComponent implements OnInit {
  @Input() showToggle = true;
  @Input() toggleChecked = false;
  @Output() toggleMobileNav = new EventEmitter<void>();
  @Output() toggleMobileFilterNav = new EventEmitter<void>();
  @Output() toggleCollapsed = new EventEmitter<void>();

  showFiller = false;

  public userProfile: UserProfile;

  @Output() optionsChange = new EventEmitter<AppSettings>();

  constructor(
    private settings: CoreService,
    public dialog: MatDialog,
    private keycloakService: KeycloakService
  ) {}

  ngOnInit(): void {
    this.userProfile = this.keycloakService.userProfile;
  }

  getInitials(): string {
    const fullname = this.userProfile.fullname;
    const parts = fullname.trim().split(' ');
    const initials = parts.map((part) => part[0].toUpperCase()).slice(0, 2);
    return initials.join('');
  }
  options = this.settings.getOptions();

  setlightDark(theme: string) {
    this.options.theme = theme;
    localStorage.setItem('theme', theme); // <-- persistance ici
    this.emitOptions();
  }

  private emitOptions() {
    this.optionsChange.emit(this.options);
  }
  uppercaze(word: string) {
    return word.toUpperCase();
  }

  capitalize(word: string): string {
    if (!word) return '';
    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
  }

  formatLocalDateTime(dateTimeString: string | null | undefined): string {
    if (!dateTimeString) {
      return ''; // ou un message d'erreur, ex: 'Date invalide'
    }

    const creationDate = new Date(dateTimeString);
    if (isNaN(creationDate.getTime())) {
      return ''; // La date est invalide
    }

    const today = new Date();

    const isToday =
      creationDate.getDate() === today.getDate() &&
      creationDate.getMonth() === today.getMonth() &&
      creationDate.getFullYear() === today.getFullYear();

    if (isToday) {
      // Format hh:mm AM/PM
      let hours = creationDate.getHours();
      const minutes = creationDate.getMinutes().toString().padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12;
      return `${hours}:${minutes} ${ampm}`;
    } else {
      // Format dd/MM/yyyy
      const day = creationDate.getDate().toString().padStart(2, '0');
      const month = (creationDate.getMonth() + 1).toString().padStart(2, '0');
      const year = creationDate.getFullYear();
      return `${day}/${month}/${year}`;
    }
  }
  profiledd: profiledd[] = [
    {
      id: 4,
      title: 'Déconnexion',
      link: '/authentication/login',
    },
  ];
  onProfileClick(profile: profiledd): void {
    if (profile.title === 'Déconnexion') {
      this.keycloakService.logout(); // méthode à adapter selon ton service Keycloak
      return;
    }
  }
  // amana let that for UX !
  apps: apps[] = [
    {
      id: 1,
      icon: 'solar:chat-line-line-duotone',
      color: 'primary',
      title: 'Chat Application',
      subtitle: 'Messages & Emails',
      link: '/',
    },
    {
      id: 2,
      icon: 'solar:checklist-minimalistic-line-duotone',
      color: 'secondary',
      title: 'Todo App',
      subtitle: 'Completed task',
      link: '/',
    },
    {
      id: 3,
      icon: 'solar:bill-list-line-duotone',
      color: 'success',
      title: 'Invoice App',
      subtitle: 'Get latest invoice',
      link: '/',
    },
    {
      id: 4,
      icon: 'solar:calendar-line-duotone',
      color: 'error',
      title: 'Calendar App',
      subtitle: 'Get Dates',
      link: '/',
    },
    {
      id: 5,
      icon: 'solar:smartphone-2-line-duotone',
      color: 'warning',
      title: 'Contact Application',
      subtitle: '2 Unsaved Contacts',
      link: '/',
    },
    {
      id: 6,
      icon: 'solar:ticket-line-duotone',
      color: 'primary',
      title: 'Tickets App',
      subtitle: 'Create new ticket',
      link: '/',
    },
    {
      id: 7,
      icon: 'solar:letter-line-duotone',
      color: 'secondary',
      title: 'Email App',
      subtitle: 'Get new emails',
      link: '/',
    },
    {
      id: 8,
      icon: 'solar:book-2-line-duotone',
      color: 'warning',
      title: 'Contact List',
      subtitle: 'Create new contact',
      link: '/',
    },
  ];
}


