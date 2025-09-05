import { Injectable } from '@angular/core';
import Keycloak from 'keycloak-js';
import { Router } from '@angular/router';
import { UserProfile } from './user-profile';
// import { UserResponse, UserService } from '../../userService/user-service';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BehaviorSubject } from 'rxjs';
import { environment } from 'src/environments/environment';

export interface UserResponse {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
}

@Injectable({
  providedIn: 'root',
})
export class KeycloakService {
  private usersReadySubject = new BehaviorSubject<boolean>(false);
  public usersReady$ = this.usersReadySubject.asObservable();

  private _keycloak: Keycloak | undefined;
  private _userProfile: any;
  private userApplications: string[] = [];
  constructor(
    private router: Router,
    // private userService:UserService,
    private http: HttpClient
  ) {}

  get keycloak() {
    if (!this._keycloak) {
      this._keycloak = new Keycloak({
        url: 'http://localhost:8080',
        realm: 'cid-apps',
        clientId: 'sgd',
      });
    }
    return this._keycloak;
  }

  async init() {
    const authenticated = await this.keycloak.init({
      onLoad: 'login-required', //
    });

    if (authenticated) {
      this.initializeUserProfile();

      const isFirstLogin = !sessionStorage.getItem('alreadyLoggedIn');

      if (isFirstLogin) {
        sessionStorage.setItem('alreadyLoggedIn', 'true');
        this.router.navigate(['/dashboards/demandesEnCours']);

        // const role = this.getUserRole().toLowerCase();
        // if (role === 'développeur') {
        //   this.router.navigate(['/dashboards/myFeedbacksDeveloper']);
        // } else if (role === 'collaborateur') {
        //   this.router.navigate(['/dashboards/myFeedbacks']);
        // } else {
        //   console.log('direct to today supervisor');
        //   this.router.navigate(['/dashboards/myFeedbacksSupervisor']);
        // }
      }
    }
  }

  initializeUserProfile() {
    const tokenParsed: any = this.keycloak.tokenParsed;

    const roles: string[] = tokenParsed.resource_access['sgd']?.roles || [];

    console.log('parsed token', tokenParsed);
    console.log('trajetyx sgd role', roles);
    // Détermination du rôle principal (mainRole)
    let mainRole = 'collaborateur'; // par défaut

    if (roles.length > 1) {
      // Si un autre rôle existe que "collaborateur", on le prend
      const nonCollaborateur = roles.find(
        (r) => r.toLowerCase() !== 'collaborateur'
      );
      if (nonCollaborateur) {
        mainRole = nonCollaborateur.toLowerCase();
      }
    } else if (roles.length === 1) {
      // Si un seul rôle, on le prend tel quel
      mainRole = roles[0].toLowerCase();
    }
    this._userProfile = {
      username: tokenParsed?.preferred_username || '',
      email: tokenParsed?.email || '',
      fullname: tokenParsed?.name || '',
      firstname: tokenParsed?.given_name || '',
      lastname: tokenParsed?.family_name || '',
      roles: roles,
      role: this.formatRole(mainRole),
    };
    console.log('user email from keycloak');

    localStorage.setItem('userEmail', this.userProfile.email);
    localStorage.setItem('userLastname', this.userProfile.lastname);
    localStorage.setItem('userFirstname', this.userProfile.firstname);

    console.log(tokenParsed);
    console.log('roles', roles);
    console.log('profil info', this._userProfile);

    console.log('native token', this.keycloak.token);
  }

  getUserEmail() {
    this.initializeUserProfile();
    console.log('my email', this._userProfile.email);
    return this.userProfile.email;
  }

  getUserRole() {
    console.log('user role from pgetuserprofile ', this.formatRole(this.userProfile.role));
    return this.formatRole(this.userProfile.mainRole);
  }

  formatRole(role: string | undefined) {
    if (role == 'admin') {
      return 'Administrateur';
    } else if (role == 'cd') {
      return 'Chef Division';
    } else if (role == 'dp') {
      return 'Directeur Pole';
    } else if (role == 'da') {
      return 'Service Achat';
    } else if (role == 'daf') {
      return 'Service Finance';
    } else {
      return 'Collaborateur';
    }
  }
  get userProfile() {
    return this._userProfile;
  }

  async login() {
    await this.keycloak.login();
  }

  get userId(): string {
    return this.keycloak?.tokenParsed?.sub as string;
  }

  get isTokenValid(): boolean {
    return !this.keycloak.isTokenExpired();
  }

  logout() {
    sessionStorage.clear();
    return this.keycloak.logout({ redirectUri: 'http://localhost:4200' });
  }

  accountManagement() {
    return this.keycloak.accountManagement();
  }

  getAllDevelopersFromKeycloak() {
    return this.http.get<any>(environment.keycloak_developers_api);
  }

  getUserByEmail(email: string) {
    return this.http.get<any>(environment.keycloak_specific_user_api + email);
  }
}
