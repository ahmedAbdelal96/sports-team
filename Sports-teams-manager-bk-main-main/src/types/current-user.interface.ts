export interface CurrentUser {
  id: string;
  teamsIds: string[];
  name: string;
  email: string;
  roleId: string;
  permissions: string[];
}
