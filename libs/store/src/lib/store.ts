import { signalStore, withState } from '@ngrx/signals';
import { withIndexedDB, withStorageSync } from '@angular-architects/ngrx-toolkit';

export const ExampleStore = signalStore(
  {providedIn: 'root'},
  withState({ value: 1 }),
  withStorageSync('key', withIndexedDB())
)
