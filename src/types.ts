export interface Activity {
  readonly id: string;
  title: string;
  category: string;
  description: string;
  location: string;
  capacity: number;
  featured?: boolean;
}

// Een nieuwe activiteit krijgt haar id in App.
// featured wordt in dit formulier niet aangepast.
export type CreateActivityInput = Omit<Activity, 'id' | 'featured'>;

// Dit zijn de ruwe waarden die iemand in het formulier typt.
export interface ActivityFormValues {
  title: string;
  category: string;
  description: string;
  location: string;
  capacity: string;
}

export type AsyncState<T> =
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: string };