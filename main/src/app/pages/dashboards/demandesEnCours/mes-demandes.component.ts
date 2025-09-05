import { CommonModule } from '@angular/common';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatNativeDateModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import {
  MatPaginator,
  MatPaginatorModule,
  PageEvent,
} from '@angular/material/paginator';
import { TablerIconsModule } from 'angular-tabler-icons';
import { NgScrollbarModule } from 'ngx-scrollbar';
import { MaterialModule } from 'src/app/material.module';
import { MatDialog } from '@angular/material/dialog';

import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { MatTable, MatTableDataSource } from '@angular/material/table';
@Component({
  selector: 'app-mes-applications',
  imports: [
    MatCardModule,
    MatChipsModule,
    TablerIconsModule,
    MatButtonModule,
    MatIconModule,
    MaterialModule,
    TablerIconsModule,
    MatNativeDateModule,
    NgScrollbarModule,
    CommonModule,
    MatPaginatorModule,
  ],
  templateUrl: './mes-demandes.component.html',
  styleUrl: './mes-demandes.component.scss',
})
export class MesApplicationsComponent implements OnInit {
  @ViewChild(MatTable, { static: true }) table: MatTable<any> =
    Object.create(null);
  searchText: any;
  displayedColumns: string[] = [
    'reference',
    'dateCreation',
    'type', // national ou international
    'villeDepart',
    'villeDestination',
    'dateDepart',
    'dateDestination',
    'statut',
  ];

  isLoading = false; //it should be true just wait !

  demandeStatusList = [
    { code: 'A_VALIDER_CD', label: 'À valider par Chef de Département' },
    { code: 'A_VALIDER_DP', label: 'À valider par Directeur de Pôle' },
    { code: 'A_VALIDER_DG', label: 'À valider par Direction Générale' },
    { code: 'A_VALIDER_DAF', label: 'À valider par DAF' },
    { code: 'A_VALIDER_RH', label: 'À valider par RH' },
    { code: 'A_VALIDER_AUTRE', label: 'À valider par un autre responsable' },

    { code: 'REJETEE_CD', label: 'Rejetée par Chef de Département' },
    { code: 'REJETEE_DP', label: 'Rejetée par Directeur de Pôle' },
    { code: 'REJETEE_DG', label: 'Rejetée par Direction Générale' },
    { code: 'REJETEE_DAF', label: 'Rejetée par DAF' },
    { code: 'REJETEE_RH', label: 'Rejetée par RH' },
    { code: 'REJETEE_AUTRE', label: 'Rejetée par un autre responsable' },

    { code: 'A_RECTIFIER', label: 'À rectifier' },
    { code: 'VALIDEE', label: 'Demande validée' },
    { code: 'ANNULEE', label: 'Demande annulée' },
  ];
  demandeTypeList = [
    { code: 'NATIONAL', label: 'National' },
    { code: 'INTERNATIONAL', label: 'International' },
  ];
  demandeDestinationList = [
    // { code: 'CASABLANCA', label: 'Casablanca' },
    { code: 'RABAT', label: 'Rabat' },
    // { code: 'MARRAKECH', label: 'Marrakech' },
    { code: 'AGADIR', label: 'Agadir' },
    // { code: 'FÈS', label: 'Fès' },
    { code: 'TANGER', label: 'Tanger' },
    { code: 'OUJDA', label: 'Oujda' },
    // { code: 'TÉTOUAN', label: 'Tétouan' },
    { code: 'CHEFCHAOUEN', label: 'Chefchaouen' },
    { code: 'PARIS', label: 'Paris' },
    { code: 'DUBAÏ', label: 'Dubaï' },
  ];

