import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'statusClass', standalone: true })
export class StatusClassPipe implements PipeTransform {
  transform(status: string | null | undefined): string {
    if (!status) return '';
    const map: Record<string, string> = {
      'Approved': 'status--approved',
      'In Review': 'status--in-review',
      'In Progress': 'status--in-progress',
      'Pending': 'status--pending',
      'Rejected': 'status--rejected',
      'Done': 'status--done'
    };
    return `status ${map[status] ?? ''}`.trim();
  }
}


