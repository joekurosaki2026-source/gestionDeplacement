const baseUrl = 'http://localhost:8081/api/v0/ticketing-service/';

export const environment = {
  backend: {
    applicationsService: `${baseUrl}applications/`,
    featureService: `${baseUrl}features/`,
    documentationService: `${baseUrl}documentations/`,
    feedbackService: `${baseUrl}feedbacks/`,
    ticketService: `${baseUrl}tickets/`,
  },

  production: false,
  baseRedirectHost: 'localhost',
  keycloak: {
    config: {
      url: 'http://localhost:8080',
      realm: 'cid-apps',
      clientId: 'ticketyx',
    },
    initOptions: {
      onLoad: 'login-required',
      checkLoginIframe: false,
    },
  },

  keycloak_developers_api:
    'http://localhost:8080/admin/realms/cid-apps/groups/2d8f1614-2224-4c33-aece-0d7b4ecbd827/members',
  keycloak_specific_user_api:
    'http://localhost:8080/admin/realms/cid-apps/users?email=',
};