  userEmail: string = '';
  demandes: any[] = [
    {
      reference: '000000001',
      dateCreation: '2025-08-20',
      type: 'National',
      villeDepart: 'Casablanca',
      villeArrivee: 'Rabat',
      dateDepart: '2025-09-05',
      dateDestination: '2025-09-07',
      statut: 'À valider par Chef de Département',
    },

    {
      reference: '000000002',
      dateCreation: '2025-08-21',
      type: 'National',
      villeDepart: 'Marrakech',
      villeArrivee: 'Agadir',
      dateDepart: '2025-09-10',
      dateDestination: '2025-09-12',
      statut: 'À valider par Directeur de Pôle',
    },
    {
      reference: '000000003',
      dateCreation: '2025-08-22',
      type: 'National',
      villeDepart: 'Fès',
      villeArrivee: 'Tanger',
      dateDepart: '2025-09-01',
      dateDestination: '2025-09-04',
      statut: 'Demande validée',
    },

    {
      reference: '000000004',
      dateCreation: '2025-08-23',
      type: 'National',
      villeDepart: 'Rabat',
      villeArrivee: 'Oujda',
      dateDepart: '2025-09-15',
      dateDestination: '2025-09-17',
      statut: 'Demande validée',
    },

    {
      reference: '000000005',
      dateCreation: '2025-08-24',
      type: 'National',
      villeDepart: 'Tétouan',
      villeArrivee: 'Chefchaouen',
      dateDepart: '2025-09-08',
      dateDestination: '2025-09-09',
      statut: 'À rectifier',
    },

    {
      reference: '000000006',
      dateCreation: '2025-08-25',
      type: 'International',
      villeDepart: 'Casablanca',
      villeArrivee: 'Paris',
      dateDepart: '2025-09-20',
      dateDestination: '2025-09-25',
      statut: 'À valider par DAF',
    },

    {
      reference: '000000007',
      dateCreation: '2025-08-26',
      type: 'International',
      villeDepart: 'Casablanca',
      villeArrivee: 'Dubaï',
      dateDepart: '2025-10-01',
      dateDestination: '2025-10-06',
      statut: 'Rejetée par Direction Générale',
    },
  ];
  selectedStatus: string = '';
  selectedType: string = '';
  selectedDestination: string = '';

  isDemandesEmpty: boolean = false;

  // Paginator config
  pageIndex = 0;
  pageSize = 8;
  totalItems = 0;

  dataSource = new MatTableDataSource(this.demandes);
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator =
    Object.create(null);

  constructor(
    public dialog: MatDialog,
    private toasterService: ToastrService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.dataSource.paginator = this.paginator;
    // this.dataSource.sort = this.sort;
  }

  redirectToAddRequest() {
    console.log('redirecting to Creer Demande');
  }

  //filtres
  onReferenceChange(event:any) {
    this.applyFilters();
  }

  applyFiltersByStatus() {
    this.applyFilters();
  }

  applyFiltersType() {
    this.applyFilters();
  }
  applyFilters() {
    const referenceFilter = this.searchText?.toLowerCase() || '';
    const statusFilterCode = this.selectedStatus;
    const typeFilterCode = this.selectedType;
    const destinationFilterCode = this.selectedDestination;

    // Convertir les codes en labels pour faire correspondre avec les données brutes
    const statusFilterLabel = this.demandeStatusList.find(
      (status) => status.code === statusFilterCode
    )?.label;

    const typeFilterLabel = this.demandeTypeList.find(
      (type) => type.code === typeFilterCode
    )?.label;

    const destinationFilterLabel = this.demandeDestinationList.find(
      (dest) => dest.code === destinationFilterCode
    )?.label;

    const filteredData = this.demandes.filter((demande) => {
      const matchesReference = demande.reference
        .toLowerCase()
        .includes(referenceFilter);
      const matchesStatus =
        !statusFilterCode || demande.statut === statusFilterLabel;
      const matchesType = !typeFilterCode || demande.type === typeFilterLabel;
      const matchesDestination =
        !destinationFilterCode ||
        demande.villeArrivee === destinationFilterLabel;

      return (
        matchesReference && matchesStatus && matchesType && matchesDestination
      );
    });

    this.dataSource.data = filteredData;
    this.totalItems = filteredData.length;
    this.isDemandesEmpty = filteredData.length === 0;
  }
  onRectifier() {}
  onSortChange() {}
  // end filtres

  // colors
  isAValider(statut: string): boolean {
    return statut.startsWith('À valider');
  }

  isRejetee(statut: string): boolean {
    return statut.startsWith('Rejetée') || statut.startsWith('À rectifier');
  }

  isValideeOuAutre(statut: string): boolean {
    return !this.isAValider(statut) && !this.isRejetee(statut);
  }
  //end colors

  shouldShowCloturer(element: any): boolean {
    if (element.statut !== 'Demande validée') return false;

    const today = new Date();
    const dateDestination = new Date(element.dateDestination);

    return dateDestination < today;
  }
  onCloturer(demande: any): void {
    console.log('Clôturer cette demande :', demande);
  }
}
