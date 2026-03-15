import { DatePipe } from '@angular/common';

export interface User {
  id?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  dateOfBirth?: Date;
  address?: string;
  city?: string;
  zipCode?: number;
}
