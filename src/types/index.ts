export interface IUser {
  id: number;
  email: string;
  name: string;
}

export interface IAccount {
  id: number;
  name: string;
  balance: number;
  type: string;
}
// ... и т.д. для Category, Transaction