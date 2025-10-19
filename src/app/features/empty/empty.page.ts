import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-empty',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './empty.page.html',
  styleUrl: './empty.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EmptyPage {}


