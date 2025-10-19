import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'priorityClass', standalone: true })
export class PriorityClassPipe implements PipeTransform {
  transform(priority: string | null | undefined): string {
    if (!priority) return '';
    const map: Record<string, string> = {
      'Low': 'priority--low',
      'Medium': 'priority--medium',
      'High': 'priority--high',
      'Critical': 'priority--critical'
    };
    return `priority ${map[priority] ?? ''}`.trim();
  }
}


