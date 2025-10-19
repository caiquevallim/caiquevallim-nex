import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-pill',
  standalone: true,
  imports: [CommonModule],
  template: `<span class="pill" [ngClass]="className" [style.border-color]="color || null" [style.color]="color || null" [attr.title]="title || null">{{ text }}</span>`,
  styleUrl: './pill.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PillComponent {
  @Input() text = '';
  @Input() className: string | string[] | Record<string, boolean> = '';
  @Input() title?: string;
  @Input() color?: string;
}


