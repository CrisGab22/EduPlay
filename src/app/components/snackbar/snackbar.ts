import { Component, inject, computed } from '@angular/core';
import { SnackbarService } from '../../services/snackbar';

@Component({
  selector: 'app-snackbar',
  standalone: true,
  templateUrl: './snackbar.html',
  styleUrls: ['./snackbar.css'],
})
export class SnackbarComponent {
  private snackbarService = inject(SnackbarService);

  readonly message = this.snackbarService.message;
  readonly visible = computed(() => this.message() !== null);
}